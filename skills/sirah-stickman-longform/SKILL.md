---
name: sirah-stickman-longform
description: "Workflow video YouTube PANJANG 16:9 (8–10 menit, di atas 8 menit untuk mid-roll) seri \"Sirah Stickman\" Muslim Leveling: kisah sirah/sejarah Islam (perang, peristiwa, kisah sahabat) bergaya komik stickman tanpa wajah. Isinya: naskah 8 segmen berdalil bernomor; gambar Nano Banana 2.1 dengan jeda acak; suara Gemini TTS Puck emosional; Remotion per segmen (kamera mengikuti kata, efek, stempel, kutipan, kartu ayat Arab, label bab, watermark); SFX rekaman asli per adegan plus skor suara tanpa melodi dan humming vokal (tanpa alat musik); end screen, thumbnail A/B, CC .srt, bab YouTube, riset judul SEO; 8 Shorts turunan 9:16; jadwal Repliz. Dibuat dari Perang Khandaq (21 Nov 2026). Pakai skill ini setiap kali user minta video panjang/longform, episode Sirah Stickman berikutnya (Bani Quraizhah, Badar, Uhud, Hudaibiyah, Fathu Makkah, dll.), kisah sejarah Islam 9 menit, \"seperti video Khandaq\", atau memanggil sirah-stickman-longform, walaupun tidak menyebut nama skill. Versi terbaru: seri Kisah Hidup Nabi ﷺ 12 segmen (Ep8 \"Tiga Tahun Pemboikotan\", 29 Nov 2026) yang bisa diduplikasi penuh dengan new_project.sh --contoh ep8, termasuk animasi Anim8/Reach (lembaran dimakan rayap, peta blokade, polaroid, kartu ketik, stempel karet, whip)."
---

# Sirah Stickman Longform

Skill ini mencatat workflow yang **benar-benar dipakai** untuk *Perang Khandaq*. Hasilnya: film 8:50, −14,8 LUFS, terjadwal 22 Nov 2026 19:30 WIB, plus 8 Shorts. Langkah yang dicoba lalu ditinggalkan ada di `references/audit-khandaq.md`; jangan dipakai lagi.

- Aturan dalil umum (dalil shahih bernomor, ayat tanpa bacaan Arab di TTS, maks 5 hashtag) tetap dari `gaya-muslim-leveling` dan `AGENTS.md`.
- Contoh nyata ada di `assets/contoh-khandaq/`:
  - `naskah-9menit.md`, `rencana-longform.md`
  - `Seg01/04/08.tsx`, `make_seg_khandaq.py`, `prompts-seg01/02.py`
  - `metadata.md`, `youtube.md`, `caption-short5.md`, `sfx-CREDITS.md`
  - gambar acuan: `kontak-film.jpg`, `thumb-a.jpg`
- Contoh Kisah Hidup Nabi ﷺ Ep 1 (22 Nov 2026) di `assets/contoh-nabi01/`: `Seg04-nur.tsx` (properti `nur:` dengan `NurAt`), `render2.sh` (render ulang film + Shorts; saat itu masih 9, sekarang cukup 3), `kirim_shorts.sh` (kirim tiap Short begitu selesai dirender; sesuaikan daftar segmen dan tanggalnya).

## Versi terbaru: Kisah Hidup Nabi ﷺ Ep8 (pakai ini dulu)
Workflow yang berjalan sekarang adalah seri Kisah Hidup Nabi ﷺ, 12 segmen, ±9:20. Bagian Khandaq di bawah tetap berlaku, kecuali yang diganti di sini. Rincian langkah demi langkah ada di `references/workflow-ep8.md`.

**Duplikasi Ep8 (atau mulai episode baru dari contoh nyata):**
```bash
bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> --contoh ep8
cd projects/<topik>/film-remotion && npm i && npx remotion browser ensure && cd .. && bash film/sfx_prepare.sh
tmux new-session -d -s tts "bash voice/run_tts.sh 2>&1 | tee voice/tts.log"      # lalu tighten.py take1 1.0 0.5 + voice/cues_seg.py NN per segmen
tmux new-session -d -s img "bash img/run_img.sh 2>&1 | tee img/run_img.log"      # lalu bash img/perbaiki.sh (edit adab) + bash img/to_remotion.sh seg01 ... seg12
MIX_STEMS=1 /usr/bin/python3 -I film/make_seg.py 01 02 03 04 05 06 07 08 09 10 11 12
cd film-remotion && echo n | npx remotion bundle --out-dir=build && bash qa.sh 01 && cd ..
tmux new-session -d -s render "bash render2.sh 2>&1 | tee render2.log"           # film + HP + preview 480p + thumbnail + 3 Shorts
```
- Isi contoh ada di `assets/contoh-ep8/proyek/`: naskah, script TTS + STYLE/VOCAB, OPENERS, 12 prompt + thumb + edit adab, Seg01–12.tsx, make_seg.py, metadata YouTube, caption Shorts, dan kirim.sh. Referensi visual ada di `assets/contoh-ep8/referensi/`.
- Uji 29 Nov 2026: cues 12/12, jumlah SFX, dan still QA identik dengan Ep8 asli.

