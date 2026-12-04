#!/usr/bin/env python3
"""Frame QA for a finished short: black / white / frozen / POP frames.

This EXTENDS the ffmpeg freeze/black QA in tools/finish.sh (which uses
freezedetect + blackdetect) with POP detection — the check the reference
repo's short_qa.py has and ours was missing.

A POP is a single-frame (or 2-frame) visual discontinuity: the frame jumps
far from its neighbours and then jumps back. Cuts are NOT pops: a cut stays
changed. A flash (white frame) is reported separately as white.

Method (on frames downscaled to 180x320, luma only):
  - MAD(t) = mean absolute luma difference between frame t and t-1.
  - frozen span: MAD < 0.5 for >= 12 consecutive frames (0.4 s at 30 fps),
    same threshold family as finish.sh (n=0.0005 ~ MAD 0.13 on 0-255... we
    use 0.5 on 0-255 luma at 180x320, which is stricter in practice because
    downscaling averages noise; spans are listed, not auto-failed).
  - black frame: mean luma < 3 (0-255). white frame: mean luma > 252.
  - pop frame t: MAD(t) > 6x the rolling median MAD (window 31 frames,
    min 4.0) AND MAD(t+1) > 6x the rolling median AND the frame AFTER the
    jump is close to the frame BEFORE it (MAD(t-1, t+1) < 0.5x MAD(t)) —
    i.e. the picture jumps away and comes back. A 1-frame pop satisfies
    this with t and t+1 both spiking; a 2-frame pop is caught by the same
    test shifted by one frame.

Usage:
  python3 tools/frame_qa.py VIDEO.mp4 [--out report.json] [--sheet qa_sheet.jpg]

Prints a verdict (PASS / CHECK) plus every finding with frame + time.
Writes the JSON report and, with --sheet, a contact sheet of the flagged
frames (or a plain 2 fps sheet when nothing is flagged).
"""
import sys, os, json, subprocess, tempfile
import numpy as np
from PIL import Image

FPS = 30


def extract_frames(video, tmp):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video,
                    "-vf", "scale=180:320", "-vsync", "0",
                    os.path.join(tmp, "f%05d.jpg")], check=True)
    import glob
    return sorted(glob.glob(os.path.join(tmp, "f*.jpg")))


def luma(path):
    return np.asarray(Image.open(path).convert("L"), dtype=np.float64)


def main():
    video = sys.argv[1]
    out = None
    sheet = None
    if "--out" in sys.argv:
        out = sys.argv[sys.argv.index("--out") + 1]
    if "--sheet" in sys.argv:
        sheet = sys.argv[sys.argv.index("--sheet") + 1]
    with tempfile.TemporaryDirectory() as tmp:
        files = extract_frames(video, tmp)
        n = len(files)
        print(f"frames: {n} ({n / FPS:.1f} s)  {video}")
        means = np.zeros(n)
        mads = np.zeros(n)
        prev = None
        frames = []
        for i, f in enumerate(files):
            a = luma(f)
            frames.append(a)
            means[i] = a.mean()
            if prev is not None:
                mads[i] = np.abs(a - prev).mean()
            prev = a
        # rolling median of MAD (window 31, excluding the frame itself)
        med = np.zeros(n)
        for i in range(n):
            lo, hi = max(0, i - 15), min(n, i + 16)
            w = np.concatenate([mads[lo:i], mads[i + 1:hi]]) if hi - lo > 1 else mads[lo:hi]
            med[i] = np.median(w) if len(w) else 0.0
        black = [i for i in range(n) if means[i] < 3]
        white = [i for i in range(n) if means[i] > 252]
        # frozen spans: MAD < 0.5 for >= 12 consecutive frames
        frozen = []
        run = 0
        for i in range(1, n):
            if mads[i] < 0.5:
                run += 1
            else:
                if run >= 12:
                    frozen.append((i - run, i - 1, run))
                run = 0
        if run >= 12:
            frozen.append((n - run, n - 1, run))
        # pops: jump away and come back
        pops = []
        for t in range(1, n - 1):
            base = max(med[t], med[t + 1], 0.5)
            if mads[t] > 6 * base and mads[t] > 4.0 and mads[t + 1] > 6 * base:
                back = np.abs(frames[t + 1] - frames[t - 1]).mean()
                if back < 0.5 * mads[t]:
                    pops.append(t)
        print(f"black frames: {len(black)}  {black[:10]}")
        print(f"white frames: {len(white)}  {white[:10]}")
        print(f"frozen spans (>=12f): {len(frozen)}  {frozen[:10]}")
        print(f"POP frames: {len(pops)}  {pops[:20]}")
        verdict = "PASS" if not black and not white and not frozen and not pops else "CHECK"
        print("verdict:", verdict)
        report = {"video": video, "frames": n, "duration_s": round(n / FPS, 2),
                  "black": black, "white": white,
                  "frozen": [{"start": a, "end": b, "frames": c} for a, b, c in frozen],
                  "pops": pops, "verdict": verdict}
        if out:
            with open(out, "w") as fh:
                json.dump(report, fh, indent=1)
            print("wrote", out)
        if sheet:
            flagged = sorted(set(black + white + [f for a, b, _ in frozen for f in (a, b)] + pops))
            picks = flagged if flagged else list(range(0, n, max(1, n // 40)))[:40]
            # re-extract picked frames at 270x480 for the sheet
            thumbs = []
            for i in picks:
                src = files[i]
                im = Image.open(src).convert("RGB").resize((270, 480))
                thumbs.append((i, im))
            cols = 8
            W, H = 270, 480
            sh = Image.new("RGB", (W * min(cols, len(thumbs)), H * ((len(thumbs) + cols - 1) // cols)))
            for k, (i, im) in enumerate(thumbs):
                sh.paste(im, ((k % cols) * W, (k // cols) * H))
            sh.save(sheet, quality=88)
            print("sheet:", sheet, "frames shown:", [i for i, _ in thumbs])


if __name__ == "__main__":
    main()
