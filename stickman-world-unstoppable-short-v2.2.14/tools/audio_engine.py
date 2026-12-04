#!/usr/bin/env python3
"""V3.1 audio engine: a different background music AND sound-effect personality for every video (numpy only).

usage:  python3 audio_engine.py --voice voice.mp3 --cues cues.json --moods moods.json --episode 18 --slug topic-name
                                [--style NAME] [--sfx NAME] [--key 0-11] [--history ../_audio_history.json] [--out .]
cues.json : [{"f": 154, "type": "thunk", "g": 0.9}, ...]      frames at 30 fps; types listed in SFX_TYPES below
moods.json: [{"a": 0, "b": 287, "mood": "playful"}, ...]      frame ranges; moods: playful calm warm reveal tense mystery sneak sad think epic
Writes music.wav, sfx.wav (48 kHz stereo stems for tools/mix.py) and audio_choice.json. The choice (style, key, tempo, sfx palette) is seeded
by episode + slug and checked against the history file, so consecutive videos never share the same style, key or palette.
"""
import argparse, hashlib, json, os, subprocess, wave
import numpy as np
SR, FPS = 48000, 30
# ------------------------------------------------------------------ primitives
def tt(d): return np.arange(int(SR * d)) / SR
def add(buf, x, t0, g=1.0):
    i = int(t0 * SR)
    if i < 0 or i >= len(buf): return
    x = x[:len(buf) - i]; buf[i:i + len(x)] += x * g
def midi(m): return 440.0 * 2 ** ((np.asarray(m, dtype=float) - 69) / 12)
def env(n, a=0.004, d=0.2, shape=3.0):
    t = np.arange(n) / SR; e = np.exp(-shape * t / d); k = int(a * SR)
    if k > 0: e[:k] *= np.linspace(0, 1, k)
    return e
def lp(x, fc):
    if len(x) < 8: return x
    tau = SR / (2 * np.pi * fc); n = int(min(len(x), max(8, tau * 6))); k = np.exp(-np.arange(n) / tau); k /= k.sum()
    N = 1 << int(np.ceil(np.log2(len(x) + n))); return np.fft.irfft(np.fft.rfft(x, N) * np.fft.rfft(k, N), N)[:len(x)]
def hp(x, fc): return x - lp(x, fc)
def bp(x, lo, hi): return lp(hp(x, lo), hi)
def noise(rng, d): return rng.standard_normal(int(SR * d))
def crush(x, bits=6, hold=3): y = np.round(x * (2 ** (bits - 1))) / (2 ** (bits - 1)); return np.repeat(y[::hold], hold)[:len(x)]
# ------------------------------------------------------------------ instruments (all return mono arrays)
def pluck(m, d=0.5): t = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-6 * t) + 0.15 * np.sin(6 * np.pi * f * t) * np.exp(-12 * t)) * env(len(t), 0.003, d * 0.55)
def marimba(m, d=0.35): t = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-18 * t)) * env(len(t), 0.002, d * 0.5, 4)
def uke(m, d=0.45): t = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.2 * np.sin(6 * np.pi * f * t) * np.exp(-9 * t)) * env(len(t), 0.002, d * 0.45, 4)
def whistle(m, d=0.5): t = tt(d); f = midi(m) * (1 + 0.012 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.15)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / 0.04) * np.minimum(1, (d - t) / 0.08) * 0.8
def rhodes(m, d=1.2): t = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * t + 1.6 * np.sin(2 * np.pi * f * t) * np.exp(-5 * t)) + 0.25 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-3 * t)) * env(len(t), 0.006, d * 0.6, 3)
def bell(m, d=1.6): t = tt(d); f = midi(m); return (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-3 * t) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-8 * t)) * env(len(t), 0.001, d * 0.5, 3.5)
def pulse(m, d=0.12, duty=0.25): t = tt(d); f = midi(m); ph = (f * t) % 1; return np.where(ph < duty, 1.0, -1.0) * 0.5 * env(len(t), 0.001, d * 0.9, 1.2)
def tri(m, d=0.25): t = tt(d); f = midi(m); ph = (f * t) % 1; return (2 * np.abs(2 * ph - 1) - 1) * env(len(t), 0.002, d * 0.8, 1.5)
def saw_pad(ms, d, det=0.0): t = tt(d); x = np.zeros(len(t))
def pad(ms, d, kind='sine'):
    t = tt(d); x = np.zeros(len(t))
    for m in ms:
        f = midi(m)
        if kind == 'saw':
            for dt in (-0.07, 0.07): x += 2 * ((f * (1 + dt * 0.01) * t) % 1) - 1
        else: x += np.sin(2 * np.pi * f * t) * (1 + 0.2 * np.sin(2 * np.pi * 0.3 * t))
    x /= len(ms)
    if kind == 'saw': x = lp(x, 1400)
    a = np.minimum(1, t / 0.7) * np.minimum(1, (d - t) / 0.7); return x * a