**Yang berubah dari versi Khandaq:**
- 12 segmen × ±95 kata. TTS 1x (`tighten.py take1 1.0 0.5`). Jalankan `run_tts.sh`/`run_img.sh` di tmux dengan jeda acak.
- Komponen Remotion sekarang: `Kit` (+ `cut: "whip"`), `Fx`, `Fx2`, `Explain`, `Peta`, `Anim8`, `Reach`. Tiap episode menambah animasi baru khas cerita dan mencantumkannya di naskah (gerbang 2).
- Penanda Nabi ﷺ berupa sandal, alas tidur, atau tempat duduk kosong dengan `NurAt` (cahaya hanya untuk penanda Nabi ﷺ). Tidak ada orang di dekat penanda itu.
- Sahabat yang disebut namanya hanya tampil sebagai bayangan atau benda. Abu Thalib, Abu Lahab, dan Abu Jahal boleh digambar sebagai stickman tanpa wajah. Prompt mereka harus menegaskan "NO beard/NO face" dan "man's turban, NOT a veil".
- Ka'bah boleh digambar. Teks layar tanpa tanda tanya.
- Jadwal: video panjang 18:30 WIB terdekat yang kosong. Shorts cukup 3 per episode, hanya YouTube, pukul 18:00 setelah Shorts episode sebelumnya. Pakai `publishing/kirim.sh` + `bersih-pending.py`.
- Setelah dijadwalkan: kirim srt + langkah YouTube Studio, isi artifact Checklist, dan perbarui artifact Perpustakaan Naskah.
- Jebakan baru: `k("kata")` yang muncul dua kali (pakai `k("kata", 2)`), TenseLines di atas kepala, jendela `interpolate` terlalu pendek (render gagal), model cadangan 1K saat 429 (buat ulang), dan rsync tanpa exclude berjangkar.

## Gerbang persetujuan user (⏸ = tunggu jawaban)
1. ⏸ Topik dan sumber (video/kitab), target durasi **>8 menit**.
2. ⏸ `naskah-9menit.md` disetujui **sebelum** TTS.
3. Gambar boleh langsung dibuat (pelan, jeda acak). Kirim contact sheet per segmen ke user.
4. ⏸ Preview 480p film penuh. Revisi audio/visual dikerjakan di sini.
5. ⏸ Judul SEO dan thumbnail. Tawarkan 3–4 judul dari riset kata kunci, beri rekomendasi.
6. ⏸ "Jadwalkan". Baru kirim ke Repliz.

User: "tidak usah terlalu perfect". Perbaiki yang jelas salah, jangan mengulang tanpa henti. Tanpa subagent. Kerjakan job panjang di tmux.

## 0. Siapkan proyek
```bash
bash skills/sirah-stickman-longform/scripts/new_project.sh <topik> 8     # struktur, template, gaya-h.jpg, grain, tighten.py per segmen
cd projects/<topik>/film-remotion && npm i && npx remotion browser ensure && cd ..
bash film/sfx_prepare.sh                                                    # 40 SFX ternormalisasi (± 15 dtk)
```

## 1. Riset & naskah
- Transkrip sumber: `youtube-transcript-api <id> --languages id --exclude-generated --format json` (venv `/root/.local/ytdlp-venv/bin/`). Kalau tidak ada atau diblokir, pakai `sumber/transkrip_audio.py` (cara pakai ada di docstring).
- Tulis `naskah-lengkap.md`, lalu `naskah-9menit.md`:
  - 8 segmen × ±110–175 kata, total **≥1.050 kata**. Khandaq: 1.110 kata = 8:31 narasi + end screen 20 dtk = 8:50.
  - Pola segmen: hook (krisis di depan) → asal mula → persiapan → ujian → titik terendah → siasat/pertolongan → klimaks (doa + ayat) → penutup + teaser episode berikutnya.
  - Di akhir naskah, cantumkan dalil bernomor per segmen (HR/QS/sirah) dan tandai yang hanya riwayat sirah.
- Teks Arab ayat: ambil dari `https://api.alquran.cloud/v1/ayah/<surat>:<ayat>/quran-simple`, simpan di `sumber/`.

## 2. Gambar (±1 gambar per 5–8 dtk narasi; Khandaq 74 gambar)
- `img/prompts/segNN.py` mengimpor `base.py`. Isi SETTING dan KODE WARNA per episode.
- Satu adegan = satu aksi jelas: siapa di mana, emosi lewat pose dan tanda komik.
- Kunci = nama file, urut sesuai adegan.
- Jalankan dari `img/`, di tmux: `/usr/bin/python3 -I gen_nb.py prompts/seg02.py seg02`, lalu `bash kontak.sh seg02`.
  - Default: `gemini-nano-banana-2.1` 2K dengan jeda acak 45–110 dtk.
  - Token yang kedaluwarsa (401) diperbarui otomatis.
  - Sekitar 2 menit per gambar.
