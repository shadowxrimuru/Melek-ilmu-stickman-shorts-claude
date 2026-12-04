#!/usr/bin/env python3
"""Bed musik ceria untuk skill stickman v2 — dibuat dari kode, loop-able.

Gaya: nada mayor ceria ala short (C mayor, 120 BPM, 4/4). Susunan per bar:
melodi petik + music box (oktaf atas, pelan), bass petik di ketuk 1 & 3,
pad akor sepanjang bar, kick ringan tiap ketuk + shaker di off-beat.
Frasa 4 bar (C – G – Am – F) diulang 3x = 24 dtk; nada terakhir tiap frasa
sama dengan nada pertama frasa berikut, jadi ujung file menyambung ke awal
tanpa klik (loop-able). Tanpa reverb — ekor reverb akan merusak loop.

Penggunaan: python3 music.py [--dur 24] [--bpm 120] [--key 0] [--seed 11] out.wav
  --key: transpose dalam semitone (0 = C mayor). --dur dibulatkan ke kelipatan bar.
"""
import argparse
import numpy as np
from dsp import SR, ns, rng, pan, place, fades, st, write_wav, integrated, norm_to
from instruments import m2f, pluck, musicbox, pad, kick, shaker

# --- pola (angka MIDI; 60 = C4) -------------------------------------------
# Akor per bar dalam satu frasa 4 bar: (root bass, nada pad)
CHORDS = [
    (48, [60, 64, 67]),   # C  (C4 E4 G4)
    (43, [59, 62, 67]),   # G  (B3 D4 G4)
    (45, [57, 60, 64]),   # Am (A3 C4 E4)
    (41, [53, 57, 60]),   # F  (F3 A3 C4)
]
# Melodi satu frasa: (ketuk dalam frasa, durasi ketuk, MIDI)
MELODY = [
    (0, 1, 76), (1, 1, 79), (2, 1.5, 81), (3.5, 0.5, 79),
    (4, 1, 76), (5, 1, 74), (6, 2, 72),
    (8, 1, 74), (9, 1, 76), (10, 1.5, 77), (11.5, 0.5, 76),
    (12, 1, 74), (13, 1, 72), (14, 1, 74), (15, 1, 76),
]
VEL_MELODY, VEL_BOX, VEL_BASS, VEL_PAD, VEL_KICK, VEL_SHAKER = 0.50, 0.16, 0.60, 0.16, 0.45, 0.10


def build_bed(dur=24.0, bpm=120.0, key=0, seed=11):
    """Bangun bed stereo (2, N). dur dibulatkan ke bawah ke kelipatan bar."""
    r = rng(seed)
    beat = 60.0 / bpm
    bar = 4 * beat
    n_bars = max(4, int(dur / bar))
    total = n_bars * bar
    out = np.zeros((2, ns(total)))
    for bar_i in range(n_bars):
        t0 = bar_i * bar
        root, chord = CHORDS[bar_i % 4]
        # pad akor sepanjang bar (stereo, tengah)
        place(out, pad([m2f(m + key) for m in chord], bar, VEL_PAD, r,
                       att=0.4, rel=0.4, warm=1100), t0, 1.0)
        # bass petik di ketuk 1 & 3
        for b in (0, 2):
            place(out, pan(pluck(m2f(root + key), VEL_BASS, r, dur=0.9,
                                 bright=0.3, pos=0.22), 0.0), t0 + b * beat, 1.0)
        # drum: kick tiap ketuk, shaker di off-beat
        for b in range(4):
            place(out, pan(kick(VEL_KICK), 0.0), t0 + b * beat, 1.0)
            place(out, pan(shaker(r, VEL_SHAKER), 0.4), t0 + (b + 0.5) * beat, 1.0)
        # melodi: petik + music box satu oktaf di atas (pelan, kilau)
        for b, d, m in MELODY:
            ts = t0 + b * beat
            place(out, pan(pluck(m2f(m + key), VEL_MELODY, r, dur=d * beat * 1.1,
                                 bright=0.7, pos=0.12), -0.1), ts, 1.0)
            place(out, pan(musicbox(m2f(m + 12 + key), VEL_BOX, r, dur=1.4), 0.25),
                  ts, 1.0)
    # fade 5 ms di ujung saja (anti-klik); awal dibiarkan 0 agar loop mulus
    return fades(out, 0.0, 0.005)


def main():
    ap = argparse.ArgumentParser(description="Bed musik ceria (synth) untuk short.")
    ap.add_argument("out", help="file wav keluar")
    ap.add_argument("--dur", type=float, default=24.0)
    ap.add_argument("--bpm", type=float, default=120.0)
    ap.add_argument("--key", type=int, default=0, help="transpose (semitone), 0 = C mayor")
    ap.add_argument("--seed", type=int, default=11)
    ap.add_argument("--target", type=float, default=-14.0,
                    help="loudness terintegrasi target (LUFS) file keluar")
    args = ap.parse_args()
    bed = build_bed(args.dur, args.bpm, args.key, args.seed)
    bed, before, g = norm_to(bed, args.target, mode="integrated")
    # pengaman: jangan sampai peak melewati -1 dBFS setelah normalisasi
    pk = np.abs(bed).max()
    if pk > 0.89:
        bed *= 0.89 / pk
    write_wav(args.out, bed)
    print(f"bed: {bed.shape[1] / SR:.2f} dtk, {args.bpm:g} BPM, key +{args.key}, "
          f"integrated {before:.2f} -> {integrated(bed):.2f} LUFS, peak {20*np.log10(np.abs(bed).max()):.2f} dBFS -> {args.out}")


if __name__ == "__main__":
    main()
