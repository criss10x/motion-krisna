"""QA take narator: kata utuh + TANPA tawa (dibuat di #63). Salin ke voice/ di samping gen_multi.py, lalu jalankan dari folder proyek:
  /usr/bin/python3 -I voice/cek_tawa.py 11 12 [13 ...]     # cek take narator dengan nomor itu
Kriteria lolos: transkrip cocok (setelah normalisasi ejaan shalawat/nama), tanpa token tawa (haha/hehe/hihi/(tertawa)),
tanpa kata tambahan, kepala/ekor/jeda antar-kata tidak berisi bunyi non-ucapan yang keras (indikasi tawa),
dan kecepatan wajar untuk jumlah katanya."""
import difflib, json, os, re, sys, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SEG = os.path.join(HERE, "seg")
src = open(os.path.join(HERE, "gen_multi.py"), encoding="utf-8").read()
ns = {"os": os, "__file__": os.path.join(HERE, "gen_multi.py")}
exec(src.split("# ===================== AKHIR")[0].split("import numpy as np", 1)[1], ns)
TEXT = {sid: t for sid, spk, t, _ in ns["SEGMENTS"] if spk == "NARATOR"}
LAUGH = re.compile(r"\b(ha){2,}\b|\bhe(he)+\b|\bhi(hi)+\b|\bwk+\b|tawa\)|tertawa\]|\(|\[", re.I)


def norm(s):
    s = s.lower().replace("’", "'")
    s = re.sub(r"s+h?al+al+ahu\s*'?\s*'?alaihi\s*wa\s*-?\s*sal+am", "saw", s)
    s = re.sub(r"\bsuwaibit\b", "suwaibith", s)
    s = re.sub(r"\b10\b", "sepuluh", s).replace("diberitahu", "diberi tahu").replace("nu'aiman", "nuaiman").replace("nuaiman", "nuaiman")
    s = s.replace("-", " ").replace("'", "")
    return re.findall(r"[a-z0-9]+", s)


def rms_db(a):
    if len(a) == 0:
        return -120.0
    r = np.sqrt(np.mean((a.astype(np.float64) / 32768.0) ** 2))
    return 20 * np.log10(max(r, 1e-9))


takes = sys.argv[1:] or ["11", "12"]
for sid in sorted(TEXT, key=lambda x: int(x[1:])):
    want = norm(TEXT[sid])
    for tk in takes:
        base = os.path.join(SEG, f"{sid}-{tk}")
        if not os.path.exists(base + ".json"):
            continue
        d = json.load(open(base + ".json", encoding="utf-8"))
        with wave.open(base + ".wav") as f:
            sr = f.getframerate(); pcm = np.frombuffer(f.readframes(f.getnframes()), np.int16)
        dur = len(pcm) / sr
        got = norm(d["text"])
        sm = difflib.SequenceMatcher(None, want, got, autojunk=False)
        diffs = [f"{' '.join(want[i1:i2]) or '∅'}→{' '.join(got[j1:j2]) or '∅'}" for op, i1, i2, j1, j2 in sm.get_opcodes() if op != "equal"]
        flags = []
        if diffs: flags.append("BEDA " + "; ".join(diffs))
        if LAUGH.search(d["text"]): flags.append("TOKEN-TAWA")
        ws = d["words"]
        seg = lambda a, b: pcm[int(max(0, a) * sr):int(max(0, b) * sr)]
        head, tail = ws[0]["start"], dur - ws[-1]["end"]
        if head > 0.45 and rms_db(seg(0.05, head - 0.05)) > -34: flags.append(f"KEPALA {head:.2f}s berbunyi")
        if tail > 0.45 and rms_db(seg(ws[-1]["end"] + 0.05, dur - 0.05)) > -34: flags.append(f"EKOR {tail:.2f}s berbunyi")
        for a, b in zip(ws, ws[1:]):
            g = b["start"] - a["end"]
            if g > 0.45:
                db = rms_db(seg(a["end"] + 0.06, b["start"] - 0.06))
                if db > -30: flags.append(f"JEDA {a['word']}→{b['word']} {g:.2f}s {db:.0f}dB")
        rate = len(want) / dur
        if rate < 1.75 and len(want) >= 6: flags.append(f"LAMBAT {rate:.2f}k/dtk")
        print(f"{sid}-{tk}: {dur:5.2f}s {len(want):2d} kata {rate:4.2f} k/dtk " + ("OK" if not flags else "| " + " | ".join(flags)))