- Periksa contact sheet. Kesalahan yang sering muncul:
  - sosok biru/nila di barisan Muslim
  - pasukan musuh di adegan sebelum mereka datang (tambahkan `BEFORE`)
  - ikat kepala menutupi mata
  - wajah muncul
  - tangan POV berwarna kulit (harus tangan stickman)
- Perbaiki dengan `edits-N.json` `{ "seg03/05-x.png": "the indigo figure at left → ivory robe ..." }`, lalu `edit_nb.py edits-N.json`.
  - Instruksi harus menyebut sosok tertentu.
  - Ganti file `-t.png` ke nama asli; aslinya simpan di `pre-edit/`.
- Konversi untuk Remotion:
  ```bash
  ffmpeg -i x.png -vf scale=2560:-2 -q:v 3 film-remotion/public/img/segNN/x.jpg
  ```
  Lewati file `*-t.png`.

## 3. Suara (per segmen)
- `voice/segNN/script.txt`: tulis ﷺ lengkap ("shallallahu 'alaihi wa sallam"). Nama beliau di narasi selalu "Nabi Muhammad shallallahu 'alaihi wa sallam" (lihat Adab). Ayat hanya terjemahan ("Dalam surat Al-Ahzab ayat sembilan, Allah berfirman: ...").
- Isi `STYLE`/`VOCAB` di `voice/gen_seg.py`. STYLE = arahan emosi per frasa kunci; contoh di `assets/contoh-khandaq`.
- Jalankan `/usr/bin/python3 -I voice/gen_seg.py NN [take]` di tmux dengan jeda acak.
- Lalu: `cd voice/segNN && /usr/bin/python3 -I tighten.py take1 1.0 0.5 && cd ../..`. **Kecepatan TTS 1x** (permintaan user 22 Nov 2026; Khandaq dan Bani Quraizhah masih memakai 1.08). Yang dipangkas hanya jeda panjang, jadi ±130 kata/menit: 9 menit butuh ±1.200 kata.
- Lalu: `/usr/bin/python3 -I voice/cues_seg.py NN` → `public/cues/segNN.json`.
- **Baca baris "beda".** Kalau ada kata naskah yang hilang (bukan sekadar beda ejaan seperti `wasallam` atau `10.000`), buat take baru. Contoh: kata "Ahzab" hilang di doa seg08.
- OPENERS = kata pembuka tiap adegan.
  - Seimbangkan durasi adegan: hindari adegan di bawah 1,5 dtk, dan adegan di atas 12 dtk tanpa beberapa keyframe kamera.

## 4. Visual Remotion
- Tiap `SegNN.tsx` (kerangka di `scripts/film-remotion/src/Seg01.tsx`, contoh penuh di assets) daftarkan di `Segments.tsx`. `Full.tsx` menyambung semua segmen + `EndScreen`.
- **Kamera:** keyframe `[detik, zoom, fokusX, fokusY]` dikunci ke kata dengan `k("kata")`. Untuk kata umum (mereka, orang, hari, kaum, jangan) pakai frasa 2 kata, atau `k("kata", 2)` / `k("kata", 1, setelahDetik)`. Tersedia `move(a,b,"push"|"pull"|"panL"|...)`. Shake dan flash dipakai di momen impact.
- **Efek di ruang gambar** (ikut kamera) masuk `fx`. Cari koordinatnya dari gambar ber-grid:
  ```bash
  ffmpeg -i public/img/segNN/x.jpg -vf "scale=1920:1080,drawgrid=w=120:h=120:t=2:c=yellow@0.6" g.jpg
  ```
  Efek yang tersedia: Dust, Embers, FireGlow, Burst, Stars, Pop, Measure, ArrowRain.
- **Nur (jejak Nabi ﷺ):** tiap adegan yang menampilkan sandal/jejak kaki/tongkat/alas kosong beliau diberi `nur: <NurAt t0={a(i) + 0.6} t1={b(i)} seed="s04n6" pts={[[x, y, r], [x2, y2, r2, 0]]} />` (titik utama dengan berkas cahaya; `0` = titik kecil tanpa berkas, untuk jejak kaki yang memanjang). r ≈ setengah lebar benda (60–90; 110–230 untuk gendongan tertutup). Kalau benda tertutup punggung tokoh, geser titik ke sisi tubuh supaya cahaya tampak "bocor" dari depan, bukan bercak di punggung.
- **Efek layar dan HUD:**
  - `ChapterTag` (BAGIAN n), `LocationCard`, `Stamp` (bisa hitung naik)
  - `Quote` untuk ucapan tokoh/doa, dengan `who`
  - `RefTag` untuk HR/QS di kiri bawah
  - `DalilCard` untuk ayat Arab (Amiri) + rujukan
  - GodRays, Wind, Lightning, SpeedLines, Birds, RouteMap
