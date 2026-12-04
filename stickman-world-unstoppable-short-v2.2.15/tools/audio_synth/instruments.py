#!/usr/bin/env python3
"""Instrumen synth untuk skill stickman v2 (semua sintesis aditif/modal sendiri).

Diadaptasi dari instruments.py kit cartoon-audio-short (MIT) + pola sederhana
dari tools/audio_engine.py skill kita (pluck/marimba/bell). Nada mayor ceria
ala short: petik (melodi + bass), lonceng/music box, pad hangat, drum ringan.
Semua fungsi mengembalikan array mono float; stereo diatur di music.py.
"""
import numpy as np
from dsp import SR, TAU, ns, tt, rng, lp, hp, bp, phase, modal, fades, ramp


def m2f(m):
    """Nomor MIDI -> frekuensi (Hz)."""
    return 440.0 * 2 ** ((m - 69) / 12.0)


def _env(n, att, dur_n, rel, curve=1.5):
    """Envelope attack-sustain-release sederhana."""
    e = np.ones(n)
    a = max(1, ns(att))
    e[:a] = np.linspace(0, 1, a) ** curve
    if dur_n < n:
        e[dur_n:] *= np.linspace(1, 0, n - dur_n) ** 2
    return e


# ---------------------------------------------------------------- petik
def pluck(f, vel=0.7, r=None, dur=0.9, bright=0.5, pos=0.17):
    """Senar petik (pizzicato): partial aditif dengan peluruhan tergantung frekuensi.

    bright tinggi -> bunyi lebih terang (melodi); bright rendah + pos besar ->
    bass yang bulat. Diadaptasi dari kit (pluck).
    """
    r = r or rng(0)
    t = tt(dur)
    K = max(1, int(min(28, 7000 / f)))
    tau0 = 0.55 * (110 / f) ** 0.35
    y = np.zeros_like(t)
    for k in range(1, K + 1):
        ak = abs(np.sin(np.pi * k * pos)) / k ** (1.3 - 0.6 * bright)
        tau = tau0 / (1 + 0.45 * (k - 1) * (f / 150) ** 0.4)
        fk = k * f * np.sqrt(1 + 2e-5 * k * k)
        y += ak * np.exp(-t / tau) * np.sin(TAU * fk * t + r.uniform(0, TAU))
    y += lp(r.standard_normal(len(t)), 700) * np.exp(-t / 0.008) * 0.15
    return fades(y * vel * (1 - np.exp(-t / 0.0015)), 0.0005, 0.06)


# ---------------------------------------------------------------- lonceng
def musicbox(f, vel=0.6, r=None, dur=1.6):
    """Music box: partial tine 1 : 6,27 : 17,55 + klik petik kecil (kit)."""
    r = r or rng(0)
    t = tt(dur)
    y = modal(dur, [(f, 1.0, 1.1), (f * 2.0, 0.04, 0.4), (f * 6.27, 0.13 * vel, 0.08),
                    (f * 17.55, 0.05 * vel, 0.02)], r)
    y += hp(r.standard_normal(len(t)), 4000) * np.exp(-t / 0.0006) * 0.12 * vel
    return fades(y * vel, 0.0005, 0.05)


def glock(f, vel=0.7, r=None, dur=1.8):
    """Glockenspiel: partial bel 1 : 2,756 : 5,404 : 8,933 (kit)."""
    r = r or rng(0)
    t = tt(dur)
    k = (880.0 / f) ** 0.35
    y = modal(dur, [(f, 1.0, 1.25 * k), (f * 2.756, 0.30 * vel, 0.22 * k),
                    (f * 5.404, 0.12 * vel, 0.07), (f * 8.933, 0.05 * vel, 0.025)], r)
    click = hp(r.standard_normal(len(t)), 3000) * np.exp(-t / 0.0007) * 0.25 * vel
    return fades((y + click) * vel, 0.0005, 0.05)


# ---------------------------------------------------------------- pad
def pad(freqs, dur, vel=0.5, r=None, att=0.6, rel=0.9, warm=900.0, detune=7.0):
    """Pad hangat: tiga suara saw detune per nada, roll-off lembut (kit).

    Mengembalikan stereo (2, N). `freqs` = daftar frekuensi akor.
    """
    r = r or rng(0)
    n = ns(dur + rel)
    t = np.arange(n) / SR
    env = np.ones(n)
    a = ns(att)
    env[:a] = ramp(a)
    d = ns(dur)
    env[d:] *= ramp(n - d)[::-1]
    out = np.zeros((2, n))
    for f in freqs:
        for dc, pn in [(-detune, -0.6), (0.0, 0.0), (detune, 0.6)]:
            cents = dc + 3 * np.sin(TAU * r.uniform(0.15, 0.4) * t + r.uniform(0, TAU))
            ph = phase(f * 2 ** (cents / 1200))
            K = max(1, int(min(30, 4000 / f)))
            y = np.zeros(n)
            for k in range(1, K + 1):
                y += (1 / k) / (1 + (k * f / warm) ** 2) * np.sin(k * ph + r.uniform(0, TAU))
            th = (pn + 1) * np.pi / 4
            out[0] += y * np.cos(th)
            out[1] += y * np.sin(th)
    return out * env[None, :] * vel / np.sqrt(len(freqs) * 3)


# ---------------------------------------------------------------- drum ringan
def kick(vel=0.6, dur=0.25):
    """Kick lembut: sinus yang pitch-nya jatuh 150 -> 55 Hz (pola audio_engine kita)."""
    t = tt(dur)
    f = 55 + 95 * np.exp(-30 * t)
    return np.sin(phase(f)) * np.exp(-t / 0.07) * vel * (1 - np.exp(-t / 0.001))


def shaker(r, vel=0.25, dur=0.08):
    """Shaker: noise band-pass tinggi, sangat pendek (kit audio.py)."""
    t = tt(dur)
    return bp(r.standard_normal(len(t)), 4000, 11000, 2) * np.exp(-((t - 0.02) / 0.018) ** 2) * vel


def hat(r, vel=0.2, dur=0.05):
    """Hi-hat tertutup: noise high-pass pendek."""
    x = hp(r.standard_normal(ns(dur)), 7000)
    return x * np.exp(-tt(dur) / (dur * 0.5)) * vel
