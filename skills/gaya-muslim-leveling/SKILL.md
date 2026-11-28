---
name: gaya-muslim-leveling
description: "Gaya & workflow Muslim Leveling untuk video motion graphic islami 9:16 (1080x1920) yang dirender dengan Remotion di VPS Ubuntu. Default sejak 28 Nov 2026: standar animasi toon 2D #71 (templates/toon2d): beat visual per frasa ±1–2,5 dtk, satu objek utama yang berubah status sepanjang video, metafora benda, kamera ringan, SFX per event, teks Latin Fredoka. Varian lama: Sinematik, Neon, Klasik kubah. Kartu dalil Arab Amiri + terjemahan + nomor rujukan, narasi Gemini TTS (Vertex), SFX sintetis, caption TikTok/IG/Shorts. Pakai saat user minta video/konten islami, dakwah, nasihat, kisah, mukjizat Quran, atau isu berita dengan sudut islami untuk Muslim Leveling, atau menyebut gaya-muslim-leveling."
---

# Gaya Muslim Leveling

Cocok untuk: konten islami pendek (dakwah, nasihat, kisah, mukjizat Quran, isu berita/kebijakan dari sudut islam, pengingat ibadah) untuk penonton muslim Indonesia. Tidak cocok untuk: konten ceria anak, promo diskon, hiburan murni.

Repo: `~/motion-krisna` (lihat `AGENTS.md` untuk VPS & Google Cloud, `templates/remotion/README.md` untuk template). Semua path di bawah relatif ke root repo kecuali disebut lain.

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