- **Aturan teks:**
  - Warna default ivory. Crimson tenggelam di langit, jubah, atau latar merah/gelap.
  - Satu stempel di atas (y≈190) atau di bawah (y≈880), jangan menimpa fokus gambar.
  - ﷺ butuh fallback font Amiri; sudah ada di Kit.
- **QA:** jalankan `echo n | npx remotion bundle --out-dir=build`, lalu `bash qa.sh NN` (still awal/tengah/akhir tiap adegan → `shots/segNN/kontak.jpg`). Lihat hasilnya, lalu perbaiki tumpang tindih, kontras, dan koordinat.

## 5. Audio (tanpa alat musik)
- `film/make_seg.py`: satu fungsi per segmen. Level ditulis dalam **dB relatif narasi**, dan rekaman otomatis *duck* (turun saat narasi, naik di jeda).

| Peran | Fungsi | Level |
|---|---|---|
| Dasar skor suara | `s.wind(0, s.END, -30)` | −28…−30 |
| Suasana (api, luar, burung) | `s.bed(a, b, "n-fire.wav", db)` | −14…−24 |
| Derap pasukan | `s.army(a, b, db0, db1, horses, stop=)` | −36→−12 (mendekat), sudah −3 internal |
| Ringkikan di jeda narasi | `s.whinny(t, 1..10, db)` | −3…−12 |
| Tegang (duel, terjepit, malam) | `s.heart(a, b, -15..-17, bpm)` / `s.rumble` | |
| Aksi | `s.gravel`, `s.digging`, `s.arrows`, `s.steps`, `s.lv(t, "n-creak1.wav", db)` | −4…−16 |
| Aksen sintetis | `s.add(t, "impact"/"riser"/"thunk"/"pop"/"whoosh"/"slide", gain)`, `s.count(t)` | gain 0,15–0,8 |
| Badai | `s.wind(..., -13, gusts=6)` + `s.rumble(-16)` | jangan menutupi kalimat |

- **Humming** (maks 3 momen: judul, doa, penutup):
  1. `cd voice/hum && /usr/bin/python3 -I gen_hum.py`
  2. `/usr/bin/python3 -I pitch.py *.wav`. Pilih take dengan segmen bersuara 2–5 dtk dan rentang nada lebar. Ucapan biasa hanya ±0,08 dtk per segmen.
  3. `bash choir.sh judul2.wav ../../film/sfx/hum-judul.wav`
  4. Di fungsi segmen: `s.hum(t, "judul", -8, until=...)`.
- Mix dan QA:
  ```bash
  MIX_STEMS=1 /usr/bin/python3 -I film/make_seg.py NN && /usr/bin/python3 -I film/ratio.py NN
  ```
  - Target: SFX rata-rata 11–20 dB di bawah narasi; segmen paling ramai ±11 dB.
  - Jendela "menutupi narasi" boleh muncul di jeda dan momen klimaks. Kalau muncul di tengah kalimat, turunkan levelnya.
- Audio end screen: lanjutan humming penutup + burung + suasana luar, ffmpeg `loudnorm=I=-20` → `public/audio/end.wav` (lihat riwayat Khandaq).
- Larangan:
  - Bacaan Qur'an sebagai latar.
  - Rebana/daf (diperselisihkan).
  - Bed `pad/groove` bawaan mix.py. Pakai `audio-nomusic`, bukan `audio`.

## 6. End screen, thumbnail, Shorts
- `EndScreen.tsx`: isi NEXT_TITLE, NEXT_Q, BG, SOURCES. Formatnya 20 dtk dengan 2 slot video + logo subscribe di tengah.
- Thumbnail:
  1. Isi `img/prompts/thumb.py` (satu fokus besar, sepertiga kiri kosong, tanpa teks), lalu `gen_nb.py prompts/thumb.py thumb`.
  2. JPG 1920 → `public/img/thumb/`, isi `THUMBS` di `Thumb.tsx`.
  3. `npx remotion still build ThumbA ../publishing/thumb-a.jpg`.
  4. Teks maks 3–4 kata, jangan mengulang judul.
- Shorts: **hanya 3 per episode** (aturan user 22 Nov 2026, lihat bagian 9). Pilih 3 segmen yang paling bisa berdiri sendiri: hook/pembuka, mukjizat atau pelajaran, dan momen paling emosional/klimaks. Hindari segmen yang sensitif (eksekusi, pengkhianatan) atau yang butuh konteks panjang. Isi `SHORTS` dengan 3 entri itu saja (`seg` = nomor segmen; label "BAGIAN n/N" tetap memakai nomor segmen, jadi penonton tahu ada kisah lengkapnya) dan `SERIES` di `Shorts.tsx` (hook 2 baris + sub + latar gambar kunci). Video 16:9 diletakkan di tengah, dengan CTA "Kisah lengkapnya" 2,5 dtk di akhir.
  - Ide yang belum dicoba, kalau ingin Shorts lebih kuat: potong jadi 30–50 dtk dengan hook di detik pertama, dan buat penuh 9:16 (kamera menyorot subjek di gambar yang sama) alih-alih 16:9 di tengah layar. Tanyakan user dulu sebelum dipakai.

