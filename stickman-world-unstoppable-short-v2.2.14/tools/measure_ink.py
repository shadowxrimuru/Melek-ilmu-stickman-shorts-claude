#!/usr/bin/env python3
"""Measure ink (outline) line width by PERPENDICULAR scan — equivalent width.

This is the tool LOOK-MATCH-NOTES.md §6 asked for and measure_frames.py
deliberately does NOT have: the old horizontal run-length estimator
over-reads on large dark areas, so it is kept here only as a cross-check.

Method (equivalent width, EW):
  1. Ink candidates = pixels clearly darker than their local background:
     Y' < uniform_filter(Y', 41) - 0.08  AND  Y' < 0.5.  The local
     background term keeps flat dark areas (night sky, dark clothes)
     out of the sample; only thin dark strokes on a lighter surround
     qualify.
  2. For each sampled ink pixel, the stroke direction comes from the
     Sobel gradient of Y' (gradient points ACROSS the stroke), so the
     profile is taken PERPENDICULAR to the line, not horizontally.
  3. Sample Y' along the normal, s = -14..+14 px in 0.5 px steps
     (bilinear). bg = mean of the 4 outermost samples on each side,
     ink = minimum within +/-2 px of the centre. Accept only if
     bg - ink >= 0.15 and the dip is centred (argmin within +/-3 px).
  4. EW = sum(bg - I(s)) * ds / (bg - ink), in px. For a perfect
     rectangular stroke EW == the stroke width; for a soft/anti-aliased
     stroke EW == the width a hard stroke of the same darkness would
     need — the quantity the reference repo reports (~3 px @1080).

Output: median EW (px @1080), p25/p75, n accepted profiles, ink
fraction (Y' < 0.10, same definition as measure_frames.py), and the
old horizontal run-length median as a cross-check (labelled ESTIMATE).

Usage:
  python3 tools/measure_ink.py <frame.png | frames_dir> [--out report.json]
  python3 tools/measure_ink.py <frame.png> --crop x0,y0,x1,y1
      # measure only that rectangle (character zone); EW is still px @1080
      # of the FULL frame width, so numbers stay comparable.
  python3 tools/measure_ink.py --selftest   # synthetic lines 2/3/4/6/8 px

Dependencies: numpy, Pillow, scipy.
"""
import sys, os, glob, json
import numpy as np
from PIL import Image
from scipy import ndimage

HALF = 14.0      # profile half-length, px (at the frame's own resolution)
STEP = 0.5       # profile sampling step, px
MIN_CONTRAST = 0.15
MAX_SAMPLES = 3000


def luma(im):
    a = np.asarray(im.convert("RGB"), dtype=np.float64) / 255.0
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]


