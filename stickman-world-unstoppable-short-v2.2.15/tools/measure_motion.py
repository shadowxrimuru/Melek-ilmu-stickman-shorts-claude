#!/usr/bin/env python3
"""Measure camera motion in px/frame by phase correlation.

The tool LOOK-MATCH-NOTES.md §6 asked for and frame_qa.py does NOT have:
frame_qa only sees frozen vs moving, not HOW FAST the picture moves.

Method (per consecutive frame pair, on luma downscaled to 270x480):
  1. Hann-window both frames (kills edge artefacts from the frame
     border, which otherwise dominate the correlation).
  2. Phase correlation: R = F1 * conj(F2) / |F1 * conj(F2)|, peak of
     Re(IFFT(R)) = the integer translation (dx, dy). Sub-pixel refine
     by a 1-D parabola on each axis through the peak neighbours.
  3. Peak height (0..1) = confidence. Pairs with peak < 0.15 are
     UNRELIABLE (cut, fade, flash, or a near-blank frame) and are
     excluded from the shot statistics; they are listed as suspected
     cuts instead of being reported as giant motions.
  4. Shifts are scaled to px @1080 (frame width 1080) and to px @720
     (the scale CAMERA-DECISION.md §2.1 uses: median 14-16 px/f,
     limit 25 px/f @720).

This measures TRANSLATION only (pan/glide/creep). It does NOT measure
zoom: a pure zoom has ~zero translation at the centre and radial flow
at the edges, which phase correlation reports as ~0. Zoom rate is a
separate number (see CAMERA-DECISION.md §4.1 for Mode C, measured
from the template's camFlow keyframes, not from pixels).

Known limit (29 Nov 2026, demo kamera v2 windowPush): --zoom measures
the GLOBAL image scale. On a shot whose background is screen-space
(sky gradient, stars, HUD — they do not move with the camera) and
whose 3D props project off-screen (the window frame), the global
scale reads 0.0 even though the camera REALLY zooms (fov 34->20
deg, subject face width +0.54 %/frame). For such shots measure the
subject width separately; a global 0.0 does not mean the camera
is still.

Usage:
  python3 tools/measure_motion.py VIDEO.mp4 [--shots shots.json] [--out report.json]
  python3 tools/measure_motion.py VIDEO.mp4 --zoom [--shots shots.json] [--out report.json]
      # zoom %/frame instead of translation: brute-force scale search
      # about the frame centre, sampled every 15 frames (0.5 s).
      # Use this for Mode A creep / push-in, which reads ~0 px/f in
      # translation because it is a SCALE change, not a pan.
  python3 tools/measure_motion.py --selftest   # synthetic known shifts + zooms
  --shots: JSON list of {"id":..., "a":first_frame, "b":last_frame}
    (inclusive, 0-based, same convention as story SHOTS). Without it,
    the whole video is one segment and cuts are auto-detected from
    unreliable pairs.

Output: per-segment median / p90 / max |shift| (px/f @1080 and @720),
share of frames with |shift| < 0.5 px (static), and the list of
suspected cuts. Printout also gives the overall numbers.
"""
import sys, os, json, subprocess, tempfile, glob
import numpy as np
from PIL import Image

FPS = 30
W, H = 270, 480          # analysis size; scale factor to 1080w = 4.0
PEAK_MIN = 0.30          # below this the pair is a cut/fade, not motion.
# Calibrated on demo-camera: legit pairs peak 0.46+ (p10), while the
# fade-to-black frames at shot ends peak 0.22-0.27 and report phantom
# 6-7 px/f shifts. The first version used 0.15 and let those through.


def extract_frames(video, tmp):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video,
                    "-vf", f"scale={W}:{H}", "-vsync", "0",
                    os.path.join(tmp, "f%05d.jpg")], check=True)
    return sorted(glob.glob(os.path.join(tmp, "f*.jpg")))


def luma(path):
    return np.asarray(Image.open(path).convert("L"), dtype=np.float64)


