#!/usr/bin/env python3
"""Side-by-side sheet: put OUR frames next to REFERENCE frames for a visual
look-match check (like the reference repo's scripts/sbs_sheet.py).

Usage:
  python3 tools/sbs_sheet.py OUT.jpg --ours A1 [A2 ...] --ref B1 [B2 ...]
      [--labels "ours label" "ref label"] [--cols N]

Pairs are zipped in order (A1|B1, A2|B2, ...). If one side is shorter, the
last frame of that side repeats. Each pair is one row: left = ours, right =
reference, with a small label bar on top of each half. All frames are scaled
to the same height (default 480 px).

The reference side must be OUR OWN reference material (e.g. a published
video made with this skill, or frames from an example video we own) — never
frames, characters or shots copied from someone else's work.
"""
import sys
from PIL import Image, ImageDraw, ImageFont

H = 480


def load(p):
    im = Image.open(p).convert("RGB")
    w, h = im.size
    return im.resize((int(w * H / h), H))


def label_bar(im, text):
    bar = Image.new("RGB", (im.width, 28), (20, 20, 28))
    d = ImageDraw.Draw(bar)
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 16)
    except OSError:
        font = ImageFont.load_default()
    d.text((8, 5), text, fill=(255, 220, 90), font=font)
    out = Image.new("RGB", (im.width, H + 28))
    out.paste(bar, (0, 0))
    out.paste(im, (0, 28))
    return out


def main():
    args = sys.argv[1:]
    if len(args) < 5 or "--ours" not in args or "--ref" not in args:
        print(__doc__)
        sys.exit(1)
    out = args[0]
    oi = args.index("--ours")
    ri = args.index("--ref")
    ours = args[oi + 1:ri]
    rest = args[ri + 1:]
    refs, labels, cols = [], ["OURS", "REFERENCE"], 1
    i = 0
    while i < len(rest):
        if rest[i] == "--labels":
            labels = [rest[i + 1], rest[i + 2]]
            i += 3
        elif rest[i] == "--cols":
            cols = int(rest[i + 1])
            i += 2
        else:
            refs.append(rest[i])
            i += 1
    n = max(len(ours), len(refs))
    rows = []
    for k in range(n):
        a = load(ours[min(k, len(ours) - 1)])
        b = load(refs[min(k, len(refs) - 1)])
        a = label_bar(a, labels[0])
        b = label_bar(b, labels[1])
        w = a.width + b.width + 8
        row = Image.new("RGB", (w, H + 28), (0, 0, 0))
        row.paste(a, (0, 0))
        row.paste(b, (a.width + 8, 0))
        rows.append(row)
    cw = max(r.width for r in rows)
    sheet = Image.new("RGB", (cw * cols, (H + 28) * ((len(rows) + cols - 1) // cols)), (0, 0, 0))
    for k, r in enumerate(rows):
        sheet.paste(r, ((k % cols) * cw, (k // cols) * (H + 28)))
    sheet.save(out, quality=90)
    print(out, f"{sheet.width}x{sheet.height}", len(rows), "pairs")


if __name__ == "__main__":
    main()
