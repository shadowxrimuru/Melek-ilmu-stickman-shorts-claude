#!/usr/bin/env python3
"""Mixer synth v2: voice + bed musik + SFX -> mix akhir -14 LUFS.

Konvensi skill (sama dengan tools/mix.py + kit mix.py):
- musik = -6 dB (50%) dari loudness terintegrasi voice (BS.1770)
- SFX   = -6 dB dari voice, lalu peak dibatasi <= 0,70x peak voice
- tanpa ducking / kompresor: satu gain per stem + peak cap di SFX saja
- hasil akhir: satu gain ke -14 LUFS terintegrasi + peak cap -1 dBFS
  (sama seperti finish_audio.py kit)

Penggunaan: python3 mix_synth.py voice.mp3 music.wav sfx.wav [--out mix.wav]
  music/sfx boleh wav atau mp3; durasi dipotong/dipad ke panjang voice.
  Untuk SFX, beri file gabungan (beberapa SFX ditempatkan di timeline) —
  lihat make_examples.py --mix-test untuk contoh penempatan.
"""
import argparse
import subprocess
import sys
import numpy as np
from scipy.ndimage import minimum_filter1d
from dsp import SR, st, integrated, true_peak, db, write_wav


def decode(path):
    """Decode file audio apa pun ke float64 stereo 48 kHz via ffmpeg."""
    cmd = ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le",
           "-acodec", "pcm_f32le", "-ar", str(SR), "-ac", "2", "-"]
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode:
        raise RuntimeError(f"Gagal membaca {path}: {p.stderr.decode(errors='ignore')[-400:]}")
    x = np.frombuffer(p.stdout, dtype=np.float32).astype(np.float64)
    if not x.size:
        raise ValueError(f"File audio kosong: {path}")
    return x.reshape(-1, 2).T


def fit_length(x, n):
    """Potong atau pad (nol) ke n sampel."""
    x = st(x)
    if x.shape[1] >= n:
        return x[:, :n].copy()
    return np.pad(x, ((0, 0), (0, n - x.shape[1])))


def peak_cap(x, ceiling, look=0.003, rel=0.08):
    """Peak limiter lookahead satu stem (kit mix.py): gain hanya turun di
    tempat |x| melewati ceiling, lalu dilepas halus."""
    a = np.abs(x).max(0)
    need = np.minimum(1.0, ceiling / np.maximum(a, 1e-12))
    L = int(look * SR)
    g = minimum_filter1d(need, size=2 * L + 1, mode="nearest")
    k = np.exp(-1.0 / (rel * SR))
    out = np.empty_like(g)
    cur = 1.0
    for i in range(len(g)):
        cur = g[i] if g[i] < cur else cur * k + g[i] * (1 - k)
        out[i] = cur
    return x * out[None, :]


def mix(voice, music, sfx, target_lufs=-14.0):
    """Campur tiga stem. Mengembalikan (mix, laporan dict)."""
    n = voice.shape[1]
    music = fit_length(music, n)
    sfx = fit_length(sfx, n)
    Lv, Lm, Ls = integrated(voice), integrated(music), integrated(sfx)
    if not np.isfinite(Lv):
        raise ValueError("Voice terlalu senyap untuk dijadikan acuan level.")
    # musik & SFX masing-masing -6 dB dari voice
    music = music * db(Lv - 6.0 - Lm) if np.isfinite(Lm) else music * 0.0
    sfx = sfx * db(Lv - 6.0 - Ls) if np.isfinite(Ls) else sfx * 0.0
    # SFX: peak <= 0,70x peak voice
    vpk = np.abs(voice).max()
    sfx = peak_cap(sfx, 0.70 * vpk)
    mix = voice + music + sfx
    # satu gain ke target LUFS + peak cap -1 dBFS
    Lmix = integrated(mix)
    mix = mix * db(target_lufs - Lmix)
    mix = peak_cap(mix, db(-1.0), look=0.002, rel=0.05)
    return mix, {
        "voice_lufs": Lv, "voice_peak_db": 20 * np.log10(vpk),
        "music_db_vs_voice": integrated(music) - Lv,
        "sfx_db_vs_voice": integrated(sfx) - Lv,
        "sfx_peak_ratio": float(np.abs(sfx).max() / vpk),
        "mix_lufs_before": Lmix, "mix_lufs": integrated(mix),
        "mix_true_peak_dbtp": true_peak(mix),
        "mix_peak_dbfs": 20 * np.log10(np.abs(mix).max()),
    }


def main():
    ap = argparse.ArgumentParser(description="Mix voice + musik synth + SFX synth.")
    ap.add_argument("voice")
    ap.add_argument("music")
    ap.add_argument("sfx")
    ap.add_argument("--out", default="mix.wav")
    ap.add_argument("--target", type=float, default=-14.0)
    args = ap.parse_args()
    v, m, s = decode(args.voice), decode(args.music), decode(args.sfx)
    out, rep = mix(v, m, s, args.target)
    write_wav(args.out, out)
    print(f"voice {rep['voice_lufs']:.2f} LUFS  peak {rep['voice_peak_db']:.2f} dBFS")
    print(f"music {rep['music_db_vs_voice']:+.2f} dB vs voice   sfx {rep['sfx_db_vs_voice']:+.2f} dB vs voice")
    print(f"sfx peak {rep['sfx_peak_ratio']:.2f}x voice peak (batas 0,70x)")
    print(f"mix {rep['mix_lufs_before']:.2f} -> {rep['mix_lufs']:.2f} LUFS, "
          f"true peak {rep['mix_true_peak_dbtp']:.2f} dBTP, peak {rep['mix_peak_dbfs']:.2f} dBFS -> {args.out}")


if __name__ == "__main__":
    main()
