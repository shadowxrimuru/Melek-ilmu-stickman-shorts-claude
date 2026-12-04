#!/usr/bin/env python3
"""Voice pengganti (stand-in) untuk tes mix — BUKAN suara manusia asli.

Dipakai karena file voice.mp3 contoh di paket skill ternyata SUNYI
(placeholder: mean/max -91 dB, semua sampel nol). Modul ini membuat sinyal
mirip ucapan — suku kata vokal acak dengan formant + intonasi naik-turun —
supaya mixer (mix_synth.py) bisa diuji dengan acuan voice yang nyata:
loudness voice, musik -6 dB, SFX peak cap 0,70x.

Diadaptasi (disederhanakan) dari vox()/babble() di sfx_gen.py kit
cartoon-audio-short (MIT): source-filter aditif, formant vokal, f0 berintonasi.
Jangan dipakai sebagai voiceover sungguhan — untuk tes level saja.

Penggunaan: python3 voice_standin.py [--dur 10] [--seed 3] out.wav
"""
import argparse
import numpy as np
from dsp import SR, TAU, ns, rng, phase, lp, bp, fades, st, write_wav, norm_to, integrated

# Formant vokal (Hz): F1..F4 — tabel yang sama dengan kit (sfx_gen.VOW).
VOW = {"a": (730, 1090, 2440, 3400), "o": (570, 840, 2410, 3400),
       "u": (300, 870, 2240, 3300), "e": (530, 1840, 2480, 3500),
       "i": (270, 2290, 3010, 3600), "er": (490, 1350, 1690, 3300)}
BWS = np.array([85.0, 110.0, 160.0, 220.0])


def build_voice(dur=10.0, seed=3, base_f0=125.0):
    """Bangun sinyal mirip ucapan sepanjang `dur` detik (mono)."""
    r = rng(seed)
    n = ns(dur)
    t = np.arange(n) / SR
    # --- susun suku kata: (t_mulai, durasi, vokal, f0_rel) + jeda antar frasa
    syls = []
    tm = 0.15
    while tm < dur - 0.4:
        if r.uniform() < 0.18:  # jeda frasa
            tm += r.uniform(0.35, 0.6)
            continue
        L = r.uniform(0.12, 0.30)
        v = list(VOW)[r.integers(len(VOW))]
        syls.append((tm, L, v, r.uniform(0.9, 1.25)))
        tm += L + r.uniform(0.02, 0.12)
    # --- track f0 + formant + amplitudo per sampel
    f0 = np.full(n, base_f0)
    forms = np.zeros((n, 4))
    amp = np.zeros(n)
    for (s, L, v, fr) in syls:
        a, b = ns(s), min(n, ns(s + L))
        if b <= a:
            continue
        u = np.linspace(0, 1, b - a)
        # intonasi: naik di awal suku kata, turun di akhir
        f0[a:b] = base_f0 * fr * (1 + 0.12 * np.sin(np.pi * u) - 0.10 * u)
        for i in range(4):
            forms[a:b, i] = VOW[v][i]
        # envelope suku kata: attack 20 ms, release 40 ms
        e = np.minimum(1, np.arange(b - a) / (0.02 * SR)) * np.minimum(
            1, (b - a - np.arange(b - a)) / (0.04 * SR))
        amp[a:b] = np.maximum(amp[a:b], e * r.uniform(0.7, 1.0))
    # isi formant di jeda dengan vokal terakhir (transisi halus, tanpa bunyi)
    for i in range(4):
        nz = np.where(forms[:, i] > 0)[0]
        if len(nz):
            forms[:, i] = np.interp(np.arange(n), nz, forms[nz, i])
        else:
            forms[:, i] = VOW["a"][i]
    # --- sintesis source-filter: harmonik f0 lewat resonansi formant
    ph = phase(f0 * (1 + 0.01 * np.sin(TAU * 4.7 * t)))  # vibrato/jitter kecil
    y = np.zeros(n)
    K = int(3500 / max(f0.min(), 60))
    for k in range(1, K + 1):
        fk = k * f0
        H = np.ones(n)
        for i in range(4):
            Fi = forms[:, i]
            H *= Fi ** 2 / np.sqrt((Fi ** 2 - fk ** 2) ** 2 + (fk * BWS[i]) ** 2)
        y += H * k ** (-1.15) * np.sin(k * ph + r.uniform(0, TAU)) * (fk < 3500)
    y /= (np.std(y) + 1e-9)
    # napas: noise band-pass pelan mengikuti amplitudo
    breath = bp(r.standard_normal(n), 500, 5000, 1) * 0.10
    y = y * amp + breath * amp
    return fades(y * 0.5, 0.01, 0.05)


def main():
    ap = argparse.ArgumentParser(description="Voice stand-in (babble formant) untuk tes mix.")
    ap.add_argument("out")
    ap.add_argument("--dur", type=float, default=10.0)
    ap.add_argument("--seed", type=int, default=3)
    ap.add_argument("--target", type=float, default=-14.0)
    args = ap.parse_args()
    y, before, _ = norm_to(st(build_voice(args.dur, args.seed)), args.target, mode="integrated")
    write_wav(args.out, y)
    print(f"voice stand-in: {args.dur:.1f} dtk, integrated {before:.2f} -> "
          f"{integrated(y):.2f} LUFS -> {args.out}")


if __name__ == "__main__":
    main()
