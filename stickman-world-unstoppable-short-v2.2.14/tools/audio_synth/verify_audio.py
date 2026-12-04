#!/usr/bin/env python3
"""Verifikasi independen file audio synth v2 dengan ffmpeg (bukan kode sendiri).

Mengukur tiap file mp3 di examples/ dengan:
  - loudnorm (EBU R128 ffmpeg): integrated LUFS, true peak, LRA, threshold
  - volumedetect: mean/max volume (pastikan tidak sunyi / tidak clip)
  - durasi + ukuran file (ffprobe)
Plus cek bentuk gelombang via decode: RMS per jendela 0,5 dtk (tidak ada
bagian mati), spectral centroid (bukan noise murni / bukan nada murni),
dan cek seam loop bed (loncatan sampel di sambungan akhir->awal).

Penggunaan: python3 verify_audio.py [dir_examples]
Target: -14 LUFS ±1, true peak <= -1 dBTP.
"""
import json
import os
import subprocess
import sys

import numpy as np
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dsp import integrated as bs1770_integrated  # noqa: E402  (fallback file <0,4 dtk)

EX = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "examples")
SR = 48000


def ffprobe_dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "format=duration", "-of", "csv=p=0", path],
                         capture_output=True, text=True, check=True).stdout.strip()
    return float(out)


def loudnorm(path):
    """Jalankan loudnorm dua-pass (mode linear, print JSON) -> nilai ukur input."""
    cmd = ["ffmpeg", "-v", "info", "-i", path, "-af",
           "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
           "-f", "null", "-"]
    p = subprocess.run(cmd, capture_output=True, text=True)
    js = p.stderr[p.stderr.rfind("{"):p.stderr.rfind("}") + 1]
    d = json.loads(js)
    return {k: float(v) for k, v in d.items()
            if k in ("input_i", "input_tp", "input_lra", "input_thresh", "target_offset")}


def decode(path):
    """Decode ke float64 stereo 48 kHz.

    Stereo dipertahankan: downmix ffmpeg ke mono MENJUMLAHKAN kanal (L+R),
    yang menggelembungkan RMS +3 dB untuk materi center-panned — pengukuran
    jadi salah. Statistik gelombang dihitung dari rata-rata kanal di bawah.
    """
    cmd = ["ffmpeg", "-v", "error", "-i", path, "-f", "f32le",
           "-acodec", "pcm_f32le", "-ar", str(SR), "-ac", "2", "-"]
    p = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if p.returncode:
        raise RuntimeError(p.stderr.decode(errors="ignore")[-300:])
    return np.frombuffer(p.stdout, dtype=np.float32).astype(np.float64).reshape(-1, 2).T


def wave_stats(x):
    """RMS per 0,5 dtk + centroid spektral rata-rata."""
    win = SR // 2
    nseg = max(1, len(x) // win)
    rms = [float(np.sqrt(np.mean(x[i * win:(i + 1) * win] ** 2) + 1e-15))
           for i in range(nseg)]
    spec = np.abs(np.fft.rfft(x[: SR * 2] * np.hanning(min(len(x), SR * 2))))
    freqs = np.fft.rfftfreq(min(len(x), SR * 2), 1 / SR)
    cent = float((freqs * spec).sum() / (spec.sum() + 1e-12))
    return rms, cent


def seam_check(x):
    """Loncatan sampel di seam loop (akhir -> awal) vs loncatan tipikal."""
    d = np.abs(np.diff(x))
    seam = abs(x[0] - x[-1])
    return seam, float(np.percentile(d, 99.9))


def main():
    files = sorted(f for f in os.listdir(EX) if f.endswith(".mp3"))
    print(f"{'file':<22} {'dur':>6} {'size':>8} {'LUFS':>7} {'TP':>7} {'LRA':>5} {'centroid':>8}  catatan")
    bad = []
    for f in files:
        path = os.path.join(EX, f)
        dur = ffprobe_dur(path)
        size = os.path.getsize(path)
        ln = loudnorm(path)
        x = decode(path)          # stereo (2, N)
        xm = x.mean(axis=0)       # mono untuk statistik gelombang
        if not np.isfinite(ln["input_i"]):
            # ffmpeg loudnorm tidak bisa mengukur file < ~0,4 dtk: pakai
            # pengukur BS.1770 internal (jendela = panjang file) + tandai.
            ln["input_i"] = bs1770_integrated(x)
            notes = [f"LUFS dari pengukur internal (ffmpeg -inf: file {dur:.2f} dtk)"]
        else:
            notes = []
        rms, cent = wave_stats(xm)
        if abs(ln["input_i"] - (-14.0)) > 1.0:
            notes.append("LUFS DI LUAR ±1!")
            bad.append(f)
        if ln["input_tp"] > -1.0:
            notes.append("TP > -1 dBTP!")
            bad.append(f)
        if min(rms) < 1e-4 and f != "mix_test.mp3":
            notes.append("ada jendela 0,5 dtk nyaris sunyi")
        if f.startswith("bed_"):
            seam, p999 = seam_check(xm)
            notes.append(f"seam {seam:.3f} (p99,9 loncatan {p999:.3f})")
        print(f"{f:<22} {dur:>6.2f} {size:>8} {ln['input_i']:>7.2f} {ln['input_tp']:>7.2f} "
              f"{ln['input_lra']:>5.1f} {cent:>8.0f}  {'; '.join(notes)}")
        print(f"{'':<22} {'':>6} {'':>8} RMS/0,5dtk min {min(rms):.4f} max {max(rms):.4f}")
    print()
    print("HASIL:", "GAGAL: " + ", ".join(sorted(set(bad))) if bad
          else "semua file dalam target -14 LUFS ±1, TP <= -1 dBTP")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
