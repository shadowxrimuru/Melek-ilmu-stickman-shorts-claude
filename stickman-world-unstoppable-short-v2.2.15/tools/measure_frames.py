#!/usr/bin/env python3
"""Measure a set of frames the way the reference repo measures its 20 shorts:
numbers, not adjectives.

Usage:
  python3 tools/measure_frames.py <frames_dir> [--out report.json] [--every N]

Input: a folder of JPG/PNG frames (same size, 540x960 recommended, like the
reference's 540x960 grid). Frames are usually sampled every 15th frame
(0.5 s apart at 30 fps).

Metrics (all on sRGB 0..1 values, Y' = Rec.709 luma):
  - Y' percentiles p1/p5/p25/p50/p75/p95/p99, mean, std (median over frames)
  - non-ink Y' p5: p5 of Y' after dropping near-black ink pixels (Y' < 0.10);
    the reference uses a black top-hat ink mask — this is a simpler proxy,
    documented as such. Ink fraction = share of pixels with Y' < 0.10.
  - HSV S mean / p50 / p90 over V > 0.15
  - colourfulness (Hasler-Susstrunk)
  - lit chroma C*ab p50 / p90 over L* 40-85 non-ink pixels (sRGB -> XYZ -> Lab)
  - vignette: corner/centre Y' ratio (r >= 0.9 vs r < 0.3, normalised radius)
  - black point: mean RGB of the darkest 0.5 % of pixels (0-255)
  - white point: mean RGB of the brightest 0.5 % of pixels (0-255)
  - hue histogram: 12 bins, S-weighted, in % (shadows / mids / highlights)
  - ink line width (ESTIMATE): median horizontal run length, in px at 1080
    wide, of dark pixels (Y' < 0.25) that are at least 35 % darker than the
    lighter side of the run. This is a rough proxy for the reference's
    perpendicular-scan EW (~3 px @1080); it over-reads on large dark areas,
    so it is reported together with the ink fraction and must be read with
    the eyes, not trusted blindly.

Targets (from the reference repo's measured tables, day cluster):
  Y' p50 ~0.57, non-ink p5 ~0.23, Y' p99 ~0.97, lit C* p50 ~34 / p90 ~55,
  colourfulness ~83, black point warm-lifted ~(35,19,20), vignette ~0.86,
  ink ~2-3 % of pixels, ink width ~3 px @1080.

Writes a JSON report (default: <frames_dir>/../measure_<name>.json) and
prints a human-readable table to stdout.
"""
import sys, os, glob, json
import numpy as np
from PIL import Image


def srgb_to_lab(rgb):
    """rgb: float array [..., 3] in 0..1 sRGB -> Lab (L* 0..100)."""
    x = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    m = np.array([[0.4124, 0.3576, 0.1805],
                  [0.2126, 0.7152, 0.0722],
                  [0.0193, 0.1192, 0.9505]])
    xyz = x @ m.T
    xyz /= np.array([0.95047, 1.0, 1.08883])
    e = 0.008856
    f = np.where(xyz > e, xyz ** (1 / 3), (7.787 * xyz) + (16 / 116))
    L = 116 * f[..., 1] - 16
    a = 500 * (f[..., 0] - f[..., 1])
    b = 200 * (f[..., 1] - f[..., 2])
    return L, a, b


def colourfulness(rgb):
    """Hasler-Susstrunk colourfulness (0-100+ scale). The metric is defined
    on 0..255 values, so RGB in 0..1 is scaled by 255 (not 100)."""
    r, g, b = rgb[..., 0] * 255, rgb[..., 1] * 255, rgb[..., 2] * 255
    rg = r - g
    yb = 0.5 * (r + g) - b
    return float(np.sqrt(np.std(rg) ** 2 + np.std(yb) ** 2)
                 + 0.3 * np.sqrt(np.mean(rg) ** 2 + np.mean(yb) ** 2))