def shaker(rng): x = hp(noise(rng, 0.06), 3500); return x * env(len(x), 0.001, 0.03)
def hat(rng, d=0.05): x = hp(noise(rng, d), 7000); return x * env(len(x), 0.001, d * 0.5)
def kick(): t = tt(0.25); return np.sin(2 * np.pi * (55 + 90 * np.exp(-30 * t)) * t) * env(len(t), 0.001, 0.12)
def snare(rng): x = bp(noise(rng, 0.2), 900, 6000) * env(int(SR * 0.2), 0.001, 0.09) + np.sin(2 * np.pi * 190 * tt(0.2)) * env(int(SR * 0.2), 0.001, 0.05) * 0.5; return x
def clap(rng): x = bp(noise(rng, 0.18), 1200, 5000); e = env(len(x), 0.001, 0.07, 3); return x * (e + 0.6 * np.roll(e, 600) * (np.arange(len(x)) > 600))
def brush(rng): x = bp(noise(rng, 0.18), 2500, 9000); return x * np.minimum(1, np.arange(len(x)) / (0.06 * SR)) * env(len(x), 0.04, 0.12, 2)
def crash(rng, d=1.2): x = hp(noise(rng, d), 5000); return x * env(len(x), 0.002, d * 0.6, 3)
def riser(rng, d=1.0): x = noise(rng, d); n = len(x); parts = [bp(x, 300 * 2 ** i, 600 * 2 ** i) for i in range(5)]; ramp = np.linspace(0, 1, n) ** 2; y = sum(p * np.clip(ramp * 5 - i, 0, 1) * np.clip(1 - (ramp * 5 - i - 1), 0, 1) for i, p in enumerate(parts)); return y / (np.max(np.abs(y)) + 1e-9) * ramp
# ------------------------------------------------------------------ theory
MAJ, MIN = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
PROG = {'major': [[1, 5, 6, 4], [1, 6, 4, 5], [1, 4, 5, 4], [6, 4, 1, 5], [1, 3, 6, 4], [1, 5, 4, 5], [4, 1, 5, 6]], 'minor': [[1, 6, 3, 7], [1, 4, 5, 1], [1, 7, 6, 5], [1, 3, 4, 5], [1, 6, 7, 1], [1, 4, 7, 3]]}
def chord(key, mode, deg, seventh=False):
    sc = MAJ if mode == 'major' else MIN; n = lambda i: sc[(deg - 1 + i) % 7] + 12 * ((deg - 1 + i) // 7)
    bass = 36 + key + sc[deg - 1] % 12; notes = [60 + key + n(0), 60 + key + n(2), 60 + key + n(4)]
    if seventh: notes.append(60 + key + n(6))
    return bass, notes, sc
MOODS = {'playful': (1.0, 'major'), 'calm': (0.55, 'major'), 'warm': (0.8, 'major'), 'reveal': (0.9, 'major'), 'tense': (0.6, 'minor'), 'mystery': (0.5, 'minor'), 'sneak': (0.55, 'minor'), 'sad': (0.4, 'minor'), 'think': (0.45, 'major'), 'epic': (1.0, 'minor')}
# ------------------------------------------------------------------ styles: each renders ONE 4-beat bar
def st_pizz(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c
    for k in (0, 2):
        if dens > 0.35: add(M, pluck(bass + (12 if k == 2 else 0), 0.5), t0 + k * beat, 0.9 * dens)
    if dens > 0.7:
        for k in range(4): add(M, marimba(ch[k % 3] + 12, 0.3), t0 + k * beat, 0.3); add(M, marimba(ch[(k + 1) % 3] + 12, 0.3), t0 + (k + 0.5) * beat, 0.22); add(M, shaker(rng), t0 + (k + 0.5) * beat, 0.25)
        for k in (1, 3): [add(M, marimba(x, 0.3), t0 + (k + 0.5) * beat, 0.25) for x in ch]
    elif dens > 0.4: [add(M, marimba(ch[(k * 2) % 3] + 12, 0.5), t0 + (k + 0.5) * beat, 0.18) for k in (0, 2)]
    if dens > 0.9: add(M, kick(), t0, 0.35); add(M, kick(), t0 + 2 * beat, 0.3)
    if dens < 0.6: add(M, pad([x - 12 for x in ch], 4 * beat, 'sine'), t0, 0.14)
def st_uke(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; pat = [0, 1, 1.5, 2.5, 3] if dens > 0.6 else [0, 2]
    for p in pat:
        for i, n in enumerate(ch + [ch[0] + 12]): add(M, uke(n - 12 + (12 if i == 3 else 0), 0.4), t0 + p * beat + i * 0.014, 0.28 * (1.0 if p in (0, 2) else 0.7))
    add(M, pluck(bass, 0.6), t0, 0.5)
    if dens > 0.6 and bar % 2 == 0:
        mel = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]; [add(M, whistle(m, 0.4), t0 + (i * 0.5 + 2) * beat, 0.3) for i, m in enumerate(mel)]
    if dens > 0.8: [add(M, shaker(rng), t0 + (k + 0.5) * beat, 0.2) for k in range(4)]
def st_lofi(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; sw = 0.16 * beat
    [add(M, rhodes(n, 1.6 * beat * 2), t0 + 0.02 * i, 0.22) for i, n in enumerate(ch + [ch[1] + 12])]
    if dens > 0.5: [add(M, rhodes(n, beat * 1.2), t0 + 2.5 * beat + sw + 0.02 * i, 0.16) for i, n in enumerate(ch)]
    add(M, np.sin(2 * np.pi * midi(bass - 12) * tt(beat * 1.8)) * env(int(SR * beat * 1.8), 0.01, beat, 2.2), t0, 0.6)
    if dens > 0.4: add(M, kick(), t0, 0.4); add(M, kick(), t0 + 2.5 * beat + sw, 0.32); add(M, lp(snare(rng), 4000), t0 + beat, 0.3); add(M, lp(snare(rng), 4000), t0 + 3 * beat, 0.3)
    if dens > 0.45: [add(M, hat(rng), t0 + k * 0.5 * beat + (sw if k % 2 else 0), 0.12) for k in range(8)]
def st_chip(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; seq = ch + [ch[1] + 12, ch[2] + 12, ch[1] + 12] if dens > 0.5 else ch
    for i in range(16): add(M, pulse(seq[i % len(seq)] + 12, 0.1, 0.25), t0 + i * beat / 4, 0.22)
    for k in range(8): add(M, tri(bass + (12 if k % 2 else 0), beat * 0.45), t0 + k * beat / 2, 0.5)
    if dens > 0.5: [add(M, hat(rng, 0.03), t0 + k * beat / 2, 0.15) for k in range(8)]; add(M, snare(rng), t0 + beat, 0.2); add(M, snare(rng), t0 + 3 * beat, 0.2)
    if dens > 0.8 and bar % 2: [add(M, pulse(ch[i % 3] + 24, 0.14, 0.5), t0 + (i * 0.5 + 2) * beat, 0.16) for i in range(4)]
def st_bossa(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c
    for p, n in zip([0, 1.5, 2, 3.5], [bass, bass + 7, bass, bass + 7]): add(M, pluck(n, 0.4), t0 + p * beat, 0.7)
    for p in ([0, 1.5, 2.5, 3.5] if dens > 0.5 else [0, 2.5]): [add(M, marimba(n, 0.3), t0 + p * beat + i * 0.008, 0.22) for i, n in enumerate(ch)]
    if dens > 0.45: [add(M, brush(rng), t0 + k * 0.5 * beat, 0.12) for k in range(8)]
    if bar % 2 and dens > 0.45: [add(M, bell(ch[i % 3] + 12, 0.9), t0 + (1 + i) * beat, 0.16) for i in range(3)]
def st_synth(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; add(M, pad(ch, 4 * beat, 'saw'), t0, 0.3)
    for k in range(8): add(M, lp(pulse(ch[k % 3] + 12, 0.16, 0.5), 2800) * 1.0, t0 + k * beat / 2, 0.25)
    add(M, tri(bass - 12, beat * 3.6), t0, 0.5)
    if dens > 0.45: [add(M, kick(), t0 + k * beat, 0.35) for k in range(4)]
    if dens > 0.6: add(M, clap(rng), t0 + beat, 0.25); add(M, clap(rng), t0 + 3 * beat, 0.25); [add(M, hat(rng), t0 + (k + 0.5) * beat, 0.12) for k in range(4)]
def st_box(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; add(M, pad([bass, bass + 7], 4 * beat, 'sine'), t0, 0.18)
    seq = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24] if bar % 2 == 0 else [ch[2] + 12, ch[1] + 12, ch[0] + 24, ch[1] + 12]
    for i, n in enumerate(seq[:4]): add(M, bell(n, 1.5), t0 + i * beat, 0.3)
    if dens > 0.5: [add(M, bell(n + 12, 1.0), t0 + (i + 0.5) * beat, 0.14) for i, n in enumerate(ch)]
def st_funk(M, t0, beat, c, mood, dens, rng, bar):
    bass, ch, sc = c; pat = [0, 0.75, 1.5, 2.25, 3, 3.5]
    for i, p in enumerate(pat): add(M, pluck(bass + (12 if i % 3 == 2 else 0), 0.22), t0 + p * beat, 0.7)
    for p in [0.5, 1, 1.75, 2.5, 3.25]: x = bp(noise(rng, 0.07), 600, 3000) * env(int(SR * 0.07), 0.001, 0.04) + 0.5 * marimba(ch[int(p * 4) % 3] + 12, 0.07); add(M, x, t0 + p * beat, 0.3)
    add(M, kick(), t0, 0.4); add(M, kick(), t0 + 2.5 * beat, 0.3); add(M, clap(rng), t0 + beat, 0.3); add(M, clap(rng), t0 + 3 * beat, 0.3)
    [add(M, hat(rng), t0 + k * beat / 2, 0.12) for k in range(8)]
STYLES = {  # name: (fn, bpm range, seventh chords, preferred moods)
    'pizz_playful': (st_pizz, (100, 118), False, ('playful', 'warm', 'reveal')), 'ukulele_folk': (st_uke, (92, 112), False, ('warm', 'calm', 'playful')), 'lofi_chill': (st_lofi, (74, 88), True, ('calm', 'think', 'sad', 'warm')),
    'chiptune': (st_chip, (116, 140), False, ('playful', 'epic', 'tense')), 'bossa_jazz': (st_bossa, (96, 116), True, ('calm', 'warm', 'think', 'playful')), 'synth_pop': (st_synth, (104, 124), False, ('epic', 'reveal', 'playful', 'tense')),
    'music_box': (st_box, (78, 96), False, ('mystery', 'sad', 'sneak', 'think', 'tense')), 'funk_groove': (st_funk, (98, 112), True, ('playful', 'epic', 'reveal'))}
# ------------------------------------------------------------------ sfx (classic + palettes)
def sweep(rng, d, f0, f1): x = noise(rng, d); n = len(x); lo = lp(x, f0); hi = lp(x, f1); w = np.linspace(0, 1, n); return (lo * (1 - w) + hi * w) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5
def F(rng):
    S = {}
    S['whoosh'] = lambda d=0.45, hi=6000: (lambda x: x / (np.max(np.abs(x)) + 1e-9))(sweep(rng, d, 300, hi))
    S['thunk'] = lambda: (lambda t: np.sin(2 * np.pi * (45 + 80 * np.exp(-25 * t)) * t) * env(len(t), 0.001, 0.18) + noise(rng, 0.4) * np.exp(-t * 80) * 0.3)(tt(0.4))
    S['ting'] = lambda f=1760, d=0.9: (lambda t: (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-6 * t)) * env(len(t), 0.001, d * 0.5, 4))(tt(d))
    S['pop'] = lambda f0=300, f1=900, d=0.12: (lambda t: np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR) * env(len(t), 0.002, d * 0.6))(tt(d))
    S['buzzer'] = lambda d=0.45: (lambda t: np.sign(np.sin(2 * np.pi * 110 * t)) * 0.5 * np.minimum(1, (d - t) / 0.05) * np.minimum(1, t / 0.01))(tt(d))
    S['boing'] = lambda: (lambda t: np.sin(2 * np.pi * np.cumsum(300 + 150 * np.sin(2 * np.pi * 9 * t) * np.exp(-3 * t) - 200 * t) / SR) * env(len(t), 0.003, 0.5))(tt(0.7))
    S['sting'] = lambda: (lambda t: (lambda f: (np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR)) * env(len(t), 0.01, 0.9, 3) * (1 + 0.4 * np.sin(2 * np.pi * 12 * t)))(np.linspace(520, 140, len(t)) * (1 + 0.03 * np.sin(2 * np.pi * 7 * t))))(tt(1.2))
    def sparkles(n=6):
        out = np.zeros(int(SR * 0.8))
        for i in range(n): add(out, S['ting'](float(rng.choice([2093, 2637, 3136, 3951, 4186])), 0.25) * 0.5, i * 0.05)
        return out
    S['sparkles'] = sparkles
    S['poof'] = lambda d=0.5: lp(noise(rng, d), 1800) * env(int(SR * d), 0.01, d * 0.45, 3) * 2
    S['knock'] = lambda f=190: (lambda t: (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.3 * t)) * env(len(t), 0.001, 0.06, 4) + noise(rng, 0.25) * np.exp(-t * 200) * 0.2)(tt(0.25))
    S['scrape'] = lambda d=0.6: sweep(rng, d, 500, 2500) * 0.8
    S['zap'] = lambda d=0.5: (lambda t: np.sign(np.sin(2 * np.pi * np.cumsum(np.geomspace(200, 2400, len(t))) / SR)) * 0.35 * env(len(t), 0.002, d * 0.7))(tt(d))
    S['squeak'] = lambda: (lambda t: np.sin(2 * np.pi * np.cumsum(np.linspace(900, 1900, len(t))) / SR) * env(len(t), 0.003, 0.15))(tt(0.25))
    S['match'] = lambda: hp(noise(rng, 0.35), 2500) * env(int(SR * 0.35), 0.003, 0.15) * 1.2
    S['hum'] = lambda d=1.2: (lambda t: (np.sin(2 * np.pi * 120 * t) + 0.5 * np.sin(2 * np.pi * 240 * t)) * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.3) * 0.4)(tt(d))
    S['chime'] = lambda f=1046, d=1.6: (lambda t: sum(np.sin(2 * np.pi * f * h * t) * a * np.exp(-r * t) for h, a, r in [(1, 1, 1.5), (2.01, 0.5, 2.5), (3.02, 0.3, 4), (4.2, 0.15, 6)]) * np.minimum(1, t / 0.003))(tt(d))
    S['coin'] = lambda: S['ting'](1568, 0.4)
    return S
SFX_TYPES = ['whoosh', 'thunk', 'ting', 'pop', 'buzzer', 'boing', 'sting', 'sparkles', 'poof', 'knock', 'scrape', 'zap', 'squeak', 'match', 'hum', 'chime', 'coin']
ALIAS = {'stamp': 'thunk', 'impact': 'thunk', 'swish': 'whoosh', 'item': 'pop', 'bubble': 'pop', 'ignite': 'match', 'glint': 'ting', 'spooky': 'sting', 'dust': 'poof', 'wood': 'knock', 'neon': 'zap', 'bell': 'chime', 'error': 'buzzer'}
def palette(name, rng):
    S = F(rng)
    if name == 'wood':
        S['pop'] = lambda f0=300, f1=900, d=0.12: (lambda t: np.sin(2 * np.pi * (700 + f1 * 0.2) * t) * env(len(t), 0.001, 0.05, 4) + noise(rng, d) * np.exp(-t * 300) * 0.15)(tt(d))
        S['thunk'] = lambda: (lambda t: np.sin(2 * np.pi * (140 + 90 * np.exp(-40 * t)) * t) * env(len(t), 0.001, 0.12) + noise(rng, 0.3) * np.exp(-t * 150) * 0.3)(tt(0.3))
        S['ting'] = lambda f=1760, d=0.9: (lambda t: (np.sin(2 * np.pi * f * 0.5 * t) + 0.5 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-30 * t)) * env(len(t), 0.001, 0.25, 4))(tt(0.4))
        S['whoosh'] = lambda d=0.45, hi=6000: (lambda x: x / (np.max(np.abs(x)) + 1e-9) * 0.7)(lp(sweep(rng, d, 200, 2500), 3000))
    elif name == 'bubble':
        S['pop'] = lambda f0=300, f1=900, d=0.12: (lambda t: np.sin(2 * np.pi * np.cumsum(np.linspace(400, 1500, len(t)) * np.exp(-3 * t)) / SR) * env(len(t), 0.002, 0.07))(tt(0.14))
        S['thunk'] = lambda: (lambda t: np.sin(2 * np.pi * np.cumsum(np.linspace(260, 80, len(t))) / SR) * env(len(t), 0.003, 0.18))(tt(0.35))
        S['whoosh'] = lambda d=0.45, hi=6000: lp(sweep(rng, d, 400, 1800), 2200) * 0.9
        S['ting'] = lambda f=1760, d=0.9: (lambda t: np.sin(2 * np.pi * f * 0.75 * t) * env(len(t), 0.001, 0.5, 4))(tt(0.7))
    elif name == 'retro':
        base = dict(S)
        S['pop'] = lambda f0=300, f1=900, d=0.12: crush(np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1 * 1.4, int(SR * 0.1))) / SR)) * 0.4 * env(int(SR * 0.1), 0.001, 0.07), 5, 2)
        S['thunk'] = lambda: crush(np.sign(np.sin(2 * np.pi * np.cumsum(np.geomspace(260, 40, int(SR * 0.3))) / SR)) * 0.5 * env(int(SR * 0.3), 0.001, 0.2), 5, 3)
        S['ting'] = lambda f=1760, d=0.9: crush(np.concatenate([np.sign(np.sin(2 * np.pi * f * 0.75 * tt(0.07))) * 0.35, np.sign(np.sin(2 * np.pi * f * 1.5 * tt(0.4))) * 0.35 * env(int(SR * 0.4), 0.001, 0.3)]), 5, 2)
        for k in ('whoosh', 'poof', 'knock', 'sparkles', 'chime', 'sting', 'squeak'):
            S[k] = (lambda fn: (lambda *a, **kw: crush(fn(*a, **kw), 5, 4)))(base[k])
    elif name == 'soft':
        base = dict(S)
        for k in S: S[k] = (lambda fn: (lambda *a, **kw: lp(fn(*a, **kw), 3200) * 0.9))(base[k])
    return S
