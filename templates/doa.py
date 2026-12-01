"""Sisipkan kata doa Arab ke transkrip take. Transkrip id-ID MEMBUANG bacaan Arab (jadi celah), padahal sorotan per kata butuh waktunya.
Celah sesudah kata <kunci> ditranskrip ulang dengan ar-XA: sekaligus bukti doanya terbaca lengkap.
Salin ke projects/<topik>/voice/, jalankan SEBELUM tighten.py:
  /usr/bin/python3 -I voice/doa.py take2 bacalah "Alhamdu lillahil ladzi ath'amani hadza, wa_razaqanihi min ghairi haulin minni wa_la quwwah."
Token Latin harus sejajar 1:1 dengan kata Arab (garis bawah = spasi dalam satu token). Jumlah beda -> waktu dibagi menurut urutan, cek sendiri.
Aslinya disimpan di takeN-asli.json; aman diulang. Pengucapan (makhraj, panjang-pendek) tidak bisa dinilai dari transkrip: minta user mendengar."""
import json, os, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "tools"))
import vertex

HERE = os.path.dirname(os.path.abspath(__file__))
take, kunci, latin = sys.argv[1], sys.argv[2].lower(), sys.argv[3].split()
P, ASLI = os.path.join(HERE, take + ".json"), os.path.join(HERE, take + "-asli.json")
d = json.load(open(ASLI if os.path.exists(ASLI) else P, encoding="utf-8"))
W = d["words"]
hits = [n for n, w in enumerate(W) if w["word"].strip(".,:;?!").lower() == kunci]
if not hits or hits[0] + 1 >= len(W):
    sys.exit(f"kata kunci '{kunci}' tidak ketemu (atau kata terakhir)")
i = max(hits, key=lambda n: W[n + 1]["start"] - W[n]["end"] if n + 1 < len(W) else -1)  # celah terpanjang
a, z = W[i]["end"] - 0.1, W[i + 1]["start"]
if z - a < 1.5:
    sys.exit(f"celah sesudah '{kunci}' hanya {z - a:.1f} dtk: doa tidak terbaca, atau sudah ikut ditranskrip")
tmp = os.path.join(HERE, "doa-celah.wav")
subprocess.run(["ffmpeg", "-nostdin", "-y", "-v", "error", "-ss", str(a), "-to", str(z), "-i", os.path.join(HERE, take + ".wav"), tmp], check=True)
text, ar = vertex.transcribe(tmp, vertex.token(), language="ar-XA")
os.remove(tmp)
ar = [w for w in ar if w["end"] > 0.3]  # ekor kata kunci ikut terdengar sebagai kata Arab palsu ("bacalah" -> "الله")
print(f"celah {a:.1f}–{z:.1f} dtk\n{text}\n{len(ar)} kata Arab, {len(latin)} token Latin")
if not ar:
    sys.exit("ar-XA tidak mendengar apa pun: JANGAN pakai take ini")
if len(ar) != len(latin):
    print("JUMLAH BEDA: bandingkan transkrip Arab dengan teks hadis; waktu di bawah hanya perkiraan")
n, m = len(latin), len(ar)
for k, tok in enumerate(latin):
    g, h = ar[min(m - 1, k * m // n)], ar[min(m - 1, max(k * m // n, (k + 1) * m // n - 1))]
    s, e = g["start"], h["end"]
    if m < n:  # satu kata Arab dipakai beberapa token: bagi rata
        grp = [q for q in range(n) if q * m // n == k * m // n]
        s, e = (s + (e - s) * grp.index(k) / len(grp), s + (e - s) * (grp.index(k) + 1) / len(grp))
    W.insert(i + 1 + k, {"word": tok.replace("_", " "), "start": round(a + s, 2), "end": round(a + e, 2)})
    print(f"  {a + s:6.2f} {a + e:6.2f}  {tok:16} {' '.join(x['word'] for x in ar[k * m // n:max(k * m // n + 1, (k + 1) * m // n)])}")
if not os.path.exists(ASLI):
    os.replace(P, ASLI)
json.dump(d, open(P, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
