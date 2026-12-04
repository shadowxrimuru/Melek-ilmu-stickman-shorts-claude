#!/usr/bin/env python3
"""DSP kecil untuk synth audio skill stickman v2 (numpy + scipy saja).

Diadaptasi dari dsp.py kit cartoon-audio-short (mromidev/claude-animated-shorts,
MIT) ke konvensi skill kita: SR 48 kHz, stereo (2, N), target akhir -14 LUFS.
Hanya fungsi yang dipakai modul synth di paket ini — bukan salinan penuh kit.
"""
import wave
import numpy as np
from scipy import signal

SR = 48000
TAU = 2 * np.pi


def ns(t):
    return int(round(t * SR))


def tt(dur):
    return np.arange(ns(dur)) / SR


def db(amp_db):
    """dB -> faktor amplitudo linear."""
    return 10.0 ** (amp_db / 20.0)


def rng(seed):
    return np.random.default_rng(seed)


# ---------------------------------------------------------------- filter
def _sos(kind, f, order=2):
    return signal.butter(order, f, btype=kind, fs=SR, output="sos")


def lp(x, f, order=2):
    return signal.sosfilt(_sos("lowpass", min(f, SR * 0.45), order), x, axis=-1)


def hp(x, f, order=2):
    return signal.sosfilt(_sos("highpass", f, order), x, axis=-1)


def bp(x, lo, hi, order=2):
    return signal.sosfilt(_sos("bandpass", [lo, min(hi, SR * 0.45)], order), x, axis=-1)