def phase_shift(a, b):
    """Translation (dx, dy) in px at analysis size + peak confidence."""
    h, w = a.shape
    win = np.hanning(h)[:, None] * np.hanning(w)[None, :]
    A = np.fft.fft2((a - a.mean()) * win)
    B = np.fft.fft2((b - b.mean()) * win)
    R = A * np.conj(B)
    R /= np.maximum(np.abs(R), 1e-9)
    corr = np.fft.ifft2(R).real
    y0, x0 = np.unravel_index(np.argmax(corr), corr.shape)
    # ifft2 already normalises by N: for identical frames the peak is
    # ~1.0. (First version divided by corr.size again and every peak
    # read 0.00 — the threshold below was meaningless until fixed.)
    peak = float(corr[y0, x0])
    # parabolic sub-pixel refine on each axis
    def sub(c, i, n):
        lo, hi = c[(i - 1) % n], c[(i + 1) % n]
        d = lo - 2 * c[i] + hi
        return 0.5 * (lo - hi) / d if d != 0 else 0.0
    dx = x0 + sub(corr[y0, :], x0, w)
    dy = y0 + sub(corr[:, x0], y0, h)
    if dx > w / 2:
        dx -= w
    if dy > h / 2:
        dy -= h
    # R = A * conj(B) peaks at the shift of A relative to B; negate so
    # (dx, dy) is the motion from frame a TO frame b. (First version
    # returned the negated shift — magnitudes were right, directions
    # were backwards.)
    return -dx, -dy, peak


def segment_stats(mag, peak, a, b, scale):
    """mag/peak: per-pair arrays (pair i = frames i -> i+1). Segment
    covers frames a..b inclusive, i.e. pairs a..b-1."""
    m = mag[a:b]
    p = peak[a:b]
    good = p >= PEAK_MIN
    mg = m[good] * scale
    n_bad = int((~good).sum())
    if len(mg) == 0:
        return {"frames": b - a + 1, "pairs": len(m), "reliable": 0,
                "unreliable": n_bad, "median": None, "p90": None,
                "max": None, "static_frac": None}
    return {"frames": b - a + 1, "pairs": len(m), "reliable": int(good.sum()),
            "unreliable": n_bad,
            "median": round(float(np.median(mg)), 2),
            "p90": round(float(np.percentile(mg, 90)), 2),
            "max": round(float(mg.max()), 2),
            "static_frac": round(float((mg < 0.5).mean()), 3)}


def _gradnorm(a):
    """Gradient magnitude, mean-normalised: invariant to the global
    brightness changes (fades, grade) that break plain-luma MAD, and
    blind to flat areas (sky, walls) that carry no scale information."""
    gy, gx = np.gradient(a)
    g = np.hypot(gx, gy)
    m = g.mean()
    return g / m if m > 0 else g


def zoom_between(a, b, step=15):
    """Zoom factor between frames a and b (b is `step` frames later),
    by brute-force scale search.

    The search runs on mean-normalised GRADIENT magnitude, not luma:
    the first version used luma MAD and failed on the camera demo's
    windowPush shot (f820->f920 is visibly ~1.8x bigger, but luma MAD
    read +0.004 %/f) because the shot fades to black while it pushes
    in, and the static HUD title panel dominates the centre crop.
    Gradient MAD is blind to the fade; the crop band y 30-85% dodges
    the title panel (top) and the subtitle (bottom).

    The zoom CENTRE is searched too (cy = 0.30 / 0.45 / 0.60 / 0.75 of
    the height, refined +-0.075): the first centre-fixed version ALSO
    failed on f820->f920 (-0.091 %/f) because a push-in zooms toward
    the look point (the face), not the frame centre. The first
    3-point cy grid (0.35/0.5/0.65) STILL missed the windowPush shot
    (face centre ~0.70): all 15-frame samples read exactly 0.000
    while the face visibly grew 379 -> 583 px from f815 to f900.
    The 4-point grid up to 0.75 fixed it.

    Two stages: coarse (cy x s grid), then refine around the best.
    Returns (zoom_pct_per_frame, mad0, mad_best, cy_best): zoom in
    %/frame, MAD at s=1, MAD at best (s, cy), best centre as a
    fraction of the height. A sample is RELIABLE when the best scale
    clearly beats s=1 (MAD improves >= 5%) or when the best scale IS 1
    (no zoom — the MAD cannot improve because there is nothing to
    correct). A sample whose best scale is far from 1 but barely
    improves MAD is AMBIGUOUS (cut, fade, big character move, or
    parallax — a dolly past a near window frame is NOT a single global
    scale) and must not be trusted.
    """
    from scipy import ndimage as _ndi
    ga, gb = _gradnorm(a), _gradnorm(b)
    h, w = a.shape
    cx = w / 2.0
    y0, y1, x0, x1 = int(h * 0.30), int(h * 0.85), int(w * 0.15), int(w * 0.85)
    mad0 = float(np.abs(gb - ga)[y0:y1, x0:x1].mean())

    def mad_for(s, cyf):
        m = 1.0 / s
        cy = h * cyf
        off = np.array([cy * (1 - m), cx * (1 - m)])
        warped = _ndi.affine_transform(gb, [[m, 0], [0, m]], offset=off,
                                       order=1, mode="nearest")
        return float(np.abs(warped - ga)[y0:y1, x0:x1].mean())

    best = (1.0, 0.5, mad0)
    for cyf in (0.30, 0.45, 0.60, 0.75):
        for s in np.arange(0.90, 1.1001, 0.01):
            mad = mad_for(float(s), cyf)
            if mad < best[2]:
                best = (float(s), cyf, mad)
    bs, bcy, bmad = best
    for cyf in np.arange(max(0.2, bcy - 0.075), bcy + 0.0751, 0.025):
        for s in np.arange(max(0.85, bs - 0.01), bs + 0.0101, 0.002):
            mad = mad_for(float(s), float(cyf))
            if mad < bmad:
                bs, bcy, bmad = float(s), float(cyf), mad
    # NOTE on sign: warping b by 1/s scales the IMAGE by s, so the s
    # that best matches a is 1/s_true; the zoom from a to b is
    # (1/s - 1). (First version reported (s - 1) and got the sign
    # backwards in the self-test: +0.200 %/f read as -0.200.)
    zoom_pct = (1.0 / bs - 1.0) * 100.0 / step
    return zoom_pct, mad0, bmad, bcy


