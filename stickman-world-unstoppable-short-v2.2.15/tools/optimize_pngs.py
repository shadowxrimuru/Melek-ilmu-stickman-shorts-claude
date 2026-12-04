#!/usr/bin/env python3
"""Lossless PNG optimization for the v1.16 package (Ade, 28 Nov 2026 09:13 WIB).

Re-saves the 23 reference-sheet PNGs (backview-*.png, char3d_demo/*-sheet.png,
prop3d_demo/*) with PIL optimize=True. Lossless: the decoded pixels must be
byte-identical (checked per file before replacing). A file is only replaced
when the optimized version is smaller. Prints before/after sizes per file
and the total, for the v1.16 report.
Usage: python3 tools/optimize_pngs.py [--check-only]
"""
import os
import sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TARGETS = []
for base, _, files in os.walk(os.path.join(ROOT, 'example')):
    for f in sorted(files):
        if f.endswith('.png'):
            TARGETS.append(os.path.join(base, f))
TARGETS.sort()

check_only = '--check-only' in sys.argv
total_before = total_after = 0
for p in TARGETS:
    before = os.path.getsize(p)
    im = Image.open(p)
    tmp = p + '.opt.png'
    im.save(tmp, optimize=True)
    after = os.path.getsize(tmp)
    im2 = Image.open(tmp)
    same = (im.mode == im2.mode and im.size == im2.size
            and im.tobytes() == im2.tobytes())
    rel = os.path.relpath(p, ROOT)
    print(f'{rel:55s} {before:9d} -> {after:9d}  ({100 * (before - after) / before:5.1f}% saved)  pixels-identical={same}')
    if not same:
        print('  ABORT: pixels differ — not replacing', rel)
        os.remove(tmp)
        sys.exit(1)
    if after < before and not check_only:
        os.replace(tmp, p)
    else:
        os.remove(tmp)
        after = before
    total_before += before
    total_after += after
print(f'TOTAL {total_before} -> {total_after}  (saved {total_before - total_after} bytes, {100 * (total_before - total_after) / total_before:.1f}%)')
