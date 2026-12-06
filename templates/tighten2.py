"""tighten.py per bagian: hook boleh lebih rapat & cepat dari isi.
  /usr/bin/python3 -I voice/tighten2.py take1 "29:0.22:1.18" "-1:0.40:1.07"
Tiap argumen = katakhir:CAP:tempo (katakhir = indeks kata terakhir bagian itu, -1 = sampai habis).
Batas bagian = tengah jeda setelah kata terakhirnya. Menulis voice/narasi.wav + narasi.json (SPEED = 1.0 di cues.py)."""
import json, os, re, subprocess, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
take = sys.argv[1]
parts = [tuple(float(x) for x in a.split(":")) for a in sys.argv[2:]]
src = os.path.join(HERE, f"{take}.wav")
with wave.open(src) as f:
    sr, ch, sw = f.getframerate(), f.getnchannels(), f.getsampwidth()
    pcm = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
dur = len(pcm) / sr
data = json.load(open(os.path.join(HERE, f"{take}.json"), encoding="utf-8"))
W = data["words"]

log = subprocess.run(["ffmpeg", "-i", src, "-af", "silencedetect=n=-38dB:d=0.2", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
sil = list(zip([float(x) for x in re.findall(r"silence_start: ([0-9.]+)", log)],
               [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", log)]))

# batas bagian (waktu take asli)
edges = [0.0]
for last, _, _ in parts[:-1]:
    k = int(last)
    a, b = W[k]["end"], W[k + 1]["start"]
    inside = [s for s in sil if s[1] > a - 0.3 and s[0] < b + 0.3]
    edges.append(round((inside[0][0] + inside[0][1]) / 2, 3) if inside else round((a + b) / 2, 3))
edges.append(dur)

fade = int(0.01 * sr)
segs, regions, offset = [], [], 0.0
for n, (_, cap, speed) in enumerate(parts):
    r0, r1 = edges[n], edges[n + 1]
    cuts = []
    for a, b in sil:
        a, b = max(a, r0), min(b, r1)
        if b - a > cap:
            mid = (a + b) / 2
            cuts.append((mid - (b - a) / 2 + cap / 2, mid + (b - a) / 2 - cap / 2))
    keep, last = [], r0
    for a, b in cuts + [(r1, r1)]:
        seg = pcm[int(last * sr):int(a * sr)].astype(np.float32)
        if len(seg) > 2 * fade:
            seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
        keep.append(seg); last = b
    out = np.concatenate(keep).clip(-32768, 32767).astype(np.int16)
    tmp, tmp2 = os.path.join(HERE, f"_p{n}.wav"), os.path.join(HERE, f"_q{n}.wav")
    with wave.open(tmp, "wb") as f:
        f.setnchannels(ch); f.setsampwidth(sw); f.setframerate(sr); f.writeframes(out.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", f"atempo={speed}", "-ar", "48000", "-ac", "1", tmp2], check=True)
    os.remove(tmp)
    with wave.open(tmp2) as f:
        q = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16)
    os.remove(tmp2)
    segs.append(q)
    regions.append(dict(r0=r0, r1=r1, cap=cap, speed=speed, cuts=cuts, offset=offset))
    print(f"bagian {n + 1}: {r0:.2f}-{r1:.2f} dtk asli, {len(cuts)} jeda dipangkas, cap {cap}, tempo {speed} -> {len(q) / 48000:.2f} dtk")
    offset += len(q) / 48000

def remap(t):
    for g in regions:
        if t <= g["r1"] or g is regions[-1]:
            t = max(t, g["r0"])
            removed = sum(min(b, t) - a for a, b in g["cuts"] if t > a)
            return round(g["offset"] + (t - g["r0"] - removed) / g["speed"], 3)

with wave.open(os.path.join(HERE, "narasi.wav"), "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(48000); f.writeframes(np.concatenate(segs).tobytes())
for w in W:
    w["start"], w["end"] = remap(w["start"]), remap(w["end"])
data["remap"] = {"take": take, "parts": [dict(r0=g["r0"], r1=g["r1"], cap=g["cap"], speed=g["speed"]) for g in regions]}
json.dump(data, open(os.path.join(HERE, "narasi.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
sp = W[-1]["end"] - W[0]["start"]
print(f"durasi akhir {offset:.2f} dtk; {len(W)} kata / {sp:.1f} dtk = {len(W) / sp:.2f} kata/dtk")
