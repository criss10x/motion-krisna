"""Cues per segmen longform. Dari projects/<topik>/:
  /usr/bin/python3 -I voice/cues_seg.py 02        -> film-remotion/public/cues/seg02.json
Butuh voice/segNN/narasi.json (hasil tighten.py di folder segmen).
Kata transkrip yang salah dengar dibetulkan otomatis dengan menyelaraskan ke script.txt (difflib, blok sama panjang)."""
import difflib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
END_CARD = 0.9
# Kata pembuka tiap adegan (urut, sebanyak gambar di segmen itu), dicocokkan berurutan di transkrip.
# Kata umum (Rasulullah, mereka, Di) aman karena pencarian berurutan; angka bisa ditranskrip "10.000", bukan "sepuluh ribu".
OPENERS = {
    "01": ["Bayangkan rasa", "Di sebuah lembah", "Untuk bertahan", "Di lembah itu", "Berapa lama", "Kenapa mereka"],
    "02": ["Waktu itu", "Para pemuka", "Abu Thalib mendengarnya", "Banyak dari", "Di masa itu", "Maka mereka"],
    "03": ["Membunuh Nabi", "Tidak ada", "boleh duduk", "Perjanjian itu", "lalu digantung", "Tahukah kamu"],
    "04": ["Seluruh Bani", "kecuali satu", "Dalam sebagian", "Harga pun", "Para ayah"],
    "05": ["Yang punya", "Coba pikirkan", "Sekarang hartanya", "Tahukah kamu", "Di luar", "Dari luar"],
    "06": ["Di dalam lembah", "Setiap malam", "Tapi setelah", "Jadi kalau", "Abu Thalib dan", "Tapi yang"],
    "07": ["Suatu hari", "Tapi Abu Jahal", "Lalu lewat", "Abu Jahal tetap", "tulang rahang", "Sesekali"],
    "08": ["Mereka hanya", "Itu pun", "Tangisan anak-anak", "Sahabat Utbah", "Dalam sebagian", "Ia membakarnya", "Tahukah kamu"],
    "09": ["Tiga tahun", "Salah satunya", "Ia mendatangi", "Muth'im bin", "Malam itu", "Besok di"],
    "10": ["Keesokan harinya", "Abu Jahal langsung", "Zam'ah menyahut", "Abul Bakhtari menyusul", "Abu Jahal sadar", "Tapi suaranya"],
    "11": ["Tapi Allah", "Rayap itu", "Allah mengabarkan", "Abu Thalib mendatangi", "Ka'bah dibuka", "Sebagian mereka", "Tapi pemboikotan"],
    "12": ["Coba pikirkan", "Dan Khadijah", "Dalam surat", "Hari ini", "Dan kezaliman", "Tapi ujian"],
}
# opener di tengah kalimat yang awal kalimatnya bisa ditranskrip beda (mis. "Sepuluh ribu" -> "10.000"): mundur ke awal kalimat
BACK = set()


def clean(s):
    return re.sub(r"[^a-z0-9'À-ɏ-]", "", s.lower()).strip("'")


seg = sys.argv[1]
d = os.path.join(HERE, f"seg{seg}")
words = json.load(open(os.path.join(d, "narasi.json"), encoding="utf-8"))["words"]
script = open(os.path.join(d, "script.txt"), encoding="utf-8").read().split()

# selaraskan transkrip -> naskah
a, b = [clean(w["word"]) for w in words], [clean(w) for w in script]
fixed = 0
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if op == "replace" and i2 - i1 == j2 - j1:
        for i, j in zip(range(i1, i2), range(j1, j2)):
            words[i]["word"] = script[j]
            fixed += 1
    elif op != "equal":
        print(f"  beda: {' '.join(w['word'] for w in words[i1:i2])!r} vs naskah {' '.join(script[j1:j2])!r}")

idx, i = [], 0
for op in OPENERS[seg]:
    parts = [clean(p) for p in op.split()]
    while [clean(w["word"]) for w in words[i:i + len(parts)]] != parts:
        i += 1
        assert i < len(words), f"pembuka tidak ketemu: {op}"
    j = i
    if (seg, op) in BACK:
        while j > 0 and not re.search(r'[.!?"\u201d]$', words[j - 1]["word"]):
            j -= 1
    idx.append(j)
    i += 1
assert idx[0] == 0 or idx[0] < 3, idx
narr_end = words[-1]["end"]
bounds = [0.0] + [round((words[k - 1]["end"] + words[k]["start"]) / 2, 3) for k in idx[1:]] + [round(narr_end + 0.5, 3)]
scenes = [{"id": n + 1, "start": bounds[n], "end": bounds[n + 1]} for n in range(len(bounds) - 1)]
dur = round(bounds[-1] + END_CARD, 3)
scenes[-1]["end"] = dur
out = {"w": 1920, "h": 1080, "fps": 30, "duration": dur, "scenes": scenes,
       "words": [{"w": w["word"], "s": w["start"], "e": w["end"]} for w in words]}
dst = os.path.join(HERE, "..", "film-remotion", "public", "cues", f"seg{seg}.json")
os.makedirs(os.path.dirname(dst), exist_ok=True)
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"seg{seg}: {dur}s, {len(scenes)} adegan, {fixed} kata dibetulkan")
for s in scenes:
    print(f"  {s['id']:2d} {s['start']:6.2f}-{s['end']:6.2f} ({s['end'] - s['start']:.1f}s)")
