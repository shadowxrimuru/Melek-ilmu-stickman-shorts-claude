#!/usr/bin/env python3
"""SFX synth untuk skill stickman v2 (semua dibuat dari kode, tanpa file contoh).

Whoosh diadaptasi dari sfx_gen.py kit cartoon-audio-short (MIT); pop, chime,
dan thud ditulis baru mengikuti pola yang sama (modal + noise + envelope).
Setiap fungsi mengembalikan array mono float; panning/level diatur pemanggil.
"""
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, colored, phase, modal, fades, shape
from instruments import glock, musicbox, m2f


def whoosh(dur, r, peak=0.3, f_lo=350, f_hi=2200, width=0.8, tail=0.25, air=0.15):
    """Whoosh: noise yang pusat pitanya naik ke `peak` lalu jatuh (kit).

    peak = posisi puncak (0..1 dari durasi); tail = kecepatan jatuh setelah puncak.
    Cocok untuk transisi, sapuan kamera, dan gerakan cepat.
    """
    n = ns(dur)
    nz = colored(n, r, 0.6)
    t = np.arange(n) / SR
    env = np.where(t < peak, (t / peak) ** 2.2, np.exp(-(t - peak) / tail))
    fc = lambda T: f_lo + (f_hi - f_lo) * np.interp(
        T, t, np.where(t < peak, t / peak, np.exp(-(t - peak) / (tail * 1.3))))
    y = shape(nz, lambda T, F: np.exp(
        -0.5 * (np.log2(np.maximum(F[:, None], 20) / fc(T)[None, :]) / width) ** 2), 1024, 256)
    y = y * env + air * hp(nz, 4000) * env ** 2
    return fades(y, 0.005, 0.04)


def pop(r, f0=620.0, vel=0.8, dur=0.16):
    """Pop: bunyi 'plop' pendek — sinus yang pitch-nya jatuh + klik.

    Dipakai untuk item muncul, bubble, klik UI, stamp ringan.
    """
    n = ns(dur)
    t = np.arange(n) / SR
    # pitch jatuh cepat f0 -> f0*0.45, amplitudo meluruh ~30 ms
    f = f0 * (0.45 + 0.55 * np.exp(-t / 0.02))
    y = np.sin(phase(f)) * np.exp(-t / 0.035)
    click = hp(r.standard_normal(n), 2500) * np.exp(-t / 0.0012) * 0.35
    return fades((y + click) * vel, 0.0005, 0.03)


def chime(r, vel=0.7, notes=(88, 91, 95), dur_note=1.2, gap=0.09):
    """Chime: arpeggio lonceng naik (default C6–G6–B6), kilau untuk 'ting'/hadiah.

    Tiap nada = glockenspiel (kit instruments.py); total durasi = len(notes)*gap+dur_note.
    """
    total = (len(notes) - 1) * gap + dur_note
    out = np.zeros(ns(total))
    for i, m in enumerate(notes):
        g = glock(m2f(m), vel, r, dur_note)
        k = ns(i * gap)
        out[k:k + len(g)] += g[: len(out) - k]
    return fades(out, 0.0005, 0.08)


def thud(r, vel=0.9, dur=0.5, f0=95.0):
    """Thud/impact: dentuman rendah — sinus jatuh + noise low-pass + 'thock' kayu.

    Dipakai untuk jatuh, stamp, benturan, langkah berat. Bukan ledakan.
    """
    n = ns(dur)
    t = np.arange(n) / SR
    # badan rendah: 95 Hz jatuh ke ~45 Hz, luruh ~0,18 dtk
    body = np.sin(phase(f0 * (0.5 + 0.5 * np.exp(-t / 0.03)))) * np.exp(-t / 0.16)
    thump = lp(r.standard_normal(n), 320, 2) * np.exp(-t / 0.02) * 0.7
    knock = modal(dur, [(f0 * 2.4, 0.5, 0.03), (f0 * 4.1, 0.25, 0.018)], r)
    return fades((body * 1.4 + thump + knock * 0.5) * vel, 0.0005, 0.06)


# Nama SFX yang tersedia + durasi kira-kira (untuk daftar di NOTES).
SFX_LIST = {
    "whoosh": "sapuan udara, 0,3–1,4 dtk, naik-turun (transisi/gerakan)",
    "pop": "plop pendek 0,16 dtk (item muncul / klik / bubble)",
    "chime": "arpeggio lonceng naik ~1,4 dtk (ting / hadiah / kilau)",
    "thud": "dentuman rendah 0,5 dtk (jatuh / stamp / benturan)",
}


if __name__ == "__main__":
    import sys
    from dsp import write_wav, st
    # Uji cepat: python3 sfx.py [outdir] -> tulis 4 SFX sebagai wav 24-bit.
    outdir = sys.argv[1] if len(sys.argv) > 1 else "."
    r = rng(7)
    specs = [
        ("whoosh", whoosh(0.6, r, peak=0.3, f_lo=300, f_hi=2400)),
        ("pop", pop(r)),
        ("chime", chime(r)),
        ("thud", thud(r)),
    ]
    for name, y in specs:
        write_wav(f"{outdir}/sfx_{name}.wav", st(y))
        print(f"{name}: {len(y) / SR:.2f} dtk, peak {np.abs(y).max():.3f}")