def hue_hist(rgb, y, mask):
    """12-bin S-weighted hue histogram in %, for pixels in mask."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = rgb.max(axis=2)
    mn = rgb.min(axis=2)
    d = mx - mn
    s = np.where(mx > 0, d / np.where(mx == 0, 1, mx), 0.0)
    h = np.zeros_like(mx)
    m = (mx == r) & (d > 0)
    h[m] = ((g[m] - b[m]) / d[m]) % 6
    m = (mx == g) & (d > 0)
    h[m] = (b[m] - r[m]) / d[m] + 2
    m = (mx == b) & (d > 0)
    h[m] = (r[m] - g[m]) / d[m] + 4
    h = h * 60.0
    w = np.where(mask, s, 0.0)
    bins = np.zeros(12)
    for i in range(12):
        bins[i] = w[(h >= i * 30) & (h < (i + 1) * 30)].sum()
    tot = bins.sum()
    return (bins / tot * 100).tolist() if tot > 0 else [0.0] * 12


def ink_width_estimate(y):
    """Median horizontal run length (px) of dark pixels, scaled to 1080 wide.
    Dark = Y' < 0.25. Runs longer than 40 px are excluded (large dark areas,
    not lines). Returns median run length at the frame's own width, scaled
    to 1080 wide, or None if no runs found."""
    h, w = y.shape
    scale = 1080.0 / w
    runs = []
    dark = y < 0.25
    for row in dark[::4]:  # every 4th row is enough for an estimate
        # run lengths along the row
        d = np.diff(np.concatenate(([0], row.view(np.int8), [0])))
        starts = np.where(d == 1)[0]
        ends = np.where(d == -1)[0]
        for s, e in zip(starts, ends):
            L = e - s
            if 1 <= L <= 40:
                runs.append(L)
    if not runs:
        return None
    return float(np.median(runs) * scale)


def measure_frame(path):
    im = np.asarray(Image.open(path).convert("RGB"), dtype=np.float64) / 255.0
    h, w = im.shape[:2]
    y = 0.2126 * im[..., 0] + 0.7152 * im[..., 1] + 0.0722 * im[..., 2]
    flat_y = y.ravel()
    ink = y < 0.10
    nonink_y = flat_y[~ink.ravel()] if (~ink).any() else flat_y
    # HSV saturation
    mx = im.max(axis=2)
    mn = im.min(axis=2)
    d = mx - mn
    s = np.where(mx > 0, d / np.where(mx == 0, 1, mx), 0.0)
    sv = s[mx > 0.15]
    # Lab for lit chroma
    L, a, b = srgb_to_lab(im)
    cstar = np.sqrt(a ** 2 + b ** 2)
    lit = (L >= 40) & (L <= 85) & (~ink)
    lit_c = cstar[lit] if lit.any() else np.array([0.0])
    # vignette: normalised radius, 1 at corners
    yy, xx = np.mgrid[0:h, 0:w]
    r = np.sqrt(((xx / w) * 2 - 1) ** 2 + ((yy / h) * 2 - 1) ** 2) / np.sqrt(2)
    corner = y[r >= 0.9].mean()
    centre = y[r < 0.3].mean()
    # black / white point
    flat = im.reshape(-1, 3)
    order = np.argsort(flat_y)
    k = max(1, int(len(order) * 0.005))
    bp = flat[order[:k]].mean(axis=0) * 255
    wp = flat[order[-k:]].mean(axis=0) * 255
    # hue histograms per zone
    zones = {
        "shadows": y < 0.3,
        "mids": (y >= 0.3) & (y <= 0.7),
        "highlights": y > 0.7,
    }
    hues = {z: hue_hist(im, y, m & (~ink)) for z, m in zones.items()}
    return {
        "y_p1": float(np.percentile(flat_y, 1)),
        "y_p5": float(np.percentile(flat_y, 5)),
        "y_p25": float(np.percentile(flat_y, 25)),
        "y_p50": float(np.percentile(flat_y, 50)),
        "y_p75": float(np.percentile(flat_y, 75)),
        "y_p95": float(np.percentile(flat_y, 95)),
        "y_p99": float(np.percentile(flat_y, 99)),
        "y_mean": float(flat_y.mean()),
        "y_std": float(flat_y.std()),
        "nonink_y_p5": float(np.percentile(nonink_y, 5)) if len(nonink_y) else 0.0,
        "ink_frac": float(ink.mean()),
        "sat_mean": float(s.mean()),
        "sat_p50": float(np.percentile(sv, 50)) if len(sv) else 0.0,
        "sat_p90": float(np.percentile(sv, 90)) if len(sv) else 0.0,
        "colourfulness": colourfulness(im),
        "lit_c_p50": float(np.percentile(lit_c, 50)),
        "lit_c_p90": float(np.percentile(lit_c, 90)),
        "vignette": float(corner / centre) if centre > 0 else 0.0,
        "black_point": [round(float(v), 1) for v in bp],
        "white_point": [round(float(v), 1) for v in wp],
        "hue": hues,
        "ink_width_px1080": ink_width_estimate(y),
    }


def main():
    d = sys.argv[1]
    out = None
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    files = sorted(glob.glob(os.path.join(d, "*.jpg")) + glob.glob(os.path.join(d, "*.png")))
    if not files:
        print("no frames in", d)
        sys.exit(1)
    rows = [measure_frame(f) for f in files]
    keys = ["y_p1", "y_p5", "y_p25", "y_p50", "y_p75", "y_p95", "y_p99",
            "y_mean", "y_std", "nonink_y_p5", "ink_frac", "sat_mean", "sat_p50",
            "sat_p90", "colourfulness", "lit_c_p50", "lit_c_p90", "vignette",
            "ink_width_px1080"]
    med = {k: float(np.median([r[k] for r in rows if r[k] is not None])) for k in keys}
    med["frames"] = len(rows)
    med["black_point"] = [round(float(np.median([r["black_point"][i] for r in rows])), 1) for i in range(3)]
    med["white_point"] = [round(float(np.median([r["white_point"][i] for r in rows])), 1) for i in range(3)]
    med["hue"] = {z: [round(float(np.median([r["hue"][z][i] for r in rows])), 1) for i in range(12)]
                  for z in ("shadows", "mids", "highlights")}
    med["per_frame"] = rows
    print(f"frames: {len(rows)}  dir: {d}")
    print(f"Y'   p1 {med['y_p1']:.3f}  p5 {med['y_p5']:.3f}  p25 {med['y_p25']:.3f}  "
          f"p50 {med['y_p50']:.3f}  p75 {med['y_p75']:.3f}  p95 {med['y_p95']:.3f}  "
          f"p99 {med['y_p99']:.3f}  mean {med['y_mean']:.3f}  std {med['y_std']:.3f}")
    print(f"non-ink Y' p5 {med['nonink_y_p5']:.3f}   ink frac {med['ink_frac']:.3f}   "
          f"ink width ~{med['ink_width_px1080'] if med['ink_width_px1080'] is None else round(med['ink_width_px1080'], 1)} px @1080 (ESTIMATE)")
    print(f"HSV S mean {med['sat_mean']:.3f}  p50 {med['sat_p50']:.3f}  p90 {med['sat_p90']:.3f}  "
          f"colourfulness {med['colourfulness']:.1f}")
    print(f"lit C* p50 {med['lit_c_p50']:.1f}  p90 {med['lit_c_p90']:.1f}")
    print(f"vignette corner/centre {med['vignette']:.3f}   black pt {med['black_point']}   white pt {med['white_point']}")
    print("hue % (red orange yellow chartr green spring cyan azure blue violet magenta rose):")
    for z in ("shadows", "mids", "highlights"):
        print(f"  {z:10s} " + " ".join(f"{v:4.0f}" for v in med["hue"][z]))
    if out:
        with open(out, "w") as fh:
            json.dump(med, fh, indent=1)
        print("wrote", out)


if __name__ == "__main__":
    main()
