"""CC .srt + bab YouTube dari cues semua segmen (offset = durasi frame tiap segmen di KhandaqFull).
Dari projects/khandaq-longform/: /usr/bin/python3 -I publishing/make_srt.py"""
import json, math, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
CUES = os.path.join(HERE, "..", "film-remotion", "public", "cues")
# judul bab per segmen (urut seg01, seg02, ...); bab terakhir = end screen
TITLES = ["Lembah yang lapar", "Kenapa Quraisy memboikot Bani Hasyim", "Lembaran perjanjian di dalam Ka'bah", "Abu Lahab memilih pergi", "Harta Khadijah dan niat", "Ranjang yang berpindah", "Sekarung gandum Hakim bin Hizam", "Daun dan kulit kering", "Lima orang yang hatinya belum mati", "Lembaran ini harus dirobek", "Rayap kecil dan Bismikallahumma", "Bersama kesulitan ada kemudahan"]
END_TITLE = "Episode berikutnya"
SRT_NAME = "nabi-08-boikot.id.srt"
FIXW = {"wasallam": "wa sallam", "wasallam,": "wa sallam,", "sallallahu": "shallallahu"}


def ts(t, sep=","):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02d}:{m:02d}:{int(s):02d}{sep}{int(round((s % 1) * 1000)):03d}"


subs, chapters, off = [], [], 0.0
import glob
SEGS = sorted(glob.glob(os.path.join(CUES, "seg*.json")))
for n in range(1, len(SEGS) + 1):
    c = json.load(open(os.path.join(CUES, f"seg{n:02d}.json"), encoding="utf-8"))
    chapters.append((off, TITLES[n - 1] if n <= len(TITLES) else f"Bab {n}"))
    line, start, end = [], None, 0
    for w in c["words"]:
        word = FIXW.get(w["w"], w["w"])
        if start is None:
            start = w["s"]
        line.append(word)
        end = w["e"]
        text = " ".join(line)
        if re.search(r'[.?!]"?$', word) or len(text) > 38 or end - start > 3.6:
            subs.append((off + start, off + end + 0.15, text)); line, start = [], None
    if line:
        subs.append((off + start, off + end + 0.15, " ".join(line)))
    off += math.ceil(c["duration"] * 30) / 30
chapters.append((off, END_TITLE))
for i in range(len(subs) - 1):  # tanpa tumpang tindih
    a, b, t = subs[i]
    subs[i] = (a, min(b, subs[i + 1][0] - 0.02), t)
with open(os.path.join(HERE, SRT_NAME), "w", encoding="utf-8") as f:
    for i, (a, b, t) in enumerate(subs, 1):
        f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n")
with open(os.path.join(HERE, "chapters.txt"), "w", encoding="utf-8") as f:
    for t, title in chapters:
        f.write(f"{int(t // 60)}:{int(t % 60):02d} {title}\n")
print(len(subs), "baris CC; total", ts(off + 20, "."))
print(open(os.path.join(HERE, "chapters.txt"), encoding="utf-8").read())