## 7. Render (tmux)
```bash
echo n | npx remotion bundle --out-dir=build && echo n | npx remotion bundle --out-dir=build-shorts
npx remotion render build Full ../<topik>_16x9_v1.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac --concurrency=6   # Khandaq ±55 mnt; Nabi 01 (9:52) ±28 mnt
ffmpeg -i <topik>_16x9_v1.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart <topik>_16x9_v1-hp.mp4
ffmpeg -i <topik>_16x9_v1.mp4 -vf scale=854:480 -c:v libx264 -b:v 330k -maxrate 450k -bufsize 900k -c:a aac -b:a 64k -ac 1 -movflags +faststart <topik>_preview-480p.mp4   # <30 MB untuk SendUserFile
for n in <3 segmen terpilih>: npx remotion render build Short$n ../shorts/<topik>-short${n}_9x16.mp4 --gl=swangle --codec=h264 --crf=20 --audio-codec=aac --concurrency=6
```
- Cek loudness film: `ffmpeg -vn -i film.mp4 -af ebur128 -f null -` → target −14 sampai −15 LUFS.
- Bundle ulang setiap kali `public/` (audio, gambar) atau `src/` berubah.
- Root.tsx sudah memuat komposisi Short, jadi satu bundle `build` cukup untuk film dan Shorts. Pola Nabi 01: `render2.sh` = `render.sh` (bundle, thumbnail, film, HP, preview, LUFS) lalu loop 9 Short, semuanya di satu jendela tmux, ditulis ke `render2.log` (`echo "short $n selesai"` tiap Short).
- Revisi visual setelah preview (misalnya menambah Nur) cukup ubah `src/`, bundle ulang, lalu render ulang film dan Shorts. Gambar dan audio tidak perlu dibuat ulang.

## 8. Publikasi
- `publishing/make_srt.py`: isi TITLES (judul bab per segmen) → `.srt` + `chapters.txt`.
- Riset SEO dengan saran pencarian YouTube (tanpa data pribadi):
  ```
  https://suggestqueries.google.com/complete/search?client=firefox&ds=yt&hl=id&gl=id&q=<kata>
  ```
  - Taruh kata kunci utama di depan judul, tambah modifier yang dicari (animasi, kisah, lengkap, nama lain peristiwa), ≤70 karakter.
  - Hindari kata yang hasil pencariannya didominasi topik lain (contoh: "perang parit" penuh Perang Dunia I dan game).
  - Format "… dalam 9 Menit" disukai user.
- Isi `publishing/metadata.md`, lalu `youtube.md` (format ada di `assets/contoh-khandaq/youtube.md`). Isinya:
  - Baris pertama deskripsi memuat kata kunci.
  - Bab, sumber bernomor, dan catatan adab.
  - Kredit SFX **CC BY** (wajib).
  - Tag ≤480 karakter **menurut hitungan YouTube**: tag berspasi dihitung dengan tanda kutip (+2) plus koma. Kalau lebih dari 500, unggahan gagal saat tayang dengan pesan "The request metadata specifies invalid video keywords" (Khandaq: 462 menurut join biasa, 508 menurut YouTube). `repliz.py youtube` sudah mengecek ini.
  - Komentar pertama.
- Shorts: buat `shorts/sN/` berisi symlink `<x>-sN_9x16_v1.mp4` (versi penuh; sejak 23 Nov 2026 `repliz.py video` hanya mengunggah versi penuh dan menolak folder yang isinya hanya `-hp`) dan `caption.md`. Cukup bagian `## YouTube Shorts` (**Judul** + **Deskripsi:**), karena Shorts dari video panjang **hanya diunggah ke YouTube** (permintaan user 22 Nov 2026; TikTok, Instagram, dan Facebook tidak dipakai).
  - Maks 5 hashtag; `#Shorts` di judul ikut terhitung.
  - Arahkan ke judul video panjang.

