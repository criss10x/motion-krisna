"""Ringkasan satu proyek ID untuk menulis versi EN (format timing.ts + K): naskah TTS, pembagian adegan, kunci K yang
DIPAKAI beserta kata ID-nya, dan kandidat teks layar per file src. Dari root repo:
  /usr/bin/python3 -I tools/en_inspect.py projects/<topik>"""
import glob, json, os, re, sys
P = sys.argv[1].rstrip("/")
src = os.path.join(P, "film-remotion", "src")
print("== script.txt\n" + open(os.path.join(P, "voice", "script.txt"), encoding="utf-8").read().strip())
W = json.load(open(os.path.join(P, "voice", "narasi.json"), encoding="utf-8"))["words"]
cues = open(os.path.join(P, "voice", "cues.py"), encoding="utf-8").read()
m = re.search(r"(?m)^OPENERS = (\[.*\])", cues)
O = eval(m.group(1)) if m else []
if O and all(isinstance(o, int) for o in O):
    print("\n== adegan (OPENERS indeks)")
    for i, (a, b) in enumerate(zip(O, O[1:] + [len(W)]), 1):
        print(f"{i:>2} [{a}] " + " ".join(x["word"] for x in W[a:b]))
else:
    print("\n== OPENERS", O)
t = open(os.path.join(src, "timing.ts"), encoding="utf-8").read()
a = t.index("  const K = {"); b = t.index("\n  };", a)
body = t[a + 12:b]
allsrc = "".join(open(f, encoding="utf-8").read() for f in glob.glob(os.path.join(src, "*.tsx"))) + t[:a] + t[b:]
keys = list(dict.fromkeys(re.findall(r"(?<![\w.])(\w+): ", body)))
ent = dict(re.findall(r"(\w+): ((?:kw|w|we)\([^)]*(?:\([^)]*\)[^)]*)*\)(?: [+-] [\d.]+)?|\w+)", body))
used = [k for k in keys if re.search(rf"K\.{k}\b", allsrc)]
def word(e):
    mm = re.match(r"we?\((\d+)\)", e or "")
    return f"={W[int(mm.group(1))]['word']}" if mm and int(mm.group(1)) < len(W) else ""
print(f"\n== K dipakai {len(used)}/{len(keys)}  ·  " + re.search(r"const \[[^\]]*\] = starts", t).group(0))
print(" | ".join(f"{k}:{ent.get(k, '?')}{word(ent.get(k))}" for k in used))
pre = t[t.index("= starts") + 9:a].strip()
if pre:
    print("\n== baris timing.ts sebelum K (perlu TEDITS bila ada kata ID):\n" + pre[:600])
print("\n== kandidat teks layar")
pat = re.compile(r'text=\{?"[^"]*"|label="[^"]*"|head="[^"]*"|sub="[^"]*"|a="[^"]*"|b="[^"]*"|txt: "[^"]*"|>[^<>{}]*[A-Za-z]{3,}[^<>{}]*<|\["[A-Z][^\]]*\]|`[^`]*[A-Z]{3,}[^`]*`')
for f in sorted(glob.glob(os.path.join(src, "*.tsx"))):
    name = os.path.basename(f)
    lines = open(f, encoding="utf-8").read().split("\n")
    hits = [(i, l.strip()) for i, l in enumerate(lines, 1) if pat.search(l) and not l.strip().startswith("//")
            and not re.search(r"Gradient|stopColor|filter id|<path|className", l)]
    used_file = name == "Video.tsx" or re.search(rf"from \"\./{name[:-4]}\"", allsrc)
    if hits and used_file:
        print(f"-- {name}")
        for i, l in hits:
            print(f"{i}: {l[:200]}")
