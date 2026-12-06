"""Sisipkan sunyi supaya jeda setelah kata tertentu = panjang yang diminta (mis. jeda diam #91).
  /usr/bin/python3 -I voice/gaps.py 6:0.85 22:1.1 32:5.6 41:0.7   (indeks kata : total jeda dtk)
Membaca & menimpa voice/narasi.wav + narasi.json (hasil tighten2)."""
import json, os, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
want = {int(a.split(":")[0]): float(a.split(":")[1]) for a in sys.argv[1:]}
d = json.load(open(os.path.join(HERE, "narasi.json"), encoding="utf-8")); W = d["words"]
with wave.open(os.path.join(HERE, "narasi.wav")) as f:
    sr, ch, sw = f.getframerate(), f.getnchannels(), f.getsampwidth(); pcm = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
out, last, shift = [], 0, 0.0
ins = []
for i in sorted(want):
    a, b = W[i]["end"], W[i + 1]["start"]; add = want[i] - (b - a)
    if add <= 0: continue
    cut = int(((a + b) / 2) * sr)
    out.append(pcm[last:cut]); out.append(np.zeros(int(add * sr), dtype=np.int16)); last = cut
    ins.append(((a + b) / 2, add)); print(f"kata {i} {W[i]['word']!r}: jeda {b - a:.2f} -> {want[i]:.2f} (+{add:.2f})")
out.append(pcm[last:])
def mv(t): return t + sum(add for at, add in ins if t > at)
for w in W: w["start"], w["end"] = round(mv(w["start"]), 3), round(mv(w["end"]), 3)
d["gaps"] = [[round(a, 3), round(b, 3)] for a, b in ins]
with wave.open(os.path.join(HERE, "narasi.wav"), "wb") as f:
    f.setnchannels(ch); f.setsampwidth(sw); f.setframerate(sr); f.writeframes(np.concatenate(out).tobytes())
json.dump(d, open(os.path.join(HERE, "narasi.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"durasi akhir {sum(len(x) for x in out) / sr:.2f} dtk")
