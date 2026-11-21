"""QA rasio narasi vs SFX per jendela 0,5 dtk: /usr/bin/python3 -I film/ratio.py 01"""
import subprocess, sys, numpy as np
n = sys.argv[1]
def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)
v, f = load(f"film/stem-voice-seg{n}.wav"), load(f"film/stem-fx-seg{n}.wav")
w = 8000
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
bad, gaps = [], []
for i in range(0, min(len(v), len(f)) - w, w):
    vd, fd = db(v[i:i + w]), db(f[i:i + w])
    t = i / 16000
    if vd > -40 and fd > vd - 4: bad.append(f"{t:.1f}s v{vd:.0f} fx{fd:.0f}")
    if vd <= -40 and fd > -25: gaps.append(f"{t:.1f}s fx{fd:.0f}")
print(f"seg{n}: SFX menutupi narasi di {len(bad)} jendela:", ", ".join(bad[:12]))
print(f"  SFX menonjol di jeda narasi ({len(gaps)}):", ", ".join(gaps[:12]))