def measure_zoom(video, shots, step=15):
    """Zoom %/frame sampled every `step` frames. Returns per-segment
    median/p90/max zoom (signed: + = zoom in) over RELIABLE samples
    only, plus the per-sample table."""
    with tempfile.TemporaryDirectory() as tmp:
        files = extract_frames(video, tmp)
        n = len(files)
        frames = [luma(f) for f in files]
        samples = []
        for t in range(0, n - step, step):
            z, mad0, madb, cy = zoom_between(frames[t], frames[t + step], step)
            # Reliable when the scale clearly beats s=1, OR when the
            # best scale IS 1 (no zoom: MAD cannot improve because
            # there is nothing to correct — the first version marked
            # every no-zoom sample unreliable and reported n=0 for
            # whole shots). Far-from-1 with no improvement = ambiguous.
            reliable = (madb < 0.95 * mad0) or (abs(z) <= 0.013)
            samples.append({"t": t, "zoom_pct_per_frame": round(z, 3),
                            "mad0": round(mad0, 3), "mad_best": round(madb, 3),
                            "cy_best": round(cy, 2),
                            "reliable": bool(reliable)})
        if not shots:
            shots = [{"id": "all", "a": 0, "b": n - 1}]
        segs = []
        for s in shots:
            vals = [x["zoom_pct_per_frame"] for x in samples
                    if x["reliable"] and s["a"] <= x["t"] < s["b"]]
            segs.append({"id": s["id"], "a": s["a"], "b": s["b"],
                         "n": len(vals),
                         "median": round(float(np.median(vals)), 3) if vals else None,
                         "p90_abs": round(float(np.percentile(np.abs(vals), 90)), 3) if vals else None,
                         "max_abs": round(float(np.max(np.abs(vals))), 3) if vals else None})
        return {"video": os.path.basename(video), "frames": n, "step": step,
                "segments": segs, "samples": samples}


def measure(video, shots):
    with tempfile.TemporaryDirectory() as tmp:
        files = extract_frames(video, tmp)
        n = len(files)
        frames = [luma(f) for f in files]
        mag = np.zeros(max(0, n - 1))
        peak = np.zeros(max(0, n - 1))
        dxs = np.zeros(max(0, n - 1))
        dys = np.zeros(max(0, n - 1))
        for i in range(n - 1):
            dx, dy, pk = phase_shift(frames[i], frames[i + 1])
            dxs[i], dys[i], peak[i] = dx, dy, pk
            mag[i] = np.hypot(dx, dy)
        scale1080 = 1080.0 / W
        cuts = [i + 1 for i in range(n - 1) if peak[i] < PEAK_MIN]
        if not shots:
            shots = [{"id": "all", "a": 0, "b": n - 1}]
        segs = []
        for s in shots:
            st1080 = segment_stats(mag, peak, s["a"], min(s["b"], n - 1), scale1080)
            st720 = segment_stats(mag, peak, s["a"], min(s["b"], n - 1), 720.0 / W)
            segs.append({"id": s["id"], "a": s["a"], "b": s["b"],
                         "px_per_frame_1080": st1080,
                         "px_per_frame_720": st720})
        overall1080 = segment_stats(mag, peak, 0, n - 1, scale1080)
        return {"video": os.path.basename(video), "frames": n,
                "duration_s": round(n / FPS, 2),
                "suspected_cuts_at_frame": cuts,
                "segments": segs, "overall_1080": overall1080,
                "per_pair_dx_dy_1080": [[round(float(x * scale1080), 2),
                                         round(float(y * scale1080), 2)]
                                        for x, y in zip(dxs, dys)],
                "per_pair_peak": [round(float(p), 3) for p in peak]}