# ---------------------------------------------------------------- noise
def colored(n, r, slope=0.0, lo=20.0):
    """Noise dengan spektrum ~ f^-slope (0 putih, 1 pink, 2 coklat), std = 1."""
    X = np.fft.rfft(r.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    f = np.maximum(f, lo)
    X *= f ** (-slope / 2)
    x = np.fft.irfft(X, n)
    return x / (np.std(x) + 1e-12)


# ---------------------------------------------------------------- envelope / shaping
def ramp(n, kind="cos"):
    u = np.linspace(0, 1, max(n, 1))
    return 0.5 - 0.5 * np.cos(np.pi * u) if kind == "cos" else u


def fades(x, fin=0.003, fout=0.01):
    """Fade in/out pendek di ujung sinyal (menghindari klik)."""
    x = np.array(x, dtype=float, copy=True)
    a, b = ns(fin), ns(fout)
    n = x.shape[-1]
    if a > 0:
        x[..., : min(a, n)] *= ramp(a)[: min(a, n)]
    if b > 0:
        x[..., max(0, n - b):] *= ramp(b)[::-1][-min(b, n):]
    return x


def shape(x, gain, nper=1024, hop=256):
    """Penguatan spektral berubah terhadap waktu via STFT.

    gain(times[F], freqs[B]) -> matriks pengali magnitudo (B, F).
    Dipakai whoosh: pusat pita noise digeser naik lalu turun mengikuti waktu.
    """
    n = len(x)
    f, t, Z = signal.stft(x, fs=SR, window="hann", nperseg=nper,
                         noverlap=nper - hop, boundary="zeros", padded=True)
    G = gain(t, f)
    _, y = signal.istft(Z * G, fs=SR, window="hann", nperseg=nper,
                        noverlap=nper - hop, boundary=True)
    y = y[:n]
    if len(y) < n:
        y = np.pad(y, (0, n - len(y)))
    return y


def phase(f):
    """Frekuensi sesaat (Hz per sampel) -> fase (radian)."""
    return TAU * np.cumsum(f) / SR


def modal(dur, modes, r=None, glide=0.0, glide_tau=0.02):
    """Jumlah sinus yang meluruh eksponensial: modes = [(freq, amp, tau)].

    Dipakai untuk bunyi lonceng/logam: tiap mode = satu partial yang berdering.
    """
    t = tt(dur)
    y = np.zeros_like(t)
    g = 1 + glide * np.exp(-t / glide_tau) if glide else None
    for m in modes:
        f, a, tau = m[0], m[1], m[2]
        if f >= SR * 0.45:
            continue
        ph0 = r.uniform(0, TAU) if r is not None else 0.0
        if g is None:
            y += a * np.exp(-t / tau) * np.sin(TAU * f * t + ph0)
        else:
            y += a * np.exp(-t / tau) * np.sin(phase(f * g) + ph0)
    return y


# ---------------------------------------------------------------- stereo
def pan(x, p=0.0):
    """Pan constant-power sinyal mono; tengah -> L = R = x.
    Input stereo dilewatkan apa adanya (tidak di-pan ulang)."""
    x = np.asarray(x, float)
    if x.ndim == 2:
        return x
    th = (float(np.clip(p, -1, 1)) + 1) * np.pi / 4
    return np.stack([x * np.cos(th), x * np.sin(th)]) * np.sqrt(2)


def st(x):
    """Pastikan bentuk stereo (2, N)."""
    x = np.asarray(x, float)
    if x.ndim == 1:
        return np.stack([x, x])
    return np.concatenate([x, x]) if x.shape[0] == 1 else x


def place(buf, x, t, gain=1.0):
    """Tambahkan x (mono/stereo) ke buffer stereo (2, N) mulai detik t."""
    x = st(x)
    i = ns(t)
    a, b = max(0, i), min(buf.shape[1], i + x.shape[1])
    if b > a:
        buf[:, a:b] += gain * x[:, a - i: b - i]


# ---------------------------------------------------------------- loudness (ITU-R BS.1770-4 / EBU R128)
# Filter K-weighting (dua biquad) + gating absolut/relatif, mengikuti kit.
_KB1 = np.array([1.53512485958697, -2.69169618940638, 1.19839281085285])
_KA1 = np.array([1.0, -1.69065929318241, 0.73248077421585])
_KB2 = np.array([1.0, -2.0, 1.0])
_KA2 = np.array([1.0, -1.99004745483398, 0.99007225036621])


def kfilt(x):
    return signal.lfilter(_KB2, _KA2, signal.lfilter(_KB1, _KA1, x, axis=-1), axis=-1)


def _blocks(x, win, hop):
    x = st(x)
    z2 = kfilt(x) ** 2
    c = np.concatenate([np.zeros((2, 1)), np.cumsum(z2, axis=-1)], axis=-1)
    w, h = ns(win), ns(hop)
    if x.shape[1] < w:
        # File lebih pendek dari jendela 0,4 dtk (SFX pendek): bagi dengan
        # panjang sebenarnya, bukan 0,4 dtk — kalau tidak, loudness SFX
        # pendek diremehkan ~10*log10(0,4/dur) dB.
        z = (c[:, -1] / x.shape[1]).sum()
        return np.array([-0.691 + 10 * np.log10(z + 1e-30)]), np.array([z])
    s = np.arange(0, x.shape[1] - w + 1, h)
    z = ((c[:, s + w] - c[:, s]) / w).sum(0)
    return -0.691 + 10 * np.log10(z + 1e-30), z


def integrated(x):
    """Loudness terintegrasi (LUFS) dengan gating BS.1770."""
    L, z = _blocks(x, 0.4, 0.1)
    keep = L > -70
    if not keep.any():
        return -np.inf
    rel = -0.691 + 10 * np.log10(z[keep].mean()) - 10
    k2 = keep & (L > rel)
    return -0.691 + 10 * np.log10(z[k2].mean())


def momentary_max(x):
    """Nilai maksimum loudness momentary (blok 0,4 dtk) — untuk event pendek."""
    return float(_blocks(x, 0.4, 0.01)[0].max())


def true_peak(x):
    """True peak (dBTP) lewat upsampling 4x."""
    up = signal.resample_poly(st(x), 4, 1, axis=-1)
    return 20 * np.log10(np.abs(up).max() + 1e-30)


def norm_to(x, target_lufs, mode="integrated"):
    """Skala x agar loudness-nya mencapai target.

    mode 'integrated' untuk bed musik, 'momentary' untuk SFX pendek.
    Mengembalikan (x_baru, loudness_sebelum, faktor_gain).
    """
    cur = momentary_max(x) if mode == "momentary" else integrated(x)
    if not np.isfinite(cur):
        return x, cur, 1.0
    g = db(target_lufs - cur)
    return x * g, cur, g


# ---------------------------------------------------------------- wav io
def read_wav(path):
    with wave.open(path, "rb") as w:
        n, ch, sw, sr = w.getnframes(), w.getnchannels(), w.getsampwidth(), w.getframerate()
        raw = w.readframes(n)
    if sw == 2:
        x = np.frombuffer(raw, "<i2").astype(np.float64) / 32768.0
    elif sw == 3:
        b = np.frombuffer(raw, np.uint8).reshape(-1, 3).astype(np.int32)
        v = b[:, 0] | (b[:, 1] << 8) | (b[:, 2] << 16)
        x = np.where(v >= 1 << 23, v - (1 << 24), v).astype(np.float64) / float(1 << 23)
    elif sw == 4:
        x = np.frombuffer(raw, "<i4").astype(np.float64) / float(1 << 31)
    else:
        raise ValueError(sw)
    return x.reshape(-1, ch).T, sr


def write_wav(path, x, bits=24):
    x = st(x)
    ch, n = x.shape
    if bits == 24:
        q = np.clip(np.round(x.T * 8388607.0), -8388608, 8388607).astype("<i4")
        data = np.ascontiguousarray(q).view(np.uint8).reshape(n, ch, 4)[:, :, :3].tobytes()
        sw = 3
    else:
        q = np.clip(np.round(x.T * 32767.0), -32768, 32767).astype("<i2")
        data = q.tobytes()
        sw = 2
    with wave.open(path, "wb") as w:
        w.setnchannels(ch)
        w.setsampwidth(sw)
        w.setframerate(SR)
        w.writeframes(data)
