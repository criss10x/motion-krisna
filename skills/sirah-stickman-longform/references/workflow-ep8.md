# Workflow lengkap Ep8 "Tiga Tahun Pemboikotan" (Kisah Hidup Nabi ﷺ bagian 8)

Ini workflow yang benar-benar dipakai untuk Ep8.

**Hasil:**
- Film 9:21, −15,0 LUFS, 1080p30, 73 gambar.
- 3 Shorts YouTube.
- Terjadwal Sel 1 Des 2026 18:30 WIB.

Seluruh sumber episode ada di `assets/contoh-ep8/proyek/` (cermin pohon proyek, tanpa hasil render). Gambar referensi ada di `assets/contoh-ep8/referensi/`.

## 0. Duplikasi / proyek baru
```bash
bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> --contoh ep8   # isi Ep8 lengkap (12 segmen)
bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> 12             # kosong, 12 segmen
cd projects/<topik>/film-remotion && npm i && npx remotion browser ensure && cd ..   # atau rsync node_modules dari proyek lain
bash film/sfx_prepare.sh
```

**Cara episode berikutnya dibuat dalam praktik:**
- Episode baru disalin dari episode terakhir dengan rsync, memakai exclude yang berjangkar (`--exclude '/build'`, `'/public/img/seg*'`, `'/public/cues/*'`, `'/public/audio/seg*'`, `'/public/narasi.wav'`, `'/src/Seg[0-9]*.tsx'`).
- Dengan begitu komponen baru ikut terbawa.
- `--exclude 'build'` tanpa `/` ikut membuang `node_modules/*/build` dan merusak Remotion.

**Uji duplikasi (29 Nov 2026):**
- Proyek baru dari `--contoh ep8` + keluaran TTS dan gambar Ep8 menghasilkan cues 12/12 identik, jumlah SFX identik, dan still QA identik (PSNR ∞).
- Gambar dan TTS dibuat ulang lewat API, jadi hasil barunya akan mirip tapi tidak sama piksel per piksel.

## 1. Sumber, naskah (gerbang 2)

**Sumber:** serial "O Messenger" (Towards Eternity), transkrip Indonesia.
- Perintah: `/root/.local/ytdlp-venv/bin/youtube_transcript_api <id> --languages id --exclude-generated --format json`.
- Cari ID video: `yt-dlp --flat-playlist --print "%(id)s | %(title)s" "ytsearch8:O Messenger Ep 4 ..."`.
- Simpan di `projects/_sumber/o-messenger-epNN/`.
- Ep8 memakai Ep.4 menit 0:00–17:17.
- Jangan commit transkrip (hak cipta).

**Pola naskah `naskah-9menit.md`:**
- 12 segmen × ±90–105 kata, sekitar 1.100 kata, sekitar 8:45 narasi pada TTS 1x.
- Pola "penjelasan sederhana": istilah dijelaskan langsung di kalimat.
- Ada 3 momen "Tahukah kamu" (hadits shahih bernomor).
- Penutup: ringkasan 3 kalimat + teaser episode berikutnya (= janji end screen).

