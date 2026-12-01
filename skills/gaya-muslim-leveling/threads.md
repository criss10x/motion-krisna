# Threads @krisnasuryana: formula & 11 pola hook

Berlaku sejak 29 Nov 2026 (dari user), menggantikan aturan lama "hook ≤12 kata, post 2 dalil, post 3 refleksi".

Threads diposting sebagai **teks saja**. `projects/<topik>/threads.txt` berisi 3 post yang dipisah baris `---`, masing-masing maks 500 karakter. Kirim lewat `tools/repliz.py threads`.

## Formula dasar (wajib)
**Hook (1 kalimat) + Cerita Aku + Pelajaran Baru + CTA Lembut**

Jangan ceramah di kalimat pertama. Cerita dulu, pelajaran belakangan. Suaranya "aku juga lagi belajar", bukan "aku ngajarin kamu".

Dipetakan ke 3 post:

| Post | Isi |
|---|---|
| 1 | **Hook** satu kalimat pendek dari salah satu pola di bawah, diakhiri titik dua atau tanda tanya. Lalu **cerita aku** 2–3 kalimat: pengalaman atau anggapan lama yang relatable. Tanpa dalil, tanpa "kita harus". |
| 2 | **Pelajaran baru**, dibuka "Ternyata…". Dalil dari naskah video (ayat/hadis bernomor, akurasi sama dengan naskah), dijelaskan dengan bahasa awam. |
| 3 | Satu kalimat inti atau payoff video, lalu **CTA lembut**: "Kamu pernah ngalamin yang sama?" / "Save buat pengingat" (boleh ditambah "kirim ke temanmu yang…"). |

## 11 pola hook

1. **Before-after jujur**: "Dulu aku kira [X] itu [Y]. Ternyata setelah belajar, [Z]:"
   Contoh: "Dulu aku kira ngaji itu harus udah bener sholatnya. Ternyata ngaji-nya yang benerin sholatku:"
2. **Re-learning dari nol**: "Di umur [X], aku lagi belajar ulang [Y] dari awal. Dan baru sadar…"
3. **Hari ini belajar (learning in public)**: "Hari ini belajar tentang [topik]. Ini yang nampol banget:"
4. **Pertanyaan menohok**: "Kenapa [perilaku baik] kok [hasil buruk]?" lalu "Ternyata salahku di [X]". Ketampar halus, bukan dihakimi.
   Contoh: "Makin rajin sholat, kok hati masih keras?"
5. **Pelajaran dari doa**: "Aku pernah berdoa minta [X], dikasih [Y] doang. Baru paham…"
6. **Nunggu sempurna dulu**: "Aku nunda ngaji karena nunggu [X] beres dulu. Ternyata kebalik:"
7. **Bedah istilah**: "Banyak yang ketuker [A] vs [B]. Padahal bedanya…"
   Contoh: fadhilah = janji Allah (pahala, ampunan); hikmah = manfaat yang dirasakan langsung.
8. **Jalan yang beda-beda**: "Orang lain ditarik Allah lewat [X], aku lewat [Y]. Dan itu gak salah:"
9. **Salah niat**: "Aku kira [amal X] itu buat [tujuan duniawi]. Ternyata…"
10. **Catatan ngaji / kajian circle**: "Bukan ustadz, cuma mau share catatan ngaji biar gak lupa: [topik]"
11. **Urutan belajar (listicle)**: "Kalau mau mulai [X] dari nol, urutannya: 1. … 2. … 3. … Jangan loncat-loncat:". Gampang di-save.

Cheat sheet: HOOK (Dulu aku kira / Hari ini belajar / Kenapa… kok… / Di umur X aku baru tahu) + CERITA 2–3 kalimat + PELAJARAN "Ternyata…" + CTA "Kamu pernah ngalamin yang sama?" / "Save buat pengingat".

## Rambu
- **Rotasi pola.** Cek hook 3 thread terakhir (`head -1 projects/*/threads.txt`), lalu pakai pola yang berbeda. Jangan "Dulu aku kira" terus-menerus.
- **Jangan mengarang fakta pribadi.** "Aku" = pemilik akun. Pola 2 (umur), 5 (doa), 8 (jalan hijrah), 10 (kajian/circle), dan "ustadz bilang" (pola 9) butuh fakta nyata dari user. Tanpa itu, pakai pola 1, 3, 4, 6, 7, 9 (tanpa "ustadz bilang"), atau 11, dengan cerita berupa anggapan atau perasaan yang umum. Sebutkan di draf bahwa ceritanya boleh diganti dengan pengalaman user sendiri.
- **Akurasi dalil sama dengan naskah:** nomor QS/HR, tanpa klaim yang dibuang dari naskah (misalnya "mukjizat ilmiah").
- Maks 500 karakter per post. Tanpa hashtag, seperti thread sebelumnya.
- Tunjukkan draf dan tunggu OK user sebelum `--kirim`. Jadwal Threads yang sudah ada jangan diubah.
