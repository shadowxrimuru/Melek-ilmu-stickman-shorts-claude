#!/usr/bin/env python3
"""Generate contoh audio synth v2: 1 bed musik + 4 SFX, encode mp3 96k.

Juga membuat 1 mix test: bed + SFX di bawah satu voice contoh dari skill
(genre_demo comedy, 10 dtk) pada 50% — lewat mix_synth.py.

Penggunaan (dari folder audio/):
  python3 tools/audio_synth/make_examples.py [--voice PATH] [--no-mix-test]

Keluaran di examples/:
  bed_ceria_24s.mp3  sfx_whoosh.mp3  sfx_pop.mp3  sfx_chime.mp3  sfx_thud.mp3
  mix_test.mp3 (+ .wav perantara: bed_ceria_24s.wav, sfx_stem_test.wav, mix_test.wav)
Normalisasi: bed -> -14 LUFS terintegrasi; tiap SFX -> -14 LUFS terintegrasi
(diukur pada file itu sendiri; momentary max dipakai HANYA di dalam mixer
untuk event, bukan untuk file contoh — karena momentary max SFX yang
meluruh selalu ~2-3 dB di atas integrated-nya, dan ffmpeg mengukur integrated).
File < 0,4 dtk (pop) tidak bisa diukur loudnorm ffmpeg (hasil -inf) —
verifikasi memakai pengukur BS.1770 internal untuk file itu.
"""
import argparse
import os
import subprocess
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from dsp import SR, ns, rng, st, write_wav, norm_to, integrated, momentary_max, true_peak, db  # noqa: E402
from instruments import m2f  # noqa: E402,F401  (dipakai tidak langsung via music)
from music import build_bed  # noqa: E402
from sfx import whoosh, pop, chime, thud  # noqa: E402
from mix_synth import decode, mix, peak_cap  # noqa: E402

EXAMPLES = os.path.join(HERE, "examples")
EXAMPLES = os.path.normpath(EXAMPLES)
VOICE_DEFAULT = os.path.expanduser(
    "~/workspace/stickman-skill-work/stickman-world-unstoppable-short-v1/"
    "example/genre_demo/audio/comedy/voice.mp3")


def encode_mp3(wav_path, mp3_path):
    """Encode mp3 96k stereo 48 kHz (ukuran kecil untuk paket <=10 MB)."""
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav_path,
                    "-codec:a", "libmp3lame", "-b:a", "96k", "-ar", "48000",
                    "-ac", "2", mp3_path], check=True)


def norm_file(y, mode, target=-14.0):
    """Normalisasi + peak limiter lookahead -1 dBFS (bukan skala polos, supaya
    loudness tidak ikut turun saat ada transient petik yang tinggi).
    Kembalikan (y, sebelum, sesudah)."""
    y, before, _ = norm_to(st(y), target, mode=mode)
    y = peak_cap(y, db(-1.0), look=0.002, rel=0.05)
    after = integrated(y) if mode == "integrated" else momentary_max(y)
    return y, before, after


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default=VOICE_DEFAULT)
    ap.add_argument("--no-mix-test", action="store_true")
    args = ap.parse_args()
    os.makedirs(EXAMPLES, exist_ok=True)
    r = rng(7)
    report = []

    # --- 1. bed musik ceria 24 dtk (loop-able) -------------------------
    bed = build_bed(dur=24.0, bpm=120.0, key=0, seed=11)
    bed, b_before, b_after = norm_file(bed, "integrated")
    bed_wav = os.path.join(EXAMPLES, "bed_ceria_24s.wav")
    bed_mp3 = os.path.join(EXAMPLES, "bed_ceria_24s.mp3")
    write_wav(bed_wav, bed)
    encode_mp3(bed_wav, bed_mp3)
    report.append(("bed_ceria_24s.mp3", bed_mp3, b_before, b_after, "integrated"))

    # --- 2. SFX --------------------------------------------------------
    specs = [
        ("sfx_whoosh", whoosh(0.6, r, peak=0.3, f_lo=300, f_hi=2400), "integrated"),
        ("sfx_pop", pop(r), "integrated"),
        ("sfx_chime", chime(r), "integrated"),
        ("sfx_thud", thud(r), "integrated"),
    ]
    sfx_sounds = {}
    for name, y, mode in specs:
        y, before, after = norm_file(y, mode)
        sfx_sounds[name] = y
        wav = os.path.join(EXAMPLES, f"{name}.wav")
        mp3 = os.path.join(EXAMPLES, f"{name}.mp3")
        write_wav(wav, y)
        encode_mp3(wav, mp3)
        report.append((f"{name}.mp3", mp3, before, after, mode))

    for name, path, before, after, mode in report:
        size = os.path.getsize(path)
        dur = float(subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "csv=p=0", path], capture_output=True, text=True,
            check=True).stdout.strip())
        print(f"{name}: {dur:.2f} dtk, {size} byte, "
              f"{mode} {before:.2f} -> {after:.2f} LUFS")

    # --- 3. mix test ----------------------------------------------------
    if not args.no_mix_test:
        from dsp import place, pan
        from voice_standin import build_voice
        voice = decode(args.voice)
        if not np.isfinite(integrated(voice)):
            # Voice contoh paket ternyata SUNYI (placeholder, -91 dB).
            # Pakai voice stand-in hasil synth formant — hanya untuk tes level.
            print("PERINGATAN: voice contoh sunyi (placeholder) — "
                  "mix test memakai voice stand-in (babble formant, bukan suara asli).")
            vs, _, _ = norm_to(st(build_voice(10.0, seed=3)), -14.0, mode="integrated")
            vs_wav = os.path.join(EXAMPLES, "voice_standin_10s.wav")
            write_wav(vs_wav, vs)
            voice = vs
        n = voice.shape[1]
        # bed dipotong ke panjang voice (10 dtk = 5 bar penuh, tetap musikal)
        bed_stem = st(bed)[:, :n]
        # stem SFX: pop 2 dtk, whoosh 5 dtk, chime 7,5 dtk, thud 9 dtk
        stem = np.zeros((2, n))
        place(stem, pan(sfx_sounds["sfx_pop"], 0.0), 2.0, 1.0)
        place(stem, pan(sfx_sounds["sfx_whoosh"], 0.1), 5.0, 1.0)
        place(stem, pan(sfx_sounds["sfx_chime"], 0.2), 7.5, 1.0)
        place(stem, pan(sfx_sounds["sfx_thud"], 0.0), 9.0, 1.0)
        stem_wav = os.path.join(EXAMPLES, "sfx_stem_test.wav")
        write_wav(stem_wav, stem)
        bed_stem_wav = os.path.join(EXAMPLES, "bed_stem_test.wav")
        write_wav(bed_stem_wav, bed_stem)
        out, rep = mix(voice, bed_stem, stem)
        mix_wav = os.path.join(EXAMPLES, "mix_test.wav")
        mix_mp3 = os.path.join(EXAMPLES, "mix_test.mp3")
        write_wav(mix_wav, out)
        encode_mp3(mix_wav, mix_mp3)
        print(f"mix_test: voice {rep['voice_lufs']:.2f} LUFS, "
              f"musik {rep['music_db_vs_voice']:+.2f} dB, SFX {rep['sfx_db_vs_voice']:+.2f} dB, "
              f"SFX peak {rep['sfx_peak_ratio']:.2f}x voice, "
              f"mix {rep['mix_lufs']:.2f} LUFS, TP {rep['mix_true_peak_dbtp']:.2f} dBTP")
        print(f"mix_test.mp3: {os.path.getsize(mix_mp3)} byte")


if __name__ == "__main__":
    main()