**Bagian wajib di naskah:**
- "Yang dipangkas/ditambah/dikoreksi dari sumber" (sumber sering keliru; contoh Ep8: Sa'd bukan Bani Hasyim, At-Taubah 111 Madaniyah).
- Gambar penjelas per segmen.
- Tabel "Animasi baru Ep N" (user minta animasi baru tiap episode).
- Tabel dalil (status: shahih / riwayat sirah / "dalam sebagian riwayat").
- Adab visual.

**Teks layar:** tanpa tanda tanya. Ucapan tokoh yang berupa pertanyaan diubah jadi seruan.

**Narasi:** sebut "Nabi Muhammad ﷺ", hindari kata "miskin".

## 2. Suara (per segmen)

**Script dan gaya:**
- `voice/segNN/script.txt` dibuat otomatis dari naskah, dengan ﷺ diganti "shallallahu 'alaihi wa sallam".
- Isi `STYLE`/`VOCAB` di `voice/gen_seg.py` (arahan emosi per frasa kunci; contoh Ep8 ada di contoh).
- Suara Puck, kecepatan 1x.

**Langkah:**
1. `tmux new-session -d -s tts "bash voice/run_tts.sh 2>&1 | tee voice/tts.log"`. Jeda acak, aman diulang, segmen yang sudah ada dilewati.
2. `cd voice/segNN && /usr/bin/python3 -I tighten.py take1 1.0 0.5`.
3. Isi `OPENERS` di `voice/cues_seg.py` (kata pembuka tiap adegan, jumlahnya = jumlah gambar segmen itu), lalu `voice/cues_seg.py NN`.

**Baca baris "beda":**
- Variasi ejaan (`wasallam`, `keluar`/`ke luar`) aman.
- Kata yang hilang total: cek jeda dan energinya.
  - Contoh: "Bismikallahumma" tidak ditranskrip, tapi ada jeda 2,7 dtk berenergi −23 dB, berarti diucapkan.
  - Di Remotion pakai `k("kalimat") + 0.4`.

**Durasi adegan:** adegan di bawah 1,5 dtk digabung dengan memindah opener (mis. "tulang rahang").

## 3. Gambar (73 gambar Ep8)

**Prompt:**
- `img/prompts/base.py`: SETTING, KODE WARNA, ADAB, tokoh tetap.
- Tokoh tetap Ep8: AT Abu Thalib, AL Abu Lahab, AJ Abu Jahal, ABK Abul Bakhtari, BED/SANDAL/SEAT penanda Nabi ﷺ, VALLEY, SHEET, INSIDE Ka'bah.

**Jalankan:**
- `tmux new-session -d -s img "bash img/run_img.sh 2>&1 | tee img/run_img.log"`. Jeda acak 45–110 dtk + jeda antarsegmen; sekitar 2,5 jam untuk 75 gambar.
- Pantau dengan Monitor pada pola `kontak.jpg|SELESAI_GAMBAR|cadangan`.

**Error 429 berulang:**
- `gen_nb.py` jatuh ke model cadangan 1K (`model-log.json` mencatat `flash-lite`).
- Gambar itu dibuat ulang dengan 2.1 lewat `prompts/fix1-segNN.py`.

**Periksa tiap contact sheet.** Temuan Ep8:

| Masalah | Perbaikan |
|---|---|
| Abu Thalib berjanggut/berwajah | Kepala bulat polos. Pertegas di AT: "PLAIN BLANK ROUND CIRCLE … NO beard" |
| Abu Lahab dengan kain kepala hitam seperti kerudung perempuan | Sorban laki-laki terlilit. Pertegas di AL |
| Sosok berjubah putih + sandal dekat Abu Thalib (bisa dikira Nabi ﷺ) | Hapus sosok dan sandalnya |
| Orang kecil di dekat sandal bernur | Hapus orangnya |
| Perempuan menghadap kamera | Dari belakang, atau ganti laki-laki |
| Sahabat bernama tergambar (Hisyam di pintu) | Sisakan bayangan |
| Bayangan berambut panjang (terbaca perempuan) | Bayangan laki-laki bersorban |
| Mulut menganga, tulisan "tip-toe" | Hapus |
| Gambar terbawa gaya Khandaq (parit + benteng) | Buat ulang dengan larangan eksplisit "NO trench, NO fortress" |

**Edit dan tukar:**
- Edit ditulis di `img/edits-1.json`, lalu `bash img/perbaiki.sh`. Skrip ini membuat ulang gambar fix1, mengedit, dan menukar `-t.png` ke nama asli (aslinya ke `pre-edit/`).
- Lalu `bash img/to_remotion.sh seg01 … seg12` dari root proyek.

## 4. Remotion

**Komponen** (semua ikut ke proyek baru):

| File | Isi |
|---|---|
| `Kit.tsx` | SegmentFrame, Scene (`cut: "hard"\|"whip"`), `move`, `k()` waktu kata, Stamp, Quote, DalilCard, RefTag, ChapterTag |
| `Fx.tsx` / `Fx2.tsx` | Efek: Dust, Embers, FireGlow, GodRays, Wind, Birds, Stars, Burst, Pop, LocationCard, NurAt (cahaya hanya untuk penanda Nabi ﷺ); LampFlicker, SoundRings, Sparkle, Drops, Vignette, TenseLines (jangan dipakai di dekat kepala; Ep8 menggantinya dengan Vignette) |
| `Explain.tsx` | Grafik penjelas: KartuTokoh, Kamus, TahukahKamu, DaftarChip, Perbandingan, RingkasanJudul, peta-peta |
| `Anim8.tsx` | Animasi Ep8: PetaLembah (garis blokade menutup/putus), HitungHari, PohonKeluarga, Piagam (lembaran perjanjian + mode rayap memakan semua kecuali بِاسْمِكَ اللّٰهُمَّ), HargaNaik, StokMenipis, DuaArus, TukarTempat, JalurSelundup, LimaNama, LimaSuara; Fx Leaves, HeatHaze, Termites |
| `Reach.tsx` | Diadaptasi dari skill "ReachMora 2D Long-Form" (gaya saja, engine skia tidak dipakai, boneka berwajah tidak dipakai): Label tulisan tangan, RubberStamp, TagWaktu, LowerThird, TypedCard (kartu hitam diketik), Polaroid (penutup kisah), GrafikTurun (papan kapur tanpa angka), RingMark (lingkaran spidol + panah, ruang gambar) |

**Kepadatan:**
- Tiap adegan punya minimal satu lapisan fx/teks + SFX.
- Tiap episode menambah beberapa animasi baru yang khas cerita.
- Pakai 2–3 TypedCard/Label/RingMark per segmen, polaroid sekali per film, whip di pergantian tempat/waktu.

**Pemeriksa kata kunci:**
- Semua `k("…")` di TSX dan `s.k(...)` di make_seg harus ada di cues.
- Kata yang muncul dua kali perlu `k("kata", 2)`. Contoh: "kelaparan" pertama ada di kalimat Khadijah, sehingga stempel "UNTUK MELAPARKAN" muncul terlalu awal.

**QA:**
- `echo n | npx remotion bundle --out-dir=build` lalu `bash qa.sh NN`. Lihat semua kontak.
- Temuan Ep8:
  - kartu tokoh/label menutupi kepala (pindah `x/y`);
  - elips lingkaran ikut terputar (pakai `ovalPath`);
  - judul kartu ringkasan terlalu panjang;
  - jendela waktu terlalu pendek membuat `interpolate` tidak monoton dan render gagal (Vignette sekarang dijaga);
  - koordinat Nur/api/lampu disesuaikan ke gambar.

## 5. Audio

**`film/make_seg.py`:** satu fungsi per segmen.
- Helper Ep8: `town`, `night`, `lamp`, `paper`, `stamp`, `coins`, `termite`, `typing`, `ring`, `shutter`.
- Synth tersedia: impact, thunk, pop, riser, whoosh, slide, scrape, clink, crunch, key, snap, thread, drop, klik.

**Humming:** maks 3 momen (judul, doa, penutup). `film/sfx/hum-*.wav` disediakan skill (dari `.ogg`).

**Mix:** `MIX_STEMS=1 /usr/bin/python3 -I film/make_seg.py 01 … 12`.
- `film/ratio.py NN` hanya menerima satu argumen per panggilan.
- Jendela "menutupi" di −38 dB (ekor kata) aman.

## 6. Render dan publikasi

**Render:**
- `tmux new-session -d -s render "bash render2.sh 2>&1 | tee render2.log"`: bundle, thumbnail A/B, Full (sekitar 30 menit), HP, preview 480p (<30 MB), lalu Shorts sesuai `for n in …`.
- Gerbang 4: kirim preview + thumbnail.

**Publikasi:**
- `publishing/make_srt.py` (isi TITLES), `youtube.md` (baris "DRAF:" sampai gerbang 5), `shorts/sN/caption.md` (YouTube saja, maks 5 hashtag termasuk #Shorts).
- Riset judul: saran YouTube `suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=id&gl=id&q=…`. Tawarkan 3 judul + thumbnail A/B.

## 7. Jadwal (setelah "jadwalkan")

**Aturan slot:**
- Video panjang di 18:30 WIB terdekat yang kosong (satu per hari).
- 3 Shorts YouTube saja, 18:00 WIB berturut setelah Shorts episode sebelumnya.
- Cek semua halaman `GET /schedule?page=N&limit=100`.

**Langkah:**
1. Isi `JAM`/`SHORTS` di `publishing/kirim.sh`.
2. Simulasi tanpa `--kirim`.
3. Kirim di tmux. `kirim.sh` mencoba ulang saat 402/5xx dan membersihkan unggahan pending lewat `bersih-pending.py`.

**Sesudahnya:**
- Catat di `publishing/jadwal.md` dan verifikasi `GET /schedule/<id>` (status pending).
- Kirim `.srt` dan langkah manual YouTube Studio ke user: sematkan komentar, unggah srt, end screen 20 dtk terakhir (kiri episode sebelumnya), playlist bagian N, Related video tiap Short.
- Tambah episode ke artifact Checklist (`episodes/epNN` + `srt/epNN`).
- Perbarui artifact Perpustakaan Naskah (`projects/_channel/naskah/build.py`).