def _profile_ews(y):
    """Return array of accepted EW values (px at this frame's width).

    Two passes: pass 1 samples a profile at every ink pixel where the
    gradient is strong (line EDGES) and finds the dip offset; pass 2
    re-centres the profile on the dip minimum (the line CENTRE) and
    measures EW there. Without the re-centring, wide lines are
    rejected (their edge pixels see an off-centre dip) and EW
    over-reads — the exact failure the first version of this tool had
    in its self-test (8 px line -> 11.08 px, n=12)."""
    h, w = y.shape
    bg = ndimage.uniform_filter(y, size=41, mode="nearest")
    # Absolute cap 0.65 (not 0.5): a frame caught mid-fade lifts ink to
    # ~0.53 (EPS 35 f600: Y' p1 = 0.53) and a 0.5 cap would reject the
    # whole character. The local-background term (bg - 0.08) is the
    # real discriminator against dark fills; the cap only stops
    # mid-grey textures from qualifying.
    cand = (y < bg - 0.08) & (y < 0.65)
    # gradient direction (across the stroke) from Sobel
    gy, gx = np.gradient(ndimage.gaussian_filter(y, 1.0))
    mag = np.hypot(gx, gy)
    ys, xs = np.where(cand & (mag > 0.02))
    if len(xs) == 0:
        return np.array([]), 0
    # stride to cap the sample count, deterministic order
    stride = max(1, len(xs) // MAX_SAMPLES)
    xs, ys = xs[::stride], ys[::stride]
    nx = gx[ys, xs] / mag[ys, xs]
    ny = gy[ys, xs] / mag[ys, xs]
    s = np.arange(-HALF, HALF + STEP / 2, STEP)
    ds = STEP
    mid = len(s) // 2

    def profiles(cx, cy, nnx, nny):
        px = cx[:, None] + nnx[:, None] * s[None, :]
        py = cy[:, None] + nny[:, None] * s[None, :]
        ok = (px >= 0) & (px <= w - 1) & (py >= 0) & (py <= h - 1)
        ok = ok.all(axis=1)
        return (ndimage.map_coordinates(y, [py[ok], px[ok]], order=1,
                                        mode="nearest"),
                np.where(ok)[0])

    prof1, keep = profiles(xs.astype(float), ys.astype(float), nx, ny)
    if len(prof1) == 0:
        return np.array([]), int(cand.sum())
    xs2, ys2 = xs[keep].astype(float), ys[keep].astype(float)
    nx2, ny2 = nx[keep], ny[keep]
    # dip offset within +/-8 px of the sampled (edge) pixel
    lo, hi = mid - 16, mid + 17
    off_idx = prof1[:, lo:hi].argmin(axis=1) - 16  # steps of 0.5 px
    off = off_idx * STEP
    # re-centre on the dip minimum, then measure
    cx = xs2 + nx2 * off
    cy = ys2 + ny2 * off
    prof, keep2 = profiles(cx, cy, nx2, ny2)
    if len(prof) == 0:
        return np.array([]), int(cand.sum())
    bg_l = prof[:, :4].mean(axis=1)
    bg_r = prof[:, -4:].mean(axis=1)
    bgv = np.maximum(bg_l, bg_r)
    centre = prof[:, mid - 4:mid + 5]
    ink = centre.min(axis=1)
    argmin = centre.argmin(axis=1)  # 0..8, centre is 4
    contrast = bgv - ink
    good = (contrast >= MIN_CONTRAST) & (np.abs(argmin - 4) <= 3)
    # EW = area of the dip / depth, per accepted profile.
    # The dip is integrated ONLY over the connected dip around the
    # centre: walk outward until the profile rises above
    # bg - 0.25*contrast. Integrating the whole +/-14 px window (the
    # first version of this tool) merged neighbouring dark features
    # into the dip — hair next to a face outline, the far outline of
    # a thin limb — and over-read 13 px for a ~4 px outline.
    # Profiles whose dip never rises back on one side (outline merged
    # into a dark fill) are rejected as unmeasurable, not guessed.
    dip = np.maximum(bgv[:, None] - prof, 0.0)
    thr = bgv[:, None] - 0.25 * contrast[:, None]
    above = prof > thr  # True where the profile has left the dip
    n_steps = prof.shape[1]
    # left edge = LAST index < mid where the profile is above the
    # threshold; right edge = FIRST index > mid where it is above.
    left_part = above[:, :mid]
    left_edge = np.where(left_part.any(axis=1),
                         mid - 1 - left_part[:, ::-1].argmax(axis=1), -1)
    right_part = above[:, mid + 1:]
    right_edge = np.where(right_part.any(axis=1),
                          mid + 1 + right_part.argmax(axis=1), -1)
    merged = (left_edge < 0) | (right_edge < 0)
    # integrate dip only between the two edges (exclusive of the edge
    # samples themselves, which are already above the threshold)
    cols = np.arange(n_steps)[None, :]
    inside = (cols > left_edge[:, None]) & (cols < right_edge[:, None])
    ew = np.where(inside, dip, 0.0).sum(axis=1) * ds / np.maximum(contrast, 1e-6)
    ew = ew[good & (~merged)]
    # a stroke cannot be wider than the profile window; drop nonsense
    ew = ew[(ew >= 0.5) & (ew <= 2 * HALF)]
    return ew, int(cand.sum())


def run_length_estimate(y):
    """Old horizontal run-length median (measure_frames.py rule), px @1080,
    kept ONLY as a cross-check — it over-reads on large dark areas."""
    h, w = y.shape
    scale = 1080.0 / w
    runs = []
    dark = y < 0.25
    for row in dark[::4]:
        d = np.diff(np.concatenate(([0], row.view(np.int8), [0])))
        starts = np.where(d == 1)[0]
        ends = np.where(d == -1)[0]
        for s0, e0 in zip(starts, ends):
            L = e0 - s0
            if 1 <= L <= 40:
                runs.append(L)
    if not runs:
        return None
    return float(np.median(runs) * scale)


def measure_frame(path, crop=None):
    im = Image.open(path)
    w, h = im.size
    scale = 1080.0 / w
    if crop:
        x0, y0, x1, y1 = crop
        im = im.crop((x0, y0, x1, y1))
    y = luma(im)
    ew, n_cand = _profile_ews(y)
    ew1080 = ew * scale
    return {
        "file": os.path.basename(path),
        "width": w, "height": h,
        "crop": list(crop) if crop else None,
        "ink_frac_y_lt_0.10": float((y < 0.10).mean()),
        "ink_candidates": n_cand,
        "profiles_accepted": int(len(ew1080)),
        "ew_px1080_median": float(np.median(ew1080)) if len(ew1080) else None,
        "ew_px1080_p25": float(np.percentile(ew1080, 25)) if len(ew1080) else None,
        "ew_px1080_p75": float(np.percentile(ew1080, 75)) if len(ew1080) else None,
        "ew_px1080_mean": float(ew1080.mean()) if len(ew1080) else None,
        "run_length_px1080_median": run_length_estimate(y),
    }


def selftest():
    """Synthetic check: black lines of known width on white + a grey
    anti-aliased line. EW must recover the true width within ~1 px."""
    print("selftest: synthetic lines on white, 1080x1920")
    for true_w in (2, 3, 4, 6, 8):
        im = np.ones((1920, 1080))
        im[400:1600, 500:500 + true_w] = 0.05
        ew, _ = _profile_ews(im)
        print(f"  true {true_w}px -> EW median "
              f"{np.median(ew):.2f} (n={len(ew)})")
    # anti-aliased: 4 px core with 1 px grey ramps each side
    im = np.ones((1920, 1080))
    im[400:1600, 500] = 0.5
    im[400:1600, 501:505] = 0.05
    im[400:1600, 505] = 0.5
    ew, _ = _profile_ews(im)
    print(f"  true ~5px soft -> EW median {np.median(ew):.2f} (n={len(ew)})")
    # diagonal line (tests the perpendicular part, not horizontal runs)
    im = np.ones((400, 400))
    for i in range(400):
        for k in range(3):
            j = i + k
            if 0 <= j < 400:
                im[i, j] = 0.05
    ew, _ = _profile_ews(im)
    print(f"  diagonal 3px -> EW median {np.median(ew):.2f} (n={len(ew)})")


def main():
    if "--selftest" in sys.argv:
        selftest()
        return
    target = sys.argv[1]
    out = None
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    crop = None
    if "--crop" in sys.argv:
        crop = tuple(int(v) for v in sys.argv[sys.argv.index("--crop") + 1].split(","))
    if os.path.isdir(target):
        files = sorted(glob.glob(os.path.join(target, "*.png"))
                       + glob.glob(os.path.join(target, "*.jpg")))
    else:
        files = [target]
    rows = [measure_frame(f, crop) for f in files]
    for r in rows:
        m = r["ew_px1080_median"]
        print(f"{r['file']:28s} EW median "
              f"{'—' if m is None else f'{m:.2f}'} px @1080 "
              f"(p25 {r['ew_px1080_p25'] if r['ew_px1080_p25'] is None else round(r['ew_px1080_p25'], 2)}"
              f" / p75 {r['ew_px1080_p75'] if r['ew_px1080_p75'] is None else round(r['ew_px1080_p75'], 2)}"
              f", n={r['profiles_accepted']})  ink frac {r['ink_frac_y_lt_0.10']:.3f}"
              f"  run-length(EST) {r['run_length_px1080_median']}")
    if out:
        with open(out, "w") as fh:
            json.dump(rows, fh, indent=1)
        print("wrote", out)


if __name__ == "__main__":
    main()
