---
name: gaya-muslim-leveling
description: "Gaya & workflow Muslim Leveling untuk video motion graphic islami 9:16 (1080x1920) yang dirender dengan Remotion di VPS Ubuntu. Default sejak 28 Nov 2026: standar animasi toon 2D #71 (templates/toon2d): beat visual per frasa ±1–2,5 dtk, satu objek utama yang berubah status sepanjang video, metafora benda, kamera ringan, SFX per event, teks Latin Fredoka. Sejak #80 (1 Des 2026) tiap adegan = dunia ilustrasi berlapis (worlds80–82). Varian lama: Sinematik, Neon, Klasik kubah. Kartu dalil Arab Amiri + terjemahan + nomor rujukan, narasi Gemini TTS (Vertex), SFX sintetis, caption TikTok/IG/Shorts. Pakai saat user minta video/konten islami, dakwah, nasihat, kisah, mukjizat Quran, atau isu berita dengan sudut islami untuk Muslim Leveling, atau menyebut gaya-muslim-leveling."
---

# Gaya Muslim Leveling

Cocok untuk: konten islami pendek (dakwah, nasihat, kisah, mukjizat Quran, isu berita/kebijakan dari sudut islam, pengingat ibadah) untuk penonton muslim Indonesia. Tidak cocok untuk: konten ceria anak, promo diskon, hiburan murni.

Repo: `~/motion-krisna` (lihat `AGENTS.md` untuk VPS & Google Cloud, `templates/remotion/README.md` untuk template). Semua path di bawah relatif ke root repo kecuali disebut lain.