## Palet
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
- **Teks hook 1 kalimat sejak frame 0 (wajib):** hook narasi dipadatkan jadi SATU kalimat layar (≤8 kata, mis. "Dituduh *karangan Nabi*, tapi *1 ayat ini* meruntuhkannya"), tampil PENUH di frame 0 tanpa animasi masuk (terbaca tanpa suara & jadi thumbnail), Reem Kufi ±82 px di y≈420, kata kunci merah/emas; bertahan sepanjang adegan 1 lalu pudar. Tulis kalimatnya di `naskah.md` ("Teks layar sejak frame 0"). Contoh komponen: `HookLine` di `projects/teguran-abasa/film-remotion/src/Video.tsx`.
- Judul y=450 · label sumber y=600 · objek utama pusat (540,1080) · kerumunan/chip y 1250–1440 · caption karaoke berakhir y≤1400.
- Kartu dalil 920 px lebar di (540,1030): Arab → terjemahan → "HR. Muslim no. …" / "QS. Ar-Rum: 2–4" (tertiary) → logo kecil + "Muslim Leveling".
- **End card WAJIB dengan ajakan aplikasi (sejak #64, user 25 Nov 2026: "Semua video berikutnya")**, `END_CARD = 5.0` dtk di `cues.py` (4 dtk terlalu singkat untuk terbaca). Urutan, tengah, x 140–900, pop-in bertahap + 2 pop + 1 klik SFX:
  1. logo ±330 px (y≈640) dengan sinar;
  2. "Muslim Leveling" 80 px (y≈880);
  3. **"Ingin lebih rajin shalat?"** 64 px putih (y≈1040);
  4. "Download aplikasi **Muslim Leveling** di Play Store" 40 px, nama aplikasi emas (y≈1170);
  5. pill emas "Download sekarang" + ikon panah unduh (y≈1330).
  Hanya teks; JANGAN gambar logo Google Play atau merek lain. Ajakan "kirim ke teman" tetap di adegan sebelum end card (tidak digabung). Kode siap pakai: `assets/EndCardApp.tsx` (sama dengan `EndCard` di `projects/sapi-baqarah/film-remotion/src/hud.tsx`). Caption boleh ditambah satu baris tentang aplikasi di Play Store. Kanal EN (`muslim-leveling-en`) tetap "Follow for more" sampai user bilang lain.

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
- **Musik latar A (default sejak 2026-11-05, pilihan user):** pad akor + ketukan ringan (kick/hi-hat 96 bpm) yang disintesis sendiri oleh `tools/mix.py`, jadi 100% bebas copyright. Jangan pakai lagu/sampel dari luar. Hasilnya di `film/audio.wav` (yang dipakai); `film/audio-nomusic.wav` hanya cadangan kalau user minta tanpa musik.
- SFX halus sintetis lewat `tools/mix.py`: `clink` (notif/chip), `pop`, `impact` (angka/stempel/klimaks), `whoosh` (transisi), `glasscrack` (kubah retak), `room` (dasar adegan dalil), `riser`→`impact` (klimaks & CTA), `scrape` (coretan), `hiss`, `powerup` (objek menyala). Target −14 LUFS.

## Workflow di VPS (Remotion, terbukti 2026-11-03: Al-Fatihah 62,8 dtk)
Jalankan dari `~/motion-krisna`. Python selalu `/usr/bin/python3 -I` (lihat Pelajaran teknis). Render & langkah lama di dalam `tmux`.

1. **Sudut dulu, bukan naskah.** Dari topik user, riset lalu tawarkan 4–5 sudut (judul kerja · inti · hook · dalil utama) + rekomendasi dan alasannya (manfaat amal untuk penonton, potensi simpan/bagikan). **Tunggu user memilih.** Isu berita: ikuti sikap user (mis. berpihak ke rakyat) tapi kritik KEBIJAKAN, bukan pribadi; tanpa ajakan rusuh.
2. **Fakta.** Angka harus bersumber (aturan/PMK, tanggal, lembaga). Pernyataan pejabat ≠ aturan resmi → sebut "belum resmi". Kutipan tokoh dicek tahun aslinya.
3. **Dalil & naskah.** Hanya ayat & hadis shahih/hasan dengan nomor; cek derajat di web (Dorar, Sunnah.com; mis. Abu Dawud 2937 "shahibul maks" = dha'if Albani → dibuang). Hadis yang diperselisihkan sanadnya → tulis siapa yang menshahihkan ("shahih menurut Al-Albani"). Teks Arab → [CEK], minta user cocokkan dengan mushaf/kitab. Panjang `script.txt` **maksimal 170 kata** (termasuk transliterasi ayat); di bawah itu boleh, tapi jangan terlalu pendek. Patokan durasi: 125 kata ≈ 75 dtk take mentah ≈ 59 dtk setelah `tighten.py` (1.15), jadi 170 kata ≈ 80 dtk setelah tighten (+ end card 3 dtk). Seri edukasi panjang (mis. "Bukan Karangan Manusia") boleh lebih dari 170 kata bila isinya butuh: patokan terbaru 246 kata ≈ 98,6 dtk setelah `tighten.py 1.10 0.7` dengan gaya bicara cepat (Musa 136, 2026-11-10); ≤90 dtk tetap target umum. Hook ditawarkan dulu (5 pilihan), lalu tiap hook disertai **teks layar 1 kalimat**; hook menyebut "Nabi Muhammad ﷺ"/"Rasulullah ﷺ" (bukan "Ia"), kata kunci KAPITAL, dan memancing penasaran sampai akhir. Wajib ada **value**: ajakan amal konkret (mis. 3 langkah praktis) di akhir. Tulis `projects/<topik>/naskah.md` (tabel adegan, dalil, catatan akurasi, sumber) + `voice/script.txt`, **minta user setujui sebelum TTS**.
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
   **Default sekarang (permintaan user 2026-11-09): `tighten.py takeN 1.10 0.7`** (atempo 1.10, jeda dipotong maks 0,7 dtk). Kalau dua take masih terlalu panjang, buat take tambahan dengan gaya lebih cepat: salin `gen.py` → `gen_brisk.py`, tambahkan di akhir `STYLE` kalimat "Tempo CEPAT dan rapat seperti narator video pendek yang energik… Baca SEMUA kalimat tanpa ada yang terlewat." lalu `/usr/bin/python3 -I voice/gen_brisk.py 3 4` (Musa 136: take2 104,5 dtk → take3 98,6 dtk).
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
14. **Jadwalkan (setelah user setuju).** Slot user: 04.00, 11.00, 18.00, 20.00 WIB. Dry-run dulu, lalu:
    ```bash
    /usr/bin/python3 -I tools/repliz.py video   projects/<topik> --jam 2026-11-12T20:00:00+07:00 --kirim   # TikTok, IG, YouTube, FB
    /usr/bin/python3 -I tools/repliz.py threads projects/<topik> --jam 2026-11-12T20:00:00+07:00 --kirim   # Threads teks
    ```
    **Sejak 23 Nov 2026 yang diunggah ke platform = versi PENUH** (`<topik>_9x16_vN.mp4`, crf 18, N tertinggi), bukan `-hp` (permintaan user). Versi HP tetap dibuat untuk dikirim ke user lewat chat. Ganti video jadwal yang belum tayang cukup `PUT /schedule/<id>` (body sama, `medias[0].url` baru), tanpa hapus. Storage Repliz terbatas (HTTP 402 "upgrade to get more storage"): hapus file lama yang sudah tidak dipakai (`GET /storage/file?page=&limit=`) setelah izin user.
    Simpan scheduleId di catatan. Ganti versi = `repliz.py hapus <id>` untuk keempat jadwal lama, lalu kirim ulang. `repliz.py jadwal` hanya halaman 1 (100 item); halaman berikutnya: `repliz.call('GET','/schedule?page=2&limit=100')`.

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

## Caption & posting
**Maksimal 5 hashtag per posting di semua channel** (permintaan user). Selalu sertakan #muslimleveling, tanpa #fyp. Untuk YouTube, #Shorts di judul ikut dihitung. Hindari "#1"/"#2" di teks; tulis "seri 1" atau "bagian 2".
- TikTok: 2–3 baris pendek, hook di baris pertama, ajakan komentar satu kata ("Tulis ADIL"), 5 hashtag.
- Instagram Reels: paragraf pendek, kutip dalil + nomor HR/QS, "📌 Simpan & bagikan", "📲 Muslim Leveling — link di bio", baris Sumber, 5 hashtag.
- YouTube Shorts: judul ≤100 karakter + #Shorts, deskripsi 3 paragraf (fakta + sumber, dalil, sikap), ajakan like/subscribe, 4 hashtag (+#Shorts = 5).
- Facebook (page Muslim Leveling): bagian `## Facebook` = versi IG tanpa "link di bio".
- Threads (@krisnasuryana): **teks saja**, `threads.txt` = 3 post dipisah `---`. Post 1 hook personal ("aku", kalimat pertama ≤12 kata, diakhiri titik dua/penasaran, tanpa dalil); post 2 dalil/kisah; post 3 refleksi/"PR aku". Contoh pembuka: "Jujur aja, baru umur segini aku paham ini:", "Catatan hari ini: [topik]. Ternyata…", "Bukan ustadz, cuma mau share catatan ngaji biar gak lupa:".
- Kirim lewat Repliz: `/usr/bin/python3 -I tools/repliz.py video|threads projects/<topik> [--jam ...|sekarang] [--kecuali instagram] [--kirim]`. Tanpa `--kirim` = simulasi. Tool menolak caption dengan >5 hashtag. Tunjukkan draf ke user dan tunggu persetujuan sebelum `--kirim`.

## Dilarang di gaya ini
- Hadis dha'if/palsu atau dalil tanpa nomor rujukan.
- Menggambar Nabi ﷺ dalam bentuk apa pun selain cahaya.
- Menghina pribadi/fisik tokoh, logo instansi, ajakan anarkis.
- Angka tanpa sumber; pernyataan pejabat disajikan sebagai aturan resmi.

## Cek khas gaya (sebelum render penuh)
- [ ] Palet hanya dari tabel varian; merah hanya untuk beban/kezaliman (sinematik: juga bentakan/antagonis).
- [ ] Sinematik: tiap adegan punya lingkungan berlapis (≥5 lapis) yang waktunya/cuacanya mengikuti cerita; klimaks tidak jatuh di crossfade.
- [ ] Reem Kufi / Readex Pro / Amiri tampil (bukan font cadangan) di contact sheet.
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
- [ ] Standar #71: ±1 event `EV` per detik narasi. Di contact sheet 2,5 dtk tidak ada dua frame berurutan yang sama atau kosong (kecuali end card). Objek utama muncul di hook, tengah, dan payoff. SFX ≈4–5 per detik.