PALETTES = ['classic', 'wood', 'bubble', 'retro', 'soft']
# ------------------------------------------------------------------ main
def seed_of(episode, slug): return int(hashlib.sha256(f'{episode}|{slug}'.encode()).hexdigest()[:8], 16)
def load_hist(path):
    try: return json.load(open(path))
    except Exception: return []
def pick(opts, recent, rng, weights=None, window=3):
    pool = [o for o in opts if o not in recent[-window:]] or opts; w = np.array([(weights or {}).get(o, 1.0) for o in pool], float); return pool[int(rng.choice(len(pool), p=w / w.sum()))]
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--voice', required=True); ap.add_argument('--cues'); ap.add_argument('--moods'); ap.add_argument('--episode', default='0'); ap.add_argument('--slug', default='video')
    ap.add_argument('--style'); ap.add_argument('--sfx'); ap.add_argument('--key', type=int); ap.add_argument('--history', default='../_audio_history.json'); ap.add_argument('--out', default='.'); ap.add_argument('--list', action='store_true'); a = ap.parse_args()
    if a.list: print('music styles:', ', '.join(STYLES), '\nsfx palettes:', ', '.join(PALETTES), '\nsfx types:', ', '.join(SFX_TYPES)); return
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.voice], capture_output=True, text=True).stdout)
    rng = np.random.default_rng(seed_of(a.episode, a.slug)); hist = load_hist(a.history); moods = json.load(open(a.moods)) if a.moods else [{'a': 0, 'b': int(dur * FPS), 'mood': 'playful'}]
    mood_w = {}; [mood_w.__setitem__(m['mood'], mood_w.get(m['mood'], 0) + (m['b'] - m['a'])) for m in moods]
    wts = {n: 0.5 + sum(mood_w.get(mm, 0) for mm in st[3]) / max(1, sum(mood_w.values())) * 2 for n, st in STYLES.items()}
    style = a.style or pick(list(STYLES), [h['style'] for h in hist], rng, wts, 5); fn, (b0, b1), sev, _ = STYLES[style]; bpm = int(rng.integers(b0, b1 + 1))
    key = a.key if a.key is not None else int(pick(list(range(0, 12)), [h['key'] for h in hist], rng, None, 4)); pal = a.sfx or pick(PALETTES, [h['sfx'] for h in hist], rng, None, 3)
    beat = 60.0 / bpm; N = int((dur + 0.6) * SR); M = np.zeros(N); S = np.zeros(N)
    nb = int(np.ceil(dur / (4 * beat))) + 1; sec_prog = {}; last_mood = None; prog = None
    for bar in range(nb):
        t0 = bar * 4 * beat; fr = t0 * FPS; md = next((m for m in moods if m['a'] <= fr <= m['b']), moods[-1]); mood = md['mood']; dens, mode = MOODS.get(mood, (0.8, 'major'))
        if mood != last_mood or md['a'] != (sec_prog.get('a')):
            prog = PROG[mode][int(rng.integers(len(PROG[mode])))]; sec_prog = {'a': md['a']}; bi = 0
            if last_mood is not None and t0 > 0: add(M, riser(rng, min(beat * 2, 1.2)), max(0, t0 - min(beat * 2, 1.2)), 0.16)
            if mood in ('playful', 'epic', 'reveal') and t0 > 0: add(M, crash(rng), t0, 0.12)
            last_mood = mood
        deg = prog[bi % 4]; bi += 1; c = chord(key, mode, deg, sev); fn(M, t0, beat, c, mood, dens, rng, bar)
    if style == 'lofi_chill': M += lp(noise(rng, dur + 0.6), 6000) * 0.012 * (np.random.default_rng(1).random(N) > 0.9995)
    bass, ch, sc = chord(key, 'major' if moods[-1]['mood'] not in ('sad', 'tense', 'mystery') else 'minor', 1)
    add(M, bell(ch[0] + 12, 2.6), max(0, dur - 2.2), 0.28); add(M, bell(ch[2] + 12, 2.6), max(0, dur - 2.15), 0.18)
    fade = np.ones(N); i0, i1 = int((dur - 1.6) * SR), int((dur - 0.1) * SR); fade[i0:i1] = np.linspace(1, 0.35, i1 - i0); fade[i1:] = 0.0; M *= fade
    SF = palette(pal, rng); cues = json.load(open(a.cues)) if a.cues else []
    for c in cues:
        t = ALIAS.get(c['type'], c['type']); fnx = SF.get(t)
        if fnx: add(S, fnx(*c.get('args', [])), c['f'] / FPS, c.get('g', 0.7))
    def write(path, x): x = x / (np.max(np.abs(x)) + 1e-9) * 0.9; st = np.stack([x, x], 1); w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes()); w.close()
    os.makedirs(a.out, exist_ok=True); write(os.path.join(a.out, 'music.wav'), M); write(os.path.join(a.out, 'sfx.wav'), S if np.max(np.abs(S)) > 0 else S + 1e-6)
    choice = {'episode': a.episode, 'slug': a.slug, 'style': style, 'key': key, 'bpm': bpm, 'sfx': pal, 'duration': round(dur, 2)}; json.dump(choice, open(os.path.join(a.out, 'audio_choice.json'), 'w'), indent=1)
    hist.append(choice); os.makedirs(os.path.dirname(os.path.abspath(a.history)), exist_ok=True); json.dump(hist[-40:], open(a.history, 'w'), indent=1); print('audio:', choice)
if __name__ == '__main__': main()
