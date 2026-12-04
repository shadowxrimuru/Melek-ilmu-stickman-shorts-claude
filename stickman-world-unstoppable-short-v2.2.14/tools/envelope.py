#!/usr/bin/env python3
"""V3.1: per-frame voice loudness envelope (0..1, 30 fps) for lip-flap: python3 envelope.py voice.mp3 > work/env.json  then use talk(env, f) from anim.js."""
import subprocess, sys, json, numpy as np
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', sys.argv[1], '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
x = np.frombuffer(raw, dtype='<i2').astype(float) / 32768; n = len(x) // (16000 // 30); r = np.sqrt((x[:n * (16000 // 30)].reshape(n, -1) ** 2).mean(1)); r = r / (np.percentile(r, 95) + 1e-9)
print(json.dumps([round(float(v), 3) for v in np.clip(r, 0, 1)]))