## 9. Jadwal Repliz (setelah user bilang "jadwalkan")
1. Cek antrean semua halaman `GET /schedule?page=N&limit=100` dan filter akun ID. `repliz.py jadwal` hanya menampilkan 100 jadwal pertama, yang semuanya lama. Pola slot ID: 04:00 / 11:00 / 18:00 WIB.
2. Jalankan simulasi dulu (tanpa `--kirim`), lalu kirim di tmux:
   ```bash
   /usr/bin/python3 -I tools/repliz.py youtube projects/<topik>/publishing --jam 2026-11-22T19:30+07:00 --kirim   # video panjang, YouTube ID saja
   /usr/bin/python3 -I tools/repliz.py video projects/<topik>/shorts/s1 --jam 2026-11-23T18:00+07:00 --kecuali tiktok,instagram,facebook --kirim   # tiap Short, YouTube saja
   ```
   - Video panjang (permintaan user 22 Nov 2026): jam makan malam **18:30 WIB terdekat** setelah film selesai. Selesai pagi/siang → malam itu juga; selesai lewat 18:30 → besok 18:30. Kalau hari itu sudah ada video panjang lain, geser ke 18:30 hari berikutnya (Bani Quraizhah → Sen 23 Nov karena 22 Nov sudah Khandaq). Tidak menunggu akhir pekan.
   - Shorts (aturan user 22 Nov 2026, "rombak sesuai rekomendasimu"): **3 Short per episode, semuanya tayang di minggu yang sama dengan video panjangnya**, kira-kira H+1, H+4, H+7, di slot 18:00 (1 Short per hari). Kalau beberapa episode tayang berdekatan, Short-nya diselang-seling. Contoh 23 Nov–1 Des 2026: Khandaq 23/26/29, Bani Quraizhah 24/27/30, Nabi 01 25/28/1 Des. Slot 04:00 dan 11:00 dibiarkan untuk Short asli (seri BKM).
   - Alasannya: 9 Short per episode membuat antrean 18:00 menumpuk (Short Ep 1 sempat terjadwal 10–18 Des, tiga minggu setelah video panjangnya), formatnya 16:9 di tengah layar HP, dan Short potongan bersaing dengan Short asli. Setelah seminggu, cek di YouTube Studio apakah video panjang mendapat penonton dari sumber "Shorts feed"/"Related video"; kalau hampir nol, usulkan ke user untuk menghentikan Short potongan.
3. Catat semua scheduleId di `publishing/jadwal.md`.
4. Mengubah jadwal yang sudah terkirim: `GET /schedule/<id>`, ubah field, lalu `PUT` balik dengan body yang sama (HTTP 204, ID tetap, media tidak perlu diunggah ulang).
   - **Jadwal berstatus `error` tidak bisa dihidupkan lagi** dengan PUT (status tetap error walaupun field `status` dikirim). Caranya: `GET` jadwal lama, ambil `title, description, topic, type, medias, meta, replies, accountId, additionalInfo`, perbaiki field yang salah, isi `scheduleAt` baru, lalu `POST /schedule`. URL media di Repliz Storage dipakai ulang, jadi video 1 GB tidak perlu diunggah lagi. Respons POST tidak memuat ID; cari ID baru dari daftar jadwal, lalu `repliz.py hapus <id lama>`. (Khandaq 22 Nov 2026: gagal tayang karena tag, dibuat ulang untuk 21:00 malam itu.)
   - Status jadwal: `pending` → `process` (sedang diunggah ke YouTube) → `success`/`error` (+ `errorMessage`). Setelah jam tayang video panjang, pantau statusnya sampai `success`, jangan berhenti di `process`.
   - Kalau slot 18:00 di minggu itu sudah terisi Short episode lain, selang-selingkan; jangan menaruh Short di belakang antrean berminggu-minggu.
   - Shorts bisa dikirim otomatis begitu render-nya selesai: `publishing/kirim_shorts.sh` menunggu baris `short $n selesai` di `render2.log`, lalu menjalankan `repliz.py video shorts/s$n --kecuali tiktok,instagram,facebook --jam <hari ke-n>T18:00+07:00 --kirim` dengan jeda acak 20–45 dtk. Hanya dijalankan setelah user bilang "jadwalkan".
5. Beri tahu user langkah manual di YouTube Studio, dan **kirim datanya langsung ke chat** (permintaan user 22 Nov 2026: "kirim data ini ke chat ini"):
   - File `.srt` tiap video lewat SendUserFile (`display: attach`). Sertakan juga video panjang lain yang tayang dalam 1–2 hari ke depan.
   - Teks komentar pertama dalam blok kode, siap disalin. Repliz sudah memposting komentar itu dari channel, jadi user tinggal menyematkan (titik tiga → Sematkan).
   - Subtitle: Subtitel → Bahasa Indonesia → Unggah file → "Dengan pengaturan waktu".
   - End screen: rentang waktu persis (20 dtk terakhir, misalnya 9:32–9:52). Kiri video yang relevan (episode sebelumnya), kanan "Video terbaru" atau "Paling cocok untuk penonton", subscribe di logo tengah.
   - Playlist: **"Sirah Stickman"** untuk kisah perang/peristiwa (Khandaq, Bani Quraizhah, …), **"Kisah Hidup Nabi ﷺ"** untuk seri kisah hidup Nabi (Ep 1, 2, 3). Sebutkan urutannya.
   - Tabel "Related video" untuk Shorts: tanggal tayang, Short, dan judul video panjang yang dipilih di bagian Video terkait.
   - Kelompokkan per video dan urutkan menurut waktu tayang: yang sudah tayang lebih dulu ("kerjakan sekarang"), lalu yang tayang berikutnya.

