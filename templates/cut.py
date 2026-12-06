"""Potong satu rentang kata dari voice/narasi.wav + narasi.json (indeks kata inklusif).
  /usr/bin/python3 -I voice/cut.py 139 158
Batas potong = tengah jeda sebelum kata pertama dan tengah jeda sesudah kata terakhir."""
import json, os, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
i0, i1 = int(sys.argv[1]), int(sys.argv[2])
d = json.load(open(os.path.join(HERE, "narasi.json"), encoding="utf-8")); W = d["words"]
with wave.open(os.path.join(HERE, "narasi.wav")) as f:
    sr, ch, sw = f.getframerate(), f.getnchannels(), f.getsampwidth(); pcm = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
a = (W[i0 - 1]["end"] + W[i0]["start"]) / 2; b = (W[i1]["end"] + W[i1 + 1]["start"]) / 2
cut = b - a
print("hapus:", " ".join(w["word"] for w in W[i0:i1 + 1]), f"| {a:.2f}-{b:.2f} ({cut:.2f} dtk)")
fade = int(0.01 * sr)
A, B = pcm[:int(a * sr)].astype(np.float32), pcm[int(b * sr):].astype(np.float32)
A[-fade:] *= np.linspace(1, 0, fade); B[:fade] *= np.linspace(0, 1, fade)
out = np.concatenate([A, B]).clip(-32768, 32767).astype(np.int16)
for w in W[i1 + 1:]: w["start"], w["end"] = round(w["start"] - cut, 3), round(w["end"] - cut, 3)
d["words"] = W[:i0] + W[i1 + 1:]
d.setdefault("cuts", []).append([round(a, 3), round(b, 3)])
with wave.open(os.path.join(HERE, "narasi.wav"), "wb") as f:
    f.setnchannels(ch); f.setsampwidth(sw); f.setframerate(sr); f.writeframes(out.tobytes())
json.dump(d, open(os.path.join(HERE, "narasi.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"durasi akhir {len(out) / sr:.2f} dtk, {len(d['words'])} kata")
