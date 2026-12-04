# Compress v2.2 sheets: PNG (in /tmp/sheets-v22-oyan/) -> WebP lossy q80 @50%
# (the v1.18 recipe from COMPRESSION-NOTES.md: proven legible for Claude).
# Run from the work-copy root: python3 references/sheets-v2.2/compress_sheets.py
# Validates every WebP (opens + dimensions match the 50% size) and prints a
# size table. If the total ever exceeds ~4 MB, re-run with Q=70 SCALE=0.4.
import os
from PIL import Image

SRC = '/tmp/sheets-v22-oyan/'
DST = os.path.join(os.path.dirname(os.path.abspath(__file__)))
Q = int(os.environ.get('SHEETS_Q', '80'))
SCALE = float(os.environ.get('SHEETS_SCALE', '0.5'))

files = sorted(f for f in os.listdir(SRC) if f.endswith('.png'))
assert files, 'no PNG sheets in ' + SRC
total = 0
print(f'{"file":32s} {"png":>10s} {"webp":>10s} {"webp px":>12s}')
for f in files:
    src = os.path.join(SRC, f)
    im = Image.open(src)
    w, h = im.size
    nw, nh = max(1, int(w * SCALE)), max(1, int(h * SCALE))
    dst = os.path.join(DST, f[:-4] + '.webp')
    im.resize((nw, nh), Image.LANCZOS).save(dst, 'WEBP', quality=Q, method=6)
    # validate: re-open, check size
    chk = Image.open(dst)
    assert chk.size == (nw, nh), f'{dst} size mismatch {chk.size} != {(nw, nh)}'
    chk.load()
    png_b = os.path.getsize(src)
    webp_b = os.path.getsize(dst)
    total += webp_b
    print(f'{f[:-4] + ".webp":32s} {png_b:>10d} {webp_b:>10d} {nw}x{nh}')
print(f'TOTAL {len(files)} sheets: {total} byte ({total / 1048576:.2f} MiB) at q{Q} scale {SCALE}')