## Adab visual (terkunci)
- Kepala bulat polos tanpa wajah untuk **semua** sosok. Emosi lewat pose dan tanda komik.
- Rasulullah ﷺ dan sahabat yang disebut namanya tidak digambar. Gantinya ruang kosong, bayangan (Ali dalam duel), siluet berkerudung gelap (Nu'aim), sudut pandang orang pertama dengan tangan stickman (Hudzaifah), benda, atau cahaya. Malaikat tidak digambar sebagai sosok.
  - Untuk Rasulullah ﷺ (semua usia), utamakan **benda dan jejak**: sandal kecil, jejak kaki di pasir, tongkat gembala bersandar di batu, tempat duduk kosong, tangan orang lain yang terulur ke luar bingkai. Bayi digendong dari belakang, tertutup lengan si penggendong. Jangan pakai bola cahaya/aura **sebagai pengganti sosok** (terkesan mistis). Tapi benda/jejak beliau **diberi cahaya lembut** supaya terlihat (user: "terlalu tidak terlihat kalau sandal saja", 22 Nov 2026): komponen Remotion `Nur`/`NurAt` (kolam cahaya + berkas dari atas + butir cahaya naik), dipasang lewat properti `nur:` di Scene, koordinat dari `scripts/img/grid_sheet.sh` (4 gambar berlabel per lembar, jadi ±30 adegan cukup dicek dalam 8 lembar). Jangan minta cahaya ini di prompt gambar (AI cenderung membuat halo/sosok cahaya); cukup di Remotion.
  - Di narasi, nama beliau **selalu "Nabi Muhammad ﷺ"** (TTS: "Nabi Muhammad shallallahu 'alaihi wa sallam"), tidak pernah "Muhammad" saja. Pengecualian: di dalam ucapan tokoh lain ("Di mana Muhammadku?"), dan saat nama itu sendiri yang diberikan/diartikan ("memberinya nama: \"Muhammad\", artinya ..."). Agar selawat tidak beruntun, penyebutan berikutnya yang berdekatan cukup "ia"/"beliau" (user, 22 Nov 2026). Untuk beliau, hindari kata yang terdengar keras seperti "miskin"; pakai "hidup sederhana" atau "dalam keterbatasan".
- Kode warna:
  - Muslim: ivory
  - Pasukan musuh: crimson + zirah
  - Yahudi: nila, digambar dengan hormat, tanpa karikatur
  - Munafik: abu-cokelat kusam
- Tanpa darah. Tanpa berhala atau simbol agama. **Ka'bah boleh digambar** (user, 22 Nov 2026): kubus batu sederhana sesuai zamannya, dari jauh atau sebagai latar, tanpa Masjidil Haram/menara modern, berhala di sekitarnya tetap tidak digambar. Adegan sensitif (eksekusi dan sejenisnya) ditampilkan simbolik.
- Deskripsi video mencantumkan catatan adab dan "Narasi & humming: AI voice. Ilustrasi: AI". Untuk video panjang, set `isAiGenerated` = true.

## Jebakan yang sudah pernah terjadi
- `npx remotion bundle` menggantung di prompt "Add build to .gitignore?". Selalu `echo n |`.
- Token gcloud kedaluwarsa (401) di tengah batch gambar. Sudah ditangani `gen_nb.py`; ulangi kunci yang gagal saja.
- `afade=t=out:st=0:d=0.001` membuat file sunyi. Setelah memotong audio, cek dengan `volumedetect`.
- Rekaman SFX yang tidak dinormalisasi tak terdengar. Selalu pakai `n-*.wav` dari `sfx_prepare.sh`.
- `k("Mereka")` / `k("Orang")` / `k("hari")` bisa mengenai kata yang lebih awal. Pakai frasa.
- Preview di atas 30 MB gagal dikirim ke user. Kirim versi 480p.
- Video panjang di atas 15 menit butuh channel YouTube terverifikasi (catatan Repliz).
- (Nabi 01, 22 Nov 2026) Untuk kisah masa kecil Nabi ﷺ, model gambar sering **menambah sosok anak** di dekat jejak kaki/sandal, di meja makan, atau sebagai penggembala. Itu akan dibaca penonton sebagai beliau. Periksa setiap contact sheet untuk anak, sosok kecil, atau orang yang duduk di dekat jejak. Hapus dengan `edit_nb.py` ("Remove the small figure ... completely"). Untuk adegan yang penuh orang, lebih aman buat ulang sebagai close-up tangan/benda. 9 dari 81 gambar perlu diedit.
- Model juga kadang memberi wajah/janggut pada orang di latar belakang, menghadapkan wanita ke kamera, atau meniru gaya episode lain (parit/benteng ala Khandaq). Sebutkan larangan eksplisit di prompt (NO trench, NO tower).
- Kata kunci `k()` dan OPENERS: angka ditranskrip sebagai digit ("12", "1,5", "571"), jadi pakai digit. Opener yang juga muncul lebih awal di kalimat lain ("Nama itu" vs "nama itu?") membuat adegan mulai terlalu cepat; pakai frasa 3 kata.
- `Stamp` teks besar butuh fallback `${BANGERS}, ${AMIRI}` agar ﷺ tampil (sudah di template Kit). Hal yang sama berlaku untuk sub dan label seri di `Shorts.tsx` (`${READEX}, ${AMIRI}`, sudah di template).
- `ffmpeg` di dalam `while read ...; do ... done < file` ikut membaca stdin dan merusak loop ("Invalid duration for option ss"). Selalu pakai `ffmpeg -nostdin` di dalam loop.
- Tag YouTube dihitung dengan tanda kutip untuk tag berspasi. Lihat bagian 8; batas aman ≤480.
- (Nabi 02, 22 Nov 2026) Untuk Nabi ﷺ dewasa, model sering **menambah lelaki** yang bisa dibaca sebagai beliau: penerima harta dari Khadijah, pemimpin kafilah yang memegang tali unta, penjual di lapak, lelaki yang berduka di samping lampu, sosok hanif tunggal, orang yang duduk di dekat sandal. 13 dari 86 gambar perlu diedit. Hapus sosoknya, atau ganti satu sosok dengan beberapa sosok kecil dari belakang.
- **Sandal = penanda Nabi ﷺ.** Sandal yang muncul sembarangan di dekat orang lain (pasar, pesta, majelis) membingungkan, jadi hapus lewat edit kalau ada orang di dekatnya. Yang dibiarkan hanya sandal tanpa Nur di adegan umum.
- Menyalin perkakas dari proyek sebelumnya dengan `rsync --exclude 'build'` ikut membuang folder `build` di dalam `node_modules`, sehingga Remotion rusak (`human-signals/build` hilang). Pakai `--exclude '/build'` (berjangkar), atau rsync ulang `node_modules` tanpa exclude.
- `k("Artinya")` mengenai "artinya" yang lebih awal (pencarian tidak peka huruf besar). Keyframe kamera yang waktunya mundur membuat `qa.sh` gagal **diam-diam** untuk segmen itu (kontak.jpg tidak dibuat). Kalau qa.sh tidak mencetak kontak, cek urutan `k()` dan pakai `k("kata", 2)`.
- Transkrip memecah kata berstrip: "Al-Amin" menjadi "Al Amin", "Antarsuku" menjadi "Antar suku". Opener dan `k()` harus mengikuti bentuk transkrip (`k("Amin")`, `"Antar suku"`). Lihat daftar kata di `public/cues/segNN.json`.
- Preview 480p untuk film di atas 10 menit: `-b:v 250k -maxrate 350k -bufsize 700k` supaya tetap di bawah 30 MB (11:24 jadi 26,8 MB).
- (Nabi 03, 23 Nov 2026) `PEOPLE RULE` di `base.py` ("gambar HANYA orang yang disebut di SCENE") mengurangi sosok tambahan, tapi 10 dari 96 gambar tetap perlu diedit. Contohnya: "sajadah kosong" malah diisi putri-putri Nabi ﷺ dan anak laki-laki (terbaca Ali), pria yang shalat di rumah Nabi ﷺ, penuntun unta kafilah (terbaca Abu Bakar), kerumunan mengelilingi sajadah bersandal, dan **tangan siluet di tepi bawah gambar** (terbaca tangan Nabi ﷺ). Kata "empty"/NOMAN di prompt tidak menjamin apa pun; periksa setiap contact sheet. Untuk adegan yang harus kosong tapi penuh orang, buat ulang (pindahkan aslinya ke `pre-edit/`, lalu `gen_nb.py prompts/segNN.py segNN <kunci>`) dengan "NO people anywhere, no mats, no footwear".
- Setelah 429 berulang, `gen_nb.py` memakai model cadangan yang menyimpan **.jpg** 1376×768. Kunci di `edits-N.json` harus memakai `.jpg`; kalau tidak, edit gagal "No such file". `to_remotion.sh` hanya mengonversi `*.png` dan harus dijalankan dari root proyek (dari `img/` ia membuat folder `img/film-remotion/` yang salah).
- Transkrip bisa menghilangkan satu frasa yang sebenarnya terdengar (seg10: "As-Sabiqunal Awwalun"). Cek dulu energi audio (`volumedetect` pada rentang waktunya). Kalau suaranya ada, tidak perlu take baru: pasang cue dengan offset dari kata tetangga (`k("disebut") + 0.35`).
- `Stamp` dengan `k("kata")` yang mengenai kemunculan pertama di awal segmen, ditambah `until` di akhir, membuat stempel menempel di hampir semua adegan (seg09 "LANGSUNG BERIMAN"). Kalau di contact sheet ada stempel yang muncul di banyak baris, pakai `k("kata", 2)`.
- **Storage Repliz ±5 GB**, dan satu video panjang 1–1,2 GB. Kalau `repliz.py` dihentikan saat mengunggah, file berstatus `pending` tertinggal dan tetap memakan kuota. Unggahan berikutnya akan ditolak `HTTP 402 "upgrade to get more storage"`. Lihat `GET /storage/file?page=1&limit=100`, lalu hapus file pending milik sendiri dengan `DELETE /storage/file/<id>`. Jangan menyalurkan output `repliz.py --kirim` lewat filter yang bisa gagal (misalnya grep dengan regex salah), karena scheduleId bisa hilang. Cukup `| tee jadwal.log`.