def selftest():
    """Synthetic check: shift a random frame by known (dx, dy)."""
    rng = np.random.default_rng(7)
    base = rng.random((480, 270)) * 255
    # add structure so the correlation has something to lock on
    base = np.convolve(base.ravel(), np.ones(5) / 5, mode="same").reshape(480, 270)
    print("selftest: known shifts on a synthetic frame")
    for dx, dy in ((0, 0), (2, 0), (0, 3), (-5, 2), (8, -6), (1.5, -2.5)):
        shifted = np.roll(np.roll(base, int(round(dy)), axis=0),
                          int(round(dx)), axis=1)
        ex, ey, pk = phase_shift(base, shifted)
        print(f"  true ({dx:+.1f}, {dy:+.1f}) -> measured "
              f"({ex:+.2f}, {ey:+.2f}) peak {pk:.2f}")
    # a pure zoom must read ~0 translation (documented limitation)
    print("  (zoom is NOT measured by this tool — see module docstring)")
    # fractional shift via Fourier shift (validates the parabola refine)
    from scipy import ndimage as _ndi
    for dx, dy in ((1.5, -2.5), (0.4, 0.7)):
        shifted = _ndi.shift(base, (dy, dx), order=1, mode="nearest")
        ex, ey, pk = phase_shift(base, shifted)
        print(f"  true ({dx:+.1f}, {dy:+.1f}) -> measured "
              f"({ex:+.2f}, {ey:+.2f}) peak {pk:.2f}")
    # zoom self-test: known scale factors about the centre
    print("selftest zoom: known scale about centre (15-frame step)")
    for s_true in (1.0, 1.03, 0.97, 1.06):
        m = 1.0 / s_true
        cy, cx = 240.0, 135.0
        off = np.array([cy * (1 - m), cx * (1 - m)])
        zoomed = _ndi.affine_transform(base, [[m, 0], [0, m]], offset=off,
                                       order=1, mode="nearest")
        z, mad0, madb, cy = zoom_between(base, zoomed, 15)
        z_true = (s_true - 1.0) * 100.0 / 15
        print(f"  true {z_true:+.3f} %/f -> measured {z:+.3f} %/f "
              f"(MAD {mad0:.1f} -> {madb:.1f}, cy {cy:.2f})")


def main():
    if "--selftest" in sys.argv:
        selftest()
        return
    video = sys.argv[1]
    out = None
    shots = None
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    if "--shots" in sys.argv:
        with open(sys.argv[sys.argv.index("--shots") + 1]) as fh:
            shots = json.load(fh)
    if "--zoom" in sys.argv:
        rep = measure_zoom(video, shots)
        print(f"{rep['video']}: {rep['frames']} frames, zoom sampled every "
              f"{rep['step']} frames (0.5 s)")
        for s in rep["segments"]:
            print(f"  [{s['id']:10s} f{s['a']:>4}-{s['b']:<4}] zoom %/frame "
                  f"median {s['median']}  p90|.| {s['p90_abs']}  "
                  f"max|.| {s['max_abs']}  (n={s['n']} reliable samples)")
        if out:
            with open(out, "w") as fh:
                json.dump(rep, fh, indent=1)
            print("wrote", out)
        return
    rep = measure(video, shots)
    print(f"{rep['video']}: {rep['frames']} frames ({rep['duration_s']} s)")
    print(f"suspected cuts at frames: {rep['suspected_cuts_at_frame']}")
    for s in rep["segments"]:
        st = s["px_per_frame_1080"]
        print(f"  [{s['id']:10s} f{s['a']:>4}-{s['b']:<4}] @1080 "
              f"median {st['median']}  p90 {st['p90']}  max {st['max']} px/f"
              f"  static {st['static_frac']}  unreliable {st['unreliable']}/{st['pairs']}")
    o = rep["overall_1080"]
    print(f"  overall @1080: median {o['median']} p90 {o['p90']} max {o['max']} "
          f"static {o['static_frac']} unreliable {o['unreliable']}/{o['pairs']}")
    if out:
        with open(out, "w") as fh:
            json.dump(rep, fh, indent=1)
        print("wrote", out)


if __name__ == "__main__":
    main()