## Aturan yang berlaku sekarang (1 Des 2026, diperbarui 6 Des 2026; menang atas bagian lama di bawah)
| Hal | Aturan |
|---|---|
| Visual | Toon 2D #71 **+ dunia penuh** (bagian "Dunia penuh #80–#82"). Latar gradasi kosong + kartu teks = ditolak user |
| Hook | Narasi **≤±3 dtk (6–7 kata)**, memancing, **tidak membocorkan jawaban**, termasuk lewat teks layar dan objek. Frame 0 teks hook tampil penuh, per kalimat bila 2 kalimat |
| Durasi | ≤±120 dtk termasuk end card 5 dtk. Batas "170 kata" tidak dipakai lagi; patokannya 1,9–2,2 kata/dtk |
| Tempo | Isi **±1,93 kata/dtk** (2,16 terasa cepat, 1,78 lambat), STYLE tenang. Hook dipercepat terpisah: `tighten2.py takeN "<kata akhir hook>:0.22:1.15" "-1:0.40:1.0"` |
| Gerbang naskah | `naskah.txt` dikirim ke user, lalu **berhenti sampai disetujui** sebelum TTS dan render. Berlaku juga untuk script dari user |
| Audio | **Tanpa musik** (`film/audio-nomusic.wav`), −14 LUFS, puncak ≤ −1,5. SFX tiap event |
| Arab | Ayat & hadis: tulisan saja, narator membaca arti. **Doa/dzikir yang diajarkan: dibaca TTS Arab**, arti di layar (alur `templates/doa.py`) |
| Tilawah qari | **Bukan default.** Hanya kalau user memintanya untuk video tertentu. Kalau diminta: dua render, versi qari untuk TikTok/IG/FB dan versi tanpa tilawah untuk YouTube (bagian "Tilawah qari") |
| Kata | "Nabi Muhammad" + ﷺ, hindari "Dia" untuk Allah. Narator mengucapkan "Surah X ayat N" |
| Dalil vonis kafir | **Tidak dipakai di narasi** walau shahih (sejak #93, 5 Des 2026: Tirmidzi 2621 dihapus, "biar tidak gampang menyebut orang kafir"). Kalau ada di script user, tandai di `naskah.txt` dan usulkan dihapus |
| CTA kirim/share | Selalu dengan **kartu QS Al-'Asr 103:3** (`AsrCard`, `templates/toon2d/src/asr.tsx`): sorot "saling menasihati untuk kebenaran" dan "untuk kesabaran" (sejak #92) |
| Script dari user | Kalimat dipakai apa adanya. Yang diubah hanya klaim salah, dan tiap perubahan dijelaskan |
| Font | Fredoka (Latin), Amiri (Arab) |
| End card | CTA follow 5 dtk, tanpa TTS |
| Kirim | Ke user hanya `-hp.mp4` + draf Threads. Ke platform versi penuh |
| Jadwal | Tunggu kata **"jadwalkan"**. Cek slot: `/usr/bin/python3 -I tools/slots.py` (sejak 5 Des 2026: **2 slot/hari, 11:00 dan 20:00 WIB**; 04:00 dihentikan untuk video baru, jadwal 04:00 lama dibiarkan; 18:00 dipakai Shorts longform) |

Alat siap salin ke `projects/<topik>/`: `templates/qa.sh` (contact sheet), `templates/render.sh` (SFX → mix → loudnorm → render → HP). Ke `voice/`: `templates/doa.py`, `tighten2.py` (tempo per bagian), `gaps.py` (sisipkan jeda sunyi), `cut.py` (hapus satu kalimat tanpa TTS ulang).

## Pilih varian dulu
| Varian | Kapan | Titik awal | Objek utama |
| --- | --- | --- | --- |
| **Toon 2D standar #71 (DEFAULT, 28 Nov 2026)** | Semua video ID baru, kecuali user minta lain | `templates/toon2d/` (README di sana; acuan visual `assets/toon71-sheet.jpg`). Lihat bagian "Standar animasi #71" di bawah. | Benda yang jadi inti argumen dan berubah status sepanjang video (#71: timbangan) |
| **Sinematik** (favorit user, 2026-11-04) | Kisah, sirah, mukjizat Al-Qur'an, nubuat; apa pun yang punya latar tempat & waktu | `templates/remotion/` + `templates/sinematik/env.tsx` (contoh lengkap `templates/sinematik/contoh-AbuLahab.tsx`; acuan visual `assets/sinematik-sheet.jpg`) | Motif cerita (mis. gelembung kata kosong, kartu nubuat perkamen + stempel), bukan bintang |
| **Neon** | Ibadah, keutamaan surah, amalan harian; nuansa khidmat-elegan | `templates/remotion/` (contoh Al-Ikhlas, komposisi `AlIkhlas`) | Bintang 8 sudut / mushaf / pintu cahaya, glow + light leak |
| **Klasik kubah** | Isu berita/kebijakan, kritik kezaliman, nasihat tegas | `templates/remotion/` + gaya di bawah (kubah, palet klasik, latar flat ramai). Acuan visual: `assets/contact-sheet*.jpg`, `projects/romawi-akan-menang/preview.html` | Kubah logo: redup → retak → menyala → logo |

**Kamera virtual** (sejak 16 Nov 2026, remake gunung-akar): dunia ilustrasi yang dijelajahi kamera (zoom ke bagian yang dibahas, whip, morph), narasi ringkas ±60–70 dtk. Kalau user minta remake "dengan workflow tadi" atau minta gerak kamera, pakai skill `kamera-virtual`. Kalau tokoh kisah ikut bicara dengan suara TTS lain (dialog), tambahkan skill `dialog-karakter`.

Kalau user tidak menyebut varian, pakai **Toon 2D standar #71** tanpa bertanya. Sinematik, Neon, dan Klasik hanya dipakai bila user memintanya atau saat membuka proyek lama.

## Standar animasi #71 (DEFAULT sejak 28 Nov 2026)
Tentang #71 Timbangan Khamr, user (28 Nov) berkata: "Wow bagus banget animasinya, tetapkan ini jadi standard". Semua video ID baru mengikuti standar ini.
- **Titik awal:** `templates/toon2d/` (cara salin ada di README-nya).
- **Acuan visual:** `assets/toon71-sheet.jpg`.

Bagian Palet, Tipografi Reem Kufi, dan Musik di bawah adalah aturan lama. Standar sekarang: teks Latin Fredoka, Arab Amiri, tanpa musik.

**Angka patokan #71:**

| Ukuran | Nilai |
|---|---|
| Narasi | 125 dtk, 243 kata, 1,94 kata/dtk (tighten 1.0/0.8) |
| Adegan | 17 |
| Event visual (`EV`) | 121, ≈1 per dtk |
| SFX | 618, ≈4,7 per dtk |
| Audio | −14 LUFS, tanpa musik |
| Render | ±0,4 dtk/frame |

1. **Satu objek utama hidup sepanjang video** dan statusnya berubah mengikuti argumen. Di #71 objeknya timbangan:
   - hook: timbangan kosong, lalu koin manfaat dan batu dosa jatuh;
   - saat ayat dibaca: timbangan miring ke dosa;
   - zoom ke piring manfaat ("tidak bilang tidak ada kebaikan");
   - dipindah ke kota malam ("hari ini");
   - jadi ikon di anak tangga 1;
   - payoff: kembali dengan stempel HARAM, sorotan dua sisi, dan chip data.

   Objek yang kembali di payoff membuat cerita terasa utuh.
2. **Beat visual per frasa, tiap ±1–2,5 dtk.** Tiap kata kunci punya event di `EV`, yang diturunkan dari waktu kata `K` di `timing.ts`. Contoh event: benda masuk, koin jatuh, label muncul, stempel, coretan, sorotan, balon. Satu gambar tidak boleh diam lebih dari ±3 dtk.
3. **Konsep abstrak jadi benda:**

   | Konsep | Benda |
   |---|---|
   | tahapan | anak tangga 1-2-3, gembok di anak tangga terakhir |
   | "menghalangi" | tembok bata yang tumbuh di antara orang dan tasbih/sajadah |
   | "tidak disembunyikan" | tirai menutup lalu terbuka |
   | "1 dari 20" | grid 20 bean, satu ditandai |
   | "paling aman = nol" | grafik risiko dengan titik 0 |
   | "1.400 tahun" | linimasa ±625 M → hari ini |
   | "dalam semalam" | bulan sabit |
4. **Angka dan data jadi animasi:** penghitung naik sampai angka akhir *sebelum* diucapkan, grafik digambar, linimasa. Sumber ditulis di chip kecil (mis. "WHO 2024 · data 2019").
5. **Ayat:**
   - adegan pembuka "Dalam surat X ayat N": mushaf bercahaya + pill QS;
   - kartu Arab Amiri di atas, sorotan per kata sinkron dengan terjemahan;
   - warna sorotan mengikuti makna: manfaat hijau, dosa merah;
   - ilustrasi adegan tetap hidup di bawah kartu.
6. **Kamera ringan (2D):**
   - zoom ke detail yang dibahas (lensa ke piring manfaat);
   - whip + garis kecepatan saat pindah zaman;
   - napas zoom 1,00→1,04;
   - layer slide atau crossfade 0,45 dtk.

   Tidak memakai kamera 3D.
7. **Kisah:**
   - bean tanpa wajah dengan balon dialog pendek ("Kami berhenti!");
   - aksi lewat properti (kendi dimiringkan, aliran ungu gelap mengalir di gang);
   - chip sumber hadis di bagian atas.
8. **Teks:** judul Fredoka per kalimat dengan kata kunci berwarna, caption karaoke di bawah, chip kecil menempel di objek. Gambar memimpin, teks kedua.
9. **SFX per event:**

   | Event | Bunyi |
   |---|---|
   | koin | clink bertingkat |
   | batu | thunk + impact |
   | stempel | thunk + impact + klik |
   | anak tangga | thunk ber-pitch |
   | penghitung | klik rapat |
   | kartu | whoosh + powerup + clink |

   Generatornya `templates/toon2d/film/make_timeline.py`.

**Alur kerja beat:**
1. Tulis storyboard per frasa di `naskah.md`.
2. Setelah narasi final, isi `K` (indeks kata `narasi.json`) dan `EV` di `src/timing.ts`.
3. Komponen digerakkan dengan `ramp(t, EV.x, EV.x + 0.4, BACK)`.
4. Ekspor `shots/k.txt` dengan `skills/kamera-virtual/scripts/k.mts`, lalu jalankan `film/make_timeline.py`.
5. QA dari mp4 final: contact sheet tiap 2,5 dtk (`-vf "fps=1/2.5,scale=270:480,tile=6x3"`) untuk cek kepadatan dan adab.

**Adab tema maksiat (#71):**
- tidak ada orang minum atau mabuk;
- khamr = kendi tanah liat berlabel;
- judi = anak panah undian (azlam), bukan dadu atau kartu;
- tumpahan khamr ungu gelap, bukan merah darah.

## Dunia penuh #80–#82 (wajib sejak 1 Des 2026)
Asal aturan: #80 v1 (gradasi + kartu teks) ditolak, "Visualnya kurang dapet… berikan visual yang baik". #82 Sembilan Penghapus Dosa dipuji, "Bagus sekali". Acuan visual: `assets/dunia82-sheet.jpg`. Kode: `templates/toon2d/src/worlds80–82.tsx`, contoh film utuh `templates/toon2d/contoh-dunia82/`.

1. **Satu adegan = satu komponen dunia `W…`**, minimal 5 lapis: langit → jauh (gunung/kota) → tengah → tanah → tokoh → depan. Pakai `World, Sky, Glow, Puffs, Ridge, peaks, Grass, Flowers, Stars, TreeS, Town, Vignette` dari `worlds80`.
2. **Tempat berganti tiap poin.** #82 punya 13 dunia untuk 12 adegan narasi: semak mawar, kamar hujan→fajar, tungku pandai besi, tempat wudhu, jalan ke masjid, saf, pasar, meja makan, sawah, padang tinta, pohon. Satu poin boleh dua dunia (demam → tungku).
3. **Keadaan adegan lewat prop 0–1** yang diikat ke waktu kata: `shed={ramp(t, ws(40), ws(43) + 0.4)}`, `dawn`, `rise`, `part`. Dunianya sendiri tidak tahu waktu narasi.
4. **Objek utama diambil dari perumpamaan dalil**, bukan ikon umum. #82: daun rontok (Bukhari 5647) = dosa kecil, batu hitam = dosa besar. Objek yang sama menempel di badan tokoh, rontok di tiap poin, dan pohonnya menghijau di akhir. #81: batu beban, label "?" sampai disebut.
5. **Listicle: beri penghitung.** Deret kecil di y≈284 (x 110, jarak 62), tiap poin selesai berubah jadi centang emas (`Row`). Penonton menghitung bersama. Hook bertanya jumlah, deret menjawab.
6. **Judul dan tokoh tidak berebut tempat:** nomor + judul y 322–480, pill 610–700, kepala tokoh ≥ y 850, chip dalil y 1290, takarir y 1366 (≤4 kata).
7. **Dosa kecil dan dosa besar dibedakan** di narasi dan gambar. Amalan menghapus dosa kecil (Muslim 233, QS 4:31); yang besar butuh tobat (QS 39:53).
8. **SFX 5–14 per detik** (#80: 637, #81: 817, #82: 1.452), tetapi lembut: ±18 dB di bawah narasi.

### Cek adab & kejelasan (kesalahan nyata #80–#82)
- [ ] Tidak ada benda bertali di atas kepala orang (batu bertangkai pernah terbaca tiang gantungan). Benda berat jatuh menjauhi orang.
- [ ] Tulisan Arab, kilau, gelembung, dan chip tidak menimpa kepala, termasuk saat tokoh sujud (chip dipindah ke y≈530).
- [ ] Barisan saf: imam tidak tertutup kepala makmum (geser kolom), tangan tidak menembus tetangga.
- [ ] Menara/tiang/pohon tidak tepat di belakang judul; kabel lampu harus ada lampunya.
- [ ] Orang tidak tertutup HP di adegan CTA.
- [ ] Malaikat = cahaya + tulisan saja (aamiin bertemu aamiin: dua tulisan آمين mendekat).
- [ ] Salaman: sesama laki-laki, chip "sesama jenis atau mahram".
- [ ] Tidak ada silang dari ranting, pelepah kurma, rehal, kusen jendela, atau dua jalur berpotongan.
- [ ] Transisi: dua dunia tidak menampilkan dua tokoh sekaligus saat crossfade.
- [ ] Poligami/keluarga (#79): tanpa sentuhan, tanpa ejekan, istri berkerudung, label "istri 1–4" netral.

### Doa di TTS (alur `templates/doa.py`)
1. Tulis doa transliterasi di `script.txt`. Di `STYLE` beri pemenggalan suku kata per kata dan "pelan, khidmat, tanpa dilagukan".
2. `gen.py` 2 take. Transkrip id-ID **tidak menampilkan** doanya: ada celah. Itu normal.
3. `/usr/bin/python3 -I voice/doa.py take2 bacalah "<token Latin sejajar kata Arab>"` sebelum `tighten.py`. Skrip mentranskrip celah dengan `ar-XA` dan menyisipkan waktu per kata. Jumlah kata dan urutan harus sama dengan teks hadis; bila beda, buat take baru.
4. Layar: kartu Arab `Ayat`, kata menyala sesuai waktunya, lalu arti per frasa (dunia ikut berganti: rezeki = hujan dan sawah).
5. Katakan apa adanya ke user: kelengkapan kata sudah dicek lewat transkrip, makhraj dan panjang-pendek belum. Minta user mendengar, sebut menit-detiknya.

### Tilawah qari (hanya atas permintaan user, sejak 6 Des 2026)
User: "khusus youtube … tanpa tilawah … bisa pakai Qari ketika aku minta, bukan default".
- **Hak cipta:** rekaman tilawah tetap milik qarinya. Syarat alquran.cloud: boleh untuk keperluan pribadi/pendidikan, sedangkan untuk produk komersial "the reciters may ask you to remove them". YouTube punya Content ID otomatis, jadi versi YouTube **selalu tanpa tilawah**. Platform lain (Meta Rights Manager) juga berisiko; user menerimanya untuk video yang dia minta.
- **Dua render dari satu proyek:**
  - versi qari → `repliz.py video --kecuali youtube`;
  - versi tanpa tilawah (kartu Arab + arti oleh narator) → YouTube saja.
- **Ambil audio per ayat:** `https://api.alquran.cloud/v1/ayah/<surah>:<ayat>/ar.alafasy` → field `audio` (CDN islamic.network, 128 kbps). Cadangan: everyayah.com `Alafasy_128kbps/SSSAAA.mp3`. Rekaman tidak diubah selain dipotong di titik waqaf qari.
- **Waktu per kata untuk sorotan:** `vertex.transcribe(wav, token, language="ar-XA")`. Qari kadang mengulang frasa (waqaf-ibtida'; 2:177 = 60 kata transkrip untuk 51 kata teks), jadi sorotan mundur ke frasa yang diulang.
- **Pola yang dipakai (#94 QS 2:177):** qari per frasa lalu arti oleh narator, bergantian. Di versi YouTube, potongan qari dibuang dan kartu Arab disorot selama narasi arti.
- **TTS Arab untuk ayat tidak dipakai.** Chirp 3 HD (Cloud Text-to-Speech, `ar-XA-Chirp3-HD-Sadachbia`, diaktifkan 6 Des) boleh untuk doa/dzikir. Buat per frasa dan cek transkrip balik: pada teks panjang Chirp kadang membaca satu frasa dua kali (2 dari 4 take 2:177). `speakingRate` hampir tidak berpengaruh; perlambat dengan jeda antarfrasa.

### Verifikasi dalil untuk script "N hal yang…"
- Cek **tiap** hadis ke teks Arabnya; daftar Inggris sering menghapus syarat. #82: langkah ke masjid bersyarat wudhu di rumah + shalat fardhu (Muslim 666); aamiin bersyarat bertepatan dengan malaikat (Bukhari 780).
- Derajat diperselisihkan → chip menyebut siapa yang menshahihkan (Abu Dawud 5212, Al-Albani).
- Simpan arah makna dalil: jangan "semua dosa" bila hadisnya dosa kecil.

## Palet (varian lama)
| Peran | Klasik | Neon | Dipakai untuk |
| --- | --- | --- | --- |
| Latar | #06110E | #030B09 | background |
| Kartu | #0B1F19 | #0B1F19 | kartu dalil, tag, chip, pill gelap |
| Primary | #34D399 | #2EF2A4 | objek utama, progress bar, kata kunci positif, CTA |
| Teks | #FFF9EF | #FFF9EF | judul & isi |
| Tertiary | #00E1EF | #00E1EF | aksen, rujukan hadis, chip |
| Emas | – | #E9C46A | kata kunci utama, angka, cahaya |
| Peringatan | #FF5A5F | #FF5A5F | HANYA beban/kezaliman ("zalim/pajak/dipotong"), retak, stempel (hemat) |
| Muted | #8FB5A8 | #8FB5A8 | label sumber |

**Sinematik** (konstanta `C` di `env.tsx`): latar #07060F · kartu rgba(16,11,26,.74) · emas #E9C46A / #FFE7A3 (Arab, kata kunci, cahaya) · teks #FFF9EF · muted #CDBB9E · bara #FF7A3D · merah #E5483A (bentakan, NASAB ✕) · hijau #3FE0A0 (hanya tanda ✓ / IMAN) · perkamen #EBD7AE + tinta #3A2414 · stempel #A3201A. Langit: `NIGHT` (indigo), `DAWN` (ungu→jingga), `MORNING` (biru→peach), `STORM` (hitam→merah bara), dicampur dengan `lerpSky`. Progress bar gradasi bara→emas.

Turunan untuk ilustrasi (klasik): hijau gelap #0E241D/#123A2E/#163B31/#174A3A/#1F5A48, api #FF5A5F→#FFB38A.

## Tipografi (`@remotion/google-fonts`, sudah di template)
- Judul: Reem Kufi 700, 96 px, KAPITAL, line-height 1.08, letter-spacing −1px, tengah, y≈450.
- Isi/label: Readex Pro 500/700: label 44 px, sumber 28 px (muted), terjemahan 40 px, caption karaoke 50 px.
- Arab: Amiri 700, 64–70 px, line-height 1.75, `direction: rtl`.
- Angka besar: Reem Kufi 150 px, count-up; merah bila soal beban rakyat, emas di varian neon.
- Teks di atas latar ramai: pill gelap semi-transparan; judul diberi shadow `0 6px 0 <latar>` (neon: + glow).

## Sistem layar (1080x1920, safe zone TikTok/Reels)
- Teks penting di y 250–1440; kolom kanan x≥940 kosong (tombol); 480 px bawah kosong (caption platform).
- Progress bar 6 px primary di y=236, x 80–1000 (neon: titik per bab, `CHAPTERS`).
- Watermark: logo 52 px + "Muslim Leveling" Reem Kufi 30 px di (80, 262), muncul dtk 2, hilang di end card. Hook 0–2 dtk TANPA logo.
- **Teks hook sejak frame 0 (wajib; panjang hook mengikuti tabel "Aturan yang berlaku sekarang"):** hook narasi dipadatkan jadi SATU kalimat layar (≤8 kata, mis. "Dituduh *karangan Nabi*, tapi *1 ayat ini* meruntuhkannya"), tampil PENUH di frame 0 tanpa animasi masuk (terbaca tanpa suara & jadi thumbnail), Reem Kufi ±82 px di y≈420, kata kunci merah/emas; bertahan sepanjang adegan 1 lalu pudar. Tulis kalimatnya di `naskah.md` ("Teks layar sejak frame 0"). Contoh komponen: `HookLine` di `projects/teguran-abasa/film-remotion/src/Video.tsx`.
- Judul y=450 · label sumber y=600 · objek utama pusat (540,1080) · kerumunan/chip y 1250–1440 · caption karaoke berakhir y≤1400.
- Kartu dalil 920 px lebar di (540,1030): Arab → terjemahan → "HR. Muslim no. …" / "QS. Ar-Rum: 2–4" (tertiary) → logo kecil + "Muslim Leveling".
- **End card WAJIB: CTA follow (sejak 29 Nov 2026, user: "iya ganti mulai video berikutnya"; pertama dipakai #77)**, `END_CARD = 5.0` dtk di `cues.py`. Teks saja, **tanpa TTS**. Urutan, tengah, x 140–900, pop-in pada end+0 / +0.35 / +0.9 / +1.5 / +2.0 (2 pop + 1 klik SFX, sama dengan end card lama):
  1. logo ±240 px (y≈560) dengan sinar;
  2. "Muslim Leveling" 62 px (y≈740);
  3. **"Follow akun ini"** 92 px putih (y≈900);
  4. "untuk belajar Islam setiap hari, / biar kamu **makin pintar** / dan makin dekat sama Allah." 48 px, 3 baris, "makin pintar" emas (y≈1080);
  5. pill emas "Follow" + ikon lonceng bergoyang (y≈1300). JANGAN pakai tanda + di tombol.
  Untuk 4 platform video (TikTok/IG/YT/FB); Threads hanya teks. Ajakan "kirim ke teman" tetap di adegan sebelum end card (tidak digabung). Kode siap pakai: `assets/EndCardFollow.tsx` (= `EndCard` di `templates/toon2d/src/hud.tsx`). End card lama (ajakan aplikasi, #64–#77) ada di `assets/EndCardApp.tsx` / `EndCardApp` di template; pakai hanya bila user minta. Baris aplikasi di caption tetap boleh. Kanal EN (`muslim-leveling-en`) tetap "Follow for more" sampai user bilang lain.

## Latar & tekstur
3 lapis parallax: lingkaran radial lembut, pola geometris islami (2 persegi bertumpuk 45° + lingkaran, stroke 2 px primary opacity .09, tile 140 px) bergeser pelan, 26 partikel seeded naik pelan. Neon: + light leak WebGL (`Leaks`, potong di batas adegan).

### Environment flat RAMAI (wajib untuk varian klasik, permintaan user 2026-11-01)
Latar polos terasa sepi. Buat lingkungan ilustrasi flat sesuai topik, berlapis, parallax beda kecepatan:
- Lapisan: langit gradasi (gelap → tosca saat harapan) · matahari/bulan · gunung jauh #0E241D · hutan jauh (20 pohon segitiga #123A2E) · objek utama · hutan/kota dekat #174A3A · tanah #0A1C17 · bangunan (rumah, sekolah + bendera, klinik +, masjid, gedung) · kerumunan · efek (asap, bara, hujan, burung) paling depan.
- Lingkungan ikut cerita: api membesar di klimaks lalu padam, asap tersibak saat dalil, langit cerah + burung di CTA.
- Deterministik: pakai `random("seed-i")` dari `remotion`, jangan `Math.random()`. Bentuk berulang (pohon, rumah, awan, api, burung, orang) jadi komponen kecil yang di-`map`.

### Lingkungan sinematik (varian Sinematik, `templates/sinematik/env.tsx`)
Setiap adegan menggambar dunianya sendiri sebagai layer penuh (crossfade 0,4 dtk antar-adegan), urutan lapisan dari belakang:
`Sky` → `Stars` (± `milky` bima sakti) → `Orb` (matahari/bulan, `moon`) → `Clouds` → `Mountain` jauh → `Mountain` tengah (`rim` = cahaya tepi) → bukit/tokoh tempat → `Houses` belakang (kecil, `lit` = jendela menyala malam) → `Kaaba` → `Houses` depan → `Palm` → `Dune` → `Person` (siluet tanpa wajah, `aura` bara untuk tokoh antagonis) → `Dust`/`Embers` → UI → `Vignette`.
- `Valley` = lembah Makkah siap pakai (langit, gunung, bukit Shafa + `shafaLight` cahaya Nabi ﷺ, rumah, Ka'bah, kurma); `night` 0–1 mencampur warna siang/malam. `Mihrab` = interior masjid (lengkung, lampu, ubin, sajadah) untuk bagian amal/shalat.
- **Waktu & cuaca ikut cerita:** malam misterius (hook) → pagi (kisah) → badai merah + `Rays` wahyu (ayat) → malam berlampu (godaan/tantangan) → time-lapse siang-malam cepat (tahun berlalu) → langit berbintang + bima sakti (renungan "Hanya Allah") → fajar → interior mihrab (amal) → pagi cerah (CTA).
- **Parallax:** geser lapisan dengan `x`/`pan` beda kecepatan (jauh 0,2× … depan 1,1×); kamera adegan zoom 1,00 → 1,05 + rotasi ±0,6°.
- **Momen kunci:** `shake(t, at)` saat bentakan/stempel; `Embers` untuk tokoh "Lahab"/api; retak cahaya (polyline `strokeDashoffset`) saat ayat dibaca; stempel slam (scale 2,4 → 1, easing IN) tepat di kata bukti.
- **Motif cerita** menggantikan objek utama bintang: muncul di hook, tengah, klimaks, CTA (Abu Lahab: gelembung kata kosong + kursor berkedip → pecah jadi serpihan; kartu nubuat perkamen "menunggu bukti…" → stempel **TERBUKTI**).
- Teks di atas lingkungan ramai: kartu/pill gelap `C.card`, judul `textGlow`, caption karaoke berlatar rgba(10,7,18,.66).

## Objek utama
- **Kubah logo (klasik):** path kubah bawang (lebar 560, tinggi 850), stroke 56 px gradasi #A7F3D0 → #34D399 → #00E1EF + garis dalam 10 px. Tanpa bulan sabit (bulan hanya di logo). Status: redup (opacity .25) → retak (path merah 9 px digambar, shake) → pulih (retak ditarik balik) → menyala penuh (+halo 130 px opacity .12) → logo di end card. Napas ±2% sepanjang video.
- **Neon:** `Star` / `Book` / `Arch` di template; garis digambar (`draw`), lalu glow (`neon()`), lalu terisi. Tetap satu objek utama yang berubah status per bab.

## Ilustrasi
Vektor flat + gradasi (klasik) atau garis neon (neon): HP, grafik batang, ikon bank/e-wallet/keranjang dalam lingkaran kartu, kerumunan (kepala+badan, 12x4, deterministik), timbangan keadilan, mushaf, slip "PUNGUTAN" dicoret.
Larangan: foto, emoji sebagai ilustrasi, logo instansi digambar ulang, wajah tokoh. Figur orang = siluet tanpa wajah. **Nabi ﷺ hanya berupa cahaya** (pintu/sinar), tanpa tubuh, siluet, atau wajah; begitu juga para sahabat dan malaikat tidak digambar berwajah.

## Gerak khas (Remotion: semua dari `t = frame/fps`, pakai helper `ramp`/`win`/`BACK`/`OUT`/`IN` di template)
- Judul per kata mask reveal naik, `BACK` (≈back.out 1.8–2), 0,45 dtk, stagger 0,08.
- Elemen masuk `BACK` 0,5 dtk; keluar `IN` 0,3 dtk.
- Stempel ("BELUM RESMI"): slam dari scale 2,4 dengan easing in kuat + shake 0,33 dtk.
- Teks Arab muncul per kata mengikuti bacaan narasi (`Arabic` dengan `step` ≈0,42 dtk, atau waktu kata dari `cues.json`).
- Klimaks = dalil/doa terkuat: kalimat kunci jadi merah/emas + kartu pulse + shake 1,3.
- Kamera zoom 1,00 → 1,05 + rotasi ±0,8° per adegan.
- Tempo 3,5–9 dtk per adegan; adegan dalil lebih lambat.
- Semua waktu kata kunci diambil dari `cues.json` (konstanta `K`), jangan ditebak.

## Suara
- Narasi: Gemini TTS `gemini-3.8-flash-tts` (Vertex, `global`). Klasik: voice **Sadachbia** (pria), style "suara dalam & tegas seperti pengkhotbah muda; melambat & khidmat saat hadis". Neon: Sadachbia atau **Sulafat** (perempuan, lembut). Buat 2 take, pilih yang durasinya pas (≤ target − end card) dan transkripnya cocok.
- **Musik latar A (varian lama; sejak 15 Nov video baru TANPA musik, pakai `film/audio-nomusic.wav`):** pad akor + ketukan ringan (kick/hi-hat 96 bpm) yang disintesis sendiri oleh `tools/mix.py`, jadi 100% bebas copyright. Jangan pakai lagu/sampel dari luar. Hasilnya di `film/audio.wav` (yang dipakai); `film/audio-nomusic.wav` hanya cadangan kalau user minta tanpa musik.
- SFX halus sintetis lewat `tools/mix.py`: `clink` (notif/chip), `pop`, `impact` (angka/stempel/klimaks), `whoosh` (transisi), `glasscrack` (kubah retak), `room` (dasar adegan dalil), `riser`→`impact` (klimaks & CTA), `scrape` (coretan), `hiss`, `powerup` (objek menyala). Target −14 LUFS.

## Workflow di VPS (Remotion, terbukti 2026-11-03: Al-Fatihah 62,8 dtk)
Jalankan dari `~/motion-krisna`. Python selalu `/usr/bin/python3 -I` (lihat Pelajaran teknis). Render & langkah lama di dalam `tmux`.

1. **Sudut dulu, bukan naskah.** Dari topik user, riset lalu tawarkan 4–5 sudut (judul kerja · inti · hook · dalil utama) + rekomendasi dan alasannya (manfaat amal untuk penonton, potensi simpan/bagikan). **Tunggu user memilih.** Isu berita: ikuti sikap user (mis. berpihak ke rakyat) tapi kritik KEBIJAKAN, bukan pribadi; tanpa ajakan rusuh.
2. **Fakta.** Angka harus bersumber (aturan/PMK, tanggal, lembaga). Pernyataan pejabat ≠ aturan resmi → sebut "belum resmi". Kutipan tokoh dicek tahun aslinya.
3. **Dalil & naskah.** Hanya ayat & hadis shahih/hasan dengan nomor; cek derajat di web (Dorar, Sunnah.com; mis. Abu Dawud 2937 "shahibul maks" = dha'if Albani → dibuang). Hadis yang diperselisihkan sanadnya → tulis siapa yang menshahihkan ("shahih menurut Al-Albani"). Teks Arab → [CEK], minta user cocokkan dengan mushaf/kitab. Panjang `script.txt` mengikuti durasi ≤±120 dtk (±190–250 kata). Aturan lama: maksimal 170 kata. Patokan durasi: 125 kata ≈ 75 dtk take mentah ≈ 59 dtk setelah `tighten.py` (1.15), jadi 170 kata ≈ 80 dtk setelah tighten (+ end card 3 dtk). Seri edukasi panjang (mis. "Bukan Karangan Manusia") boleh lebih dari 170 kata bila isinya butuh: patokan terbaru 246 kata ≈ 98,6 dtk setelah `tighten.py 1.10 0.7` dengan gaya bicara cepat (Musa 136, 2026-11-10); ≤90 dtk tetap target umum. Hook ditawarkan dulu (5 pilihan), lalu tiap hook disertai **teks layar 1 kalimat**; hook menyebut "Nabi Muhammad ﷺ"/"Rasulullah ﷺ" (bukan "Ia"), kata kunci KAPITAL, dan memancing penasaran sampai akhir. Wajib ada **value**: ajakan amal konkret (mis. 3 langkah praktis) di akhir. Tulis `projects/<topik>/naskah.md` (tabel adegan, dalil, catatan akurasi, sumber) + `voice/script.txt`, **minta user setujui sebelum TTS**.
4. **Siapkan proyek.** Varian default (toon 2D standar #71) disalin dengan perintah di `templates/toon2d/README.md`. Perintah di bawah ini untuk varian lama.
   ```bash
   T=<topik>; mkdir -p projects/$T/voice projects/$T/film
   cp -r templates/remotion projects/$T/film-remotion
   cp templates/cues.py templates/gen.py templates/tighten.py projects/$T/voice/
   cp templates/sinematik/env.tsx projects/$T/film-remotion/src/   # varian Sinematik
   (cd projects/$T/film-remotion && npm i && npx remotion browser ensure) &
   ```
   Ganti id komposisi `AlIkhlas` di `src/Root.tsx` (import, `id`, `component`) dengan nama topik PascalCase (mis. `AlFatihah`); pakai id itu di semua perintah di bawah.
5. **Narasi.** `voice/script.txt` = versi TTS: angka ditulis huruf, ejaan bunyi ("onlen", "i-wolet"), jeda "…". **Ayat TIDAK dibacakan dalam bahasa Arab** (sejak 2026-11-09, lihat "Format ayat tanpa TTS Arab"): tulis "Dalam surat Ali 'Imran ayat seratus empat puluh empat, Allah berfirman: <terjemahan Kemenag>". Proyek lama memakai transliterasi + `splice.py`; jangan dipakai lagi. Di `voice/gen.py` atur `VOICE`, `STYLE` (arah emosi per bagian), `VOCAB` (pendek). Lalu dari `projects/<topik>/`:
   ```bash
   gcloud auth print-access-token >/dev/null && echo TOKEN_OK
   /usr/bin/python3 -I voice/gen.py          # take1 + take2; ulangi satu take: /usr/bin/python3 -I voice/gen.py 2
   ```
   Error SSL `bad record mac` = jaringan, ulangi saja.
6. **Pilih take & atur durasi.** Pilih take yang lebih ringkas dan transkripnya cocok. TTS cenderung lebih panjang dari perkiraan (Al-Fatihah: 75 dtk untuk naskah 60 dtk). Kalau > target:
   ```bash
   /usr/bin/python3 -I voice/tighten.py take1 1.15     # pangkas jeda >0,32 dtk + atempo -> narasi.wav/.json final
   ```
   **Default sejak akhir Nov 2026: `tighten.py takeN 1.00–1.05 0.7–0.8`** (target 1,9–2,2 kata/dtk; 1.10 terasa cepat). Aturan 2026-11-09: 1.10 0.7. Kalau dua take masih terlalu panjang, buat take tambahan dengan gaya lebih cepat: salin `gen.py` → `gen_brisk.py`, tambahkan di akhir `STYLE` kalimat "Tempo CEPAT dan rapat seperti narator video pendek yang energik… Baca SEMUA kalimat tanpa ada yang terlewat." lalu `/usr/bin/python3 -I voice/gen_brisk.py 3 4` (Musa 136: take2 104,5 dtk → take3 98,6 dtk).
   **Verifikasi transkrip** take terpilih (id-ID saja) terhadap naskah, terutama angka, nama, dan nomor ayat:
   ```bash
   /usr/bin/python3 -I -c "import sys,subprocess;sys.path.insert(0,'/root/motion-krisna/tools');import vertex;t=subprocess.check_output(['gcloud','auth','print-access-token'],text=True).strip();print(vertex.transcribe('voice/narasi.wav',t,language='id-ID'))" > voice/verify_id.txt
   ```
   Kata yang hilang/salah baca (mis. take1 Musa: "Dari dalamnya") = buang take itu.
   lalu `SPEED = 1.0` di `cues.py`. Jangan atempo > 1.2 (terdengar terburu-buru). Kalau cukup dipercepat: `ffmpeg -i voice/take2.wav -af atempo=1.12 voice/narasi.wav && cp voice/take2.json voice/narasi.json` (SPEED = atempo).
7. **Cues.** Di `voice/cues.py`: `OPENERS` (kata pembuka tiap adegan), `FIX` (ejaan transkrip → naskah, mis. "salat"→"shalat", "hambaku"→"hamba-Ku"). (Proyek lama dengan TTS Arab:) bacaan Arab **tidak ikut ditranskrip** (muncul sebagai celah 2–4 dtk): ambil awal/akhirnya dengan `ffmpeg -i voice/narasi.wav -af silencedetect=n=-38dB:d=0.18 -f null - 2>&1 | grep silence_`, isi `BOUNDS` manual bila adegan dibuka ayat, dan taruh rentang ayat di `EXTRA` (mis. `{"ayat": [{"s":..,"e":..,"ar":..,"lat":..,"no":..}]}`). Format baru tanpa TTS Arab tidak punya celah: waktu sweep Arab = waktu kata terjemahan di `cues.json`. Lalu `/usr/bin/python3 -I voice/cues.py` → `film-remotion/public/cues.json`.
8. **Adegan.** Edit `film-remotion/src/Video.tsx`: `C` (palet varian), `K` (waktu kata kunci dari `cues.json`), `CHAPTERS`, `CUTS` untuk `Leaks`, `END = S[n].start`, komponen adegan. Bagian berulang dengan layout sama (mis. dialog ayat ↔ jawaban) → **satu lapisan kontinu** di luar daftar adegan (objek utama tidak berkedip antar-adegan; isi kartu berganti per rentang waktu). Teks Arab muncul per kata dibagi rata di rentang bacaannya. Cek tipe: `npx tsc --noEmit`.
9. **QA frame (contact sheet).** Bundle sekali, lalu still cepat; lihat sheet, perbaiki, ulangi sampai bersih (Al-Fatihah: 3 putaran).
   ```bash
   cd film-remotion && npx remotion bundle --out-dir=build && mkdir -p ../shots
   F="45 300 600 900 1200 1500"   # tengah tiap adegan + klimaks + end card (frame = dtk × 30)
   for f in $F; do npx remotion still build <Id> ../shots/f$f.jpg --frame=$f --gl=swangle --scale=0.5; done
   ffmpeg -y -loglevel error $(for f in $F; do echo -i ../shots/f$f.jpg; done) -filter_complex hstack=6 ../shots/sheet.jpg
   ```
   Cek: tabrakan judul/objek, teks keluar kartu, kata terpotong di tanda hubung, glyph kotak (ﷺ, emoji), safe zone. Bandingkan dengan `assets/contact-sheet*.jpg`.
10. **Audio.** `film/timeline.json` (contoh `templates/timeline.example.json`; waktu SFX dari `K`/`cues.json`) → mix → normalisasi:
    ```bash
    /usr/bin/python3 -I ../../tools/mix.py --project .
    ffmpeg -y -i film/audio.wav -af loudnorm=I=-14:TP=-1.0:LRA=11 -ar 48000 film-remotion/public/narasi.wav
    ```
    Musik merendah (ketukan berhenti) saat ayat tampil: `"bed": {"drops": [[27.4, 38.0], [67.6, 76.2]]}` (beberapa rentang; `dropFrom`/`dropTo` lama tetap jalan) + `riser`/`whoosh` tiap kali tulisan Arab masuk. Loudnorm **dua-pass** (ukur dulu dengan `print_format=json`, lalu `measured_*` + `linear=true`) supaya tepat −14,0 LUFS.
    Pola SFX yang terbukti: `clink` dengan pitch naik bertahap di tiap "jawaban/poin", `riser`→`impact`+`powerup` di klimaks, `pop` per kartu, `whoosh` di tiap cut, `room` tipis di bagian dalil.
11. **Render (tmux).**
    ```bash
    cd projects/<topik>/film-remotion
    tmux new -d -s render "npx remotion render build <Id> ../<topik>_9x16_v1.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac > ../render.log 2>&1; tmux wait -S render-done"
    tmux wait render-done; tail -3 ../render.log     # atau: tmux attach -t render
    ```
    Bundle ulang dulu bila `Video.tsx`/`public/` berubah setelah QA.
12. **Versi HP (<30 MB).** `ffmpeg -i <topik>_9x16_v1.mp4 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart <topik>_9x16_v1-hp.mp4` (Al-Fatihah: 30 MB → 14 MB). Ambil 4–5 frame dari MP4 final sebagai cek terakhir.
13. **Caption & kirim.** `caption.md` 3 platform (contoh `templates/caption.example.md`), kirim MP4 versi HP + caption (SendUserFile, atau user ambil lewat Claude desktop app / `scp ml-vps:~/motion-krisna/projects/<topik>/*.mp4 .`). Sebelum kirim, ekstrak frame 0 dari versi HP (`ffmpeg -v error -y -i <hp.mp4> -frames:v 1 -vf scale=540:-1 f0.jpg`) dan lihat contact sheet; laporkan jujur apa yang belum dicek (mis. gerakan/transisi hanya dari still). Ingatkan user menonton & mendengar sekali dan mencocokkan teks Arab [CEK].
14. **Jadwalkan (setelah user setuju).** Slot: 04.00 dan 11.00 WIB, 20.00 bila user minta (18.00 terisi Shorts longform). Cek dulu slot kosong dengan `/usr/bin/python3 -I tools/slots.py 10`, lalu dry-run, lalu:
    ```bash
    /usr/bin/python3 -I tools/repliz.py video   projects/<topik> --jam 2026-11-12T20:00:00+07:00 --kirim   # TikTok, IG, YouTube, FB
    /usr/bin/python3 -I tools/repliz.py threads projects/<topik> --jam 2026-11-12T20:00:00+07:00 --kirim   # Threads teks
    ```
    **Sejak 23 Nov 2026 yang diunggah ke platform = versi PENUH** (`<topik>_9x16_vN.mp4`, crf 18, N tertinggi), bukan `-hp` (permintaan user). Versi HP tetap dibuat untuk dikirim ke user lewat chat. Ganti video jadwal yang belum tayang cukup `PUT /schedule/<id>` (body sama, `medias[0].url` baru), tanpa hapus. Storage Repliz terbatas (HTTP 402 "upgrade to get more storage"): hapus file lama yang sudah tidak dipakai (`GET /storage/file?page=&limit=`) setelah izin user.
    Simpan scheduleId di catatan. Ganti versi = `repliz.py hapus <id>` untuk keempat jadwal lama, lalu kirim ulang. `repliz.py jadwal` hanya halaman 1 (100 item); pakai `tools/slots.py`. Log ID ke `projects/<topik>/jadwal.log`, cek ulang status `pending` di Repliz.

Yang di-commit hanya perubahan workflow (tools, templates, skill, panduan). Folder proyek, MP4, `node_modules/`, `voice/take*`, `shots/`, `build/`, `public/narasi.wav` tidak di-commit.

Jalur lama (`preview.html` + GSAP + `tools/record.mjs`, Chrome headless) masih bisa untuk membuka proyek lama di `projects/`: `node tools/record.mjs --project projects/<topik> --page preview.html` lalu mux dengan audio. Proyek baru pakai Remotion.

## Format ayat tanpa TTS Arab (default sejak 2026-11-09)
Bacaan Arab TTS sering kurang fasih dan butuh splice + verifikasi ar-SA. Sekarang:
- **Narator:** "Dalam surat <Nama> ayat <n>, Allah berfirman: <terjemahan Kemenag>" (angka ditulis huruf di `script.txt`). Hadis: "Rasulullah ﷺ bersabda: …".
- **Layar:** teks Arab tetap tampil (Amiri, emas) dengan **sweep kanan→kiri yang seirama terjemahan** (bagian Arab dipetakan ke rentang kata terjemahan di `cues.json`), pill "QS. <Surat>: <ayat>", chip kata kunci (kata Arab + arti), musik `drops` + `riser` saat Arab muncul.
- Terjemahan diambil dari `https://quranenc.com/api/v1/translation/aya/indonesian_affairs/<surat>/<ayat>` (Kemenag); boleh diringkas di narasi, tulis apa adanya di `naskah.md`.

## Seri "Bukan Karangan Manusia" (Mukjizat Al-Qur'an, 2026-11)
- Inti tiap episode: satu keistimewaan Al-Qur'an yang sulit dikarang oleh Nabi ﷺ yang ummi. Selalu ditutup refrein tetap **"Ia tak bisa membaca dan menulis… lalu siapa yang mengajarinya?"** (QS. Al-'Ankabut 48) + jawaban **QS. An-Najm 3–4**. Label layar "SERI: BUKAN KARANGAN MANUSIA · <n>".
- **Jujur lebih dulu:** sebut terang bila orang zaman itu sudah tahu sebagian (mis. orang Arab tahu awan membawa air), pakai pill "keselarasan, bukan bukti" / "tafsir klasik selaras · sains menambah rinciannya". Tanpa klaim sains berisiko, hadis lemah, atau isra'iliyyat.
- **Hitungan kata Al-Qur'an** dihitung sendiri dari teks Tanzil simple-clean (format `surat|ayat|teks`, 6.236 ayat) dengan regex, lalu tulis daftar ayatnya di `naskah.md`. Contoh hasil: Musa 136 kali (131 ayat, 34 surat), Muhammad 4 (3:144, 33:40, 47:2, 48:29) + Ahmad 1 (61:6), «يا محمد» 0, «يا أيها النبي» 13. Bedakan "kemunculan di teks" dan "firman yang ditujukan kepada", dan beri catatan layar kecil bila angka bisa menyesatkan.
- Bahasa awam: tanpa istilah teknis/tata bahasa Arab ("ambing" → "kantong susu").

## Visual dari data asli (pola Musa 136)
Untuk topik angka/hitungan, jadikan datanya visual utama: ekspor data ke `film-remotion/public/<data>.json` lalu gambar dalam **satu `<svg>`** (ribuan titik sebagai `<circle>`, bukan ribuan `<div>`). Musa 136: 6.236 ayat = titik bintang, 114 gugus surat berurutan; ayat Musa menyala emas beruntun mengikuti narasi, 4 ayat Muhammad putih-hijau berdenyut. Lalu: balapan batang berpenghitung (penghitung harus sampai angka akhir **sebelum** narator menyebutnya), kartu ayat dari bintang, label panggilan "يَا مُوسَىٰ … يَا مُحَمَّد = 0 KALI", hujan kata قُلْ. Font judul merender "×" jelek: tulis "KALI".

## Pelajaran teknis (Remotion di VPS)
- **Python:** `python3` di PATH bisa menunjuk ke venv lain tanpa numpy → `ModuleNotFoundError: numpy`. Selalu `/usr/bin/python3 -I` (numpy dari `python3-numpy`).
- **Font:** Readex Pro tidak punya glyph ﷺ → tampil kotak. Bungkus ﷺ dengan `<span style={{ fontFamily: AMIRI }}>`. VPS tidak punya font emoji → jangan pakai emoji di video (ganti ikon SVG kecil); emoji di caption.md aman.
- **Kata bertanda hubung** ("hamba-Ku", "sungguh-sungguh") bisa patah di tengah. Beri `whiteSpace: "nowrap"` per kata, **tapi spasi antarkata harus di luar span** (kalau di dalam, baris tak bisa patah dan teks keluar kartu).
- **Teks Arab selalu emas** (`C.gold`), kata yang sedang dibaca `#FFE7A3` + glow; transliterasi kecil (muted) di bawahnya.
- **Karaoke caption vs kartu:** sembunyikan `Captions` saat kartu di layar sudah menampilkan kalimat yang sama (hindari dobel teks & tabrakan di y 1300–1400).
- **Judul 3 baris** menabrak objek di y≈800: pakai `size={80}` atau pindahkan objek ke bawah.
- **Loudness:** `mix.py` keluar ≈ −15 LUFS; loudnorm satu-pass memberi ≈ −14,7 LUFS; dua-pass tepat −14,0 (dipakai sejak seri Bukan Karangan Manusia).
- **`env.mix` hanya untuk hex:** memanggilnya dengan string `rgb(...)`/`rgba(...)` menghasilkan warna rusak; pakai fungsi mix hex lokal.
- **Batas pemakaian API (429) di tengah fork:** pekerjaan fork tersimpan; setelah reset, lanjutkan fork yang sama dengan SendMessage (jangan buat fork baru).
- **Klimaks jangan jatuh di batas adegan:** kalau kata kunci klimaks (mis. "Badar") ada < 1 dtk sebelum akhir adegan, stempel/ledakan tertelan crossfade. Geser batas adegan dengan `BOUNDS` manual di `cues.py` (Abu Lahab: adegan 5 diperpanjang ke 44,1 dtk) dan tampilkan teks adegan berikut mulai `S[n].start`, bukan dari kata pertamanya.
- **Time-lapse siang-malam:** maksimal ±6 siklus dan amplitudo terang 0,8, supaya tidak berkedip seperti strobo.
- **Stempel di kartu:** taruh menggantung di pojok kanan atas (`right: -70, top: -52`) supaya tidak menutup teks; matahari/bulan jangan di belakang judul (taruh dekat horizon).
- **Bundle sekali** lalu `still build`/`render build`: jauh lebih cepat daripada `still` dari `src` yang bundle ulang tiap frame.

## Pelajaran #66–#68 (Langkah Setan, Maryam & Pohon Kurma, Jangan Bersedih; 26–27 Nov 2026)
- **Storyboard per kalimat (user 27 Nov):** "make sure buat visualisasi dari kata kata itu, karena manusia lebih gampang menerima kalau ada gambarnya". Di `naskah.md` tulis tabel *kalimat → ilustrasi*. Gambar berganti sinkron dengan waktu kata kunci (`narasi.json`), dan tidak boleh ada adegan yang isinya hanya teks di latar kosong.
- **Naskah untuk user di HP:** selain `naskah.md`, buat `naskah.txt` polos (narasi bernomor, opsi, perubahan, adab) dan kirim lewat SendUserFile. Tabel markdown sulit dibaca di mobile.
- **Tokoh mulia yang tidak digambar ditandai lewat benda:**

  | Tokoh | Penanda |
  |---|---|
  | Maryam | pohon kurma |
  | ibu Nabi Musa | keranjang tertutup di sungai + rumah berlampu dengan chip nama |
  | Nabi ﷺ dan Abu Bakar di gua | satu cahaya hangat |
  | malaikat | kolom cahaya |
  | musuh | obor + jejak kaki |

- **Bentuk yang terbaca sebagai mata atau wajah harus dibersihkan:**
  - dua titik cahaya berdampingan;
  - retakan lengkung mirip alis;
  - pintu lengkung (terbaca sosok berkerudung);
  - rumah dua jendela (terbaca wajah).
- **Bentuk lain yang dilarang:** bintang `StarField` toon berujung 4 → semua bintang berupa lingkaran. Kisi sumur gravitasi membentuk tanda plus → pakai cincin elips saja. Tanda "+" di teks → kata ("karena…"). Cincin di sekeliling tokoh terbaca halo → ganti cahaya hangat dan butir cahaya.
- **Topik zina dan aurat:** langkah-langkah ditulis sebagai label teks saja. Tidak ada pasangan, pelukan, atau ikon mata/bibir. Thumbnail di HP pada adegan CTA jangan berisi dua sosok berdampingan (terbaca pasangan), dan HP jangan menimpa kepala tokoh.
- **Amiri:** tanda waqf (ۖ ۗ) tampil sebagai kotak → hapus dari teks Arab kartu.
- **Sorotan kartu ayat:**
  - per kata atau frasa pendek, jangan satu blok yang patah di akhir baris;
  - warnanya mengikuti makna: keburukan merah, kebaikan emas (25:70: سَيِّئَاتِهِمْ merah → حَسَنَاتٍ emas).
- **Ganti satu kalimat narasi tanpa TTS ulang:** pakai `templates/splice.py`. Kasusnya: user mengubah satu kalimat (#67), atau TTS salah ucap ("menyedihkan" terbaca "menyakiti", #68). Buat 3–4 take kalimat itu saja, pilih yang pitch-nya paling dekat, sambung di tengah jeda, lalu transkrip ulang daerah sambungan dan geser indeks kata/cue sesudahnya.
- **Script Inggris dari user:**
  - Klaim absolut di hook yang bertentangan dengan ayat dilunakkan. "Shaytan will never ask you to commit zina" bertentangan dengan 24:21, jadi "tidak akan **langsung** menggodamu untuk berzina".
  - Pilih kata kerja yang pas nuansanya: "menggoda", bukan "mengajak berzina".
  - "Every time" dibatasi "di ayat-ayat ini" bila tidak berlaku untuk semua ayat.
  - Hitungan kata dalam Al-Qur'an dicek dari teks Tanzil (`simple-clean`). Contoh: لا تحزن larangan orang kedua = 9 ayat.
  - CTA kursus atau "follow" → "kirim ke teman". "Bagikan sebagai sedekah jariyah" kurang tepat (di Muslim 1631, sedekah jariyah dan ilmu yang bermanfaat adalah dua amal berbeda) → pakai HR Muslim 1893 «مَنْ دَلَّ عَلَى خَيْرٍ».

## Pelajaran #90–#93 (Empat Mazhab, Diam Saat Marah, Cinta Halal, Lima Pertanyaan; 4–6 Des 2026)
- **Istilah di dalil dijelaskan untuk orang awam.** Saat kata itu diucapkan, tampilkan pill satu baris di atas dunia:
  - #90: "hakim = **ulama** yang memutuskan hukum";
  - #93: chip "Saqar = salah satu nama neraka".

  Sebelum menulis penjelasan, cek makna istilah di syarah. "Hakim" di Bukhari 7352 = hakim/mujtahid yang memutuskan perkara, bukan "orang bijak" umum.
- **Jeda diam yang disengaja (#91 "space diamnya berikan jeda"):**
  - `voice/gaps.py 32:5.6` membuat jeda setelah kata 32 menjadi 5,6 dtk, lalu menggeser semua waktu kata.
  - Selama jeda, visual tetap hidup: napas, api mengecil, partikel, kamera pelan. SFX lembut di dalam jeda.
- **Pratinjau visual sebelum TTS** (user: "buat visualnya dulu"): buat `cues.json` palsu dari naskah dengan `estimated: true`, sehingga `Video.tsx` melewati `<Audio>`. Adegan END card wajib ada di cue palsu; tanpa itu muncul error `inputRange must contain only numbers`. Kirim contact sheet, tunggu komentar, baru TTS.
- **Emosi tokoh tanpa wajah (#91)** ditampilkan lewat:
  - tanda komik `Marks` (urat marah, keringat, air mata, hati) di samping kepala, bukan di atasnya;
  - pose (menghentak, menunduk minta maaf, berbalik);
  - aura api yang mengikuti posisi x tokoh;
  - getar layar (CSS `transform`) dan kilat saat marah;
  - jarak: minta maaf = suami mendekat, damai = istri mendekat. Tanpa sentuhan.
- **Metafora yang tidak bisa kembali utuh (#91):** hati kaca pecah, lalu disusun lagi dengan retakan yang tetap terlihat. Kepingan yang hilang larut jadi debu, jangan disembunyikan di balik takarir. "Waktu diulang" = overlay *rewind*. Bagian marah (kalimat 1–6) dibuat tegas dan panjang; bagian diam terpisah jelas.
- **Hapus satu kalimat tanpa TTS ulang (#93 v2):**
  1. Backup `voice/narasi_v1.wav/.json`.
  2. `voice/cut.py i0 i1` (indeks kata inklusif): potong di tengah jeda, geser kata sesudahnya.
  3. Geser `OPENERS`/`FIX` di `cues.py`, ubah `END = SC[n]` di `Video.tsx` dan `make_timeline.py`, hapus visual dan SFX kalimat itu.
- **Kartu dalil terlihat minimal ±4–5 dtk.** Mulai dari kata pengantar ("kata-kata **terakhir**…"), bukan dari isi kutipan. #93 v2 versi pertama hanya 1,8 dtk.
- **Angka atau jam dari user ditafsirkan sesuai konteks, lalu tafsirannya disebut.** "Jam 3, 6, 7" untuk waktu shalat di dial 24 jam = 15.00, 18.00, 19.00. Tiap irisan diberi label jam supaya tidak ambigu (`WJam24` di `projects/lima-pertanyaan-shalat`).
- **Cek ulang dalil di script user:**
  - siapa yang berbicara di ayat (QS 74:40–43: penghuni surga yang bertanya);
  - terjemahan lafaz hadis (Abu Dawud 5156 «مَا مَلَكَتْ أَيْمَانُكُمْ» = hamba sahaya, bukan "orang di bawah kekuasaanmu"). Kalau ragu, narasi cukup bagian yang pasti ("Shalat, shalat"); lafaz lengkap dan arti yang benar ditulis di kartu.
- **Akhirat simbolik:** neraka = gerbang + nyala merah tanpa sosok disiksa; surga = taman cahaya. Wafat Nabi ﷺ = kamar berlampu minyak + cahaya lembut, beliau tidak digambar.
- **Script ganti bahasa (#92):** user mengirim script Inggris, lalu menggantinya dengan versi Indonesia sendiri. Versi user dipakai apa adanya; versi lama disimpan di `naskah_v1.txt`.
- **Takaran SFX:** ±15–25 dB di bawah narasi. Whoosh, langkah, dan stempel paling sering menutupi kata. Turunkan, pindahkan hit ke jeda, lalu cek dengan `MIX_STEMS=1` (stem-voice / stem-fx). Offset `sample` harus lebih pendek dari file (`n-fire.wav` hanya 2,87 dtk).
- **Objek inti tidak tertutup teks:** takarir menimpa hati, jadi dunia digeser `dy −130`. Kartu ayat dan pill tidak boleh bertumpuk dengan judul; cek tiap frame kartu di contact sheet.

## Caption & posting
**Maksimal 5 hashtag per posting di semua channel** (permintaan user). Selalu sertakan #muslimleveling, tanpa #fyp. Untuk YouTube, #Shorts di judul ikut dihitung. Hindari "#1"/"#2" di teks; tulis "seri 1" atau "bagian 2".
- TikTok: 2–3 baris pendek, hook di baris pertama, ajakan komentar satu kata ("Tulis ADIL"), 5 hashtag.
- Instagram Reels: paragraf pendek, kutip dalil + nomor HR/QS, "📌 Simpan & bagikan", "📲 Muslim Leveling — link di bio", baris Sumber, 5 hashtag.
- YouTube Shorts: judul ≤100 karakter + #Shorts, deskripsi 3 paragraf (fakta + sumber, dalil, sikap), ajakan like/subscribe, 4 hashtag (+#Shorts = 5).
- Facebook (page Muslim Leveling): bagian `## Facebook` = versi IG tanpa "link di bio".
- Threads (@krisnasuryana): **teks saja**, `threads.txt` = 3 post dipisah `---` (maks 500 karakter/post). Formula sejak 29 Nov: **Hook 1 kalimat + Cerita Aku + Pelajaran Baru ("Ternyata…", dalil di sini) + CTA lembut** ("Kamu pernah ngalamin yang sama?" / "Save buat pengingat"). Pilih satu dari 11 pola hook dan rotasi antar-video; jangan mengarang fakta pribadi. Detail lengkap: `threads.md` di folder skill ini.
- Kirim lewat Repliz: `/usr/bin/python3 -I tools/repliz.py video|threads projects/<topik> [--jam ...|sekarang] [--kecuali instagram] [--kirim]`. Tanpa `--kirim` = simulasi. Tool menolak caption dengan >5 hashtag. Tunjukkan draf ke user dan tunggu persetujuan sebelum `--kirim`.

## Dilarang di gaya ini
- Hadis dha'if/palsu atau dalil tanpa nomor rujukan.
- Menggambar Nabi ﷺ dalam bentuk apa pun selain cahaya.
- Menghina pribadi/fisik tokoh, logo instansi, ajakan anarkis.
- Angka tanpa sumber; pernyataan pejabat disajikan sebagai aturan resmi.
- Dalil vonis kafir (takfir) dibacakan di narasi.

## Cek khas gaya (sebelum render penuh)
- [ ] Palet hanya dari tabel varian; merah hanya untuk beban/kezaliman (sinematik: juga bentakan/antagonis).
- [ ] Sinematik: tiap adegan punya lingkungan berlapis (≥5 lapis) yang waktunya/cuacanya mengikuti cerita; klimaks tidak jatuh di crossfade.
- [ ] Fredoka (varian lama: Reem Kufi / Readex Pro) dan Amiri tampil (bukan font cadangan) di contact sheet.
- [ ] Objek utama (sinematik: motif cerita) muncul & berubah status di tiap bab; berakhir di logo end card.
- [ ] Frame 0 sudah menampilkan teks hook 1 kalimat utuh (cek still `--frame=0`).
- [ ] Watermark mulai dtk 2, hook tanpa logo; judul y≥450 tidak tabrakan dengan watermark.
- [ ] Safe zone: tidak ada teks penting di x≥940 atau y>1440; caption karaoke ≤1400.
- [ ] Setiap kartu dalil ada nomor HR/QS + label Muslim Leveling; teks Arab terverifikasi atau ditandai [CEK].
- [ ] Durasi video = `cues.json` duration; narasi selesai sebelum end card.
- [ ] Tidak ada glyph kotak (ﷺ di Amiri, tanpa emoji) dan tidak ada kata terpotong di tanda hubung.
- [ ] Ada value/ajakan amal konkret sebelum CTA.
- [ ] Audio ≈ −14 LUFS; versi HP < 30 MB.
- [ ] Tiap kalimat narasi punya ilustrasi sendiri (contact sheet bukan deretan teks di latar kosong).
- [ ] Tidak ada dua titik/jendela/pintu lengkung yang terbaca mata atau wajah; bintang berupa lingkaran; tidak ada tanda waqf berupa kotak.
- [ ] Thumbnail HP di adegan CTA tanpa sosok berpasangan, dan HP tidak menimpa tokoh.
- [ ] Dunia penuh: tiap adegan ≥5 lapis dan tempatnya jelas; daftar "Cek adab & kejelasan #80–#82" sudah dilewati.
- [ ] Hook ≤7 kata dan tidak membocorkan jawaban (narasi, teks layar, objek).
- [ ] CTA kirim/share menampilkan kartu QS Al-'Asr 103:3 dengan dua sorotan.
- [ ] Tidak ada dalil vonis kafir di narasi. Istilah asing (Saqar, hakim, …) punya pill penjelas.
- [ ] Tiap kartu dalil terlihat ≥4 dtk.
- [ ] Standar #71: ±1 event `EV` per detik narasi. Di contact sheet 2,5 dtk tidak ada dua frame berurutan yang sama atau kosong (kecuali end card). Objek utama muncul di hook, tengah, dan payoff. SFX ≈4–5 per detik.
