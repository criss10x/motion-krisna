---
name: sirah-stickman-longform
description: "Workflow video YouTube PANJANG 16:9 (8–10 menit, di atas 8 menit untuk mid-roll) seri \"Sirah Stickman\" Muslim Leveling: kisah sirah/sejarah Islam (perang, peristiwa, kisah sahabat) bergaya komik stickman tanpa wajah. Isinya: naskah 8 segmen berdalil bernomor; gambar Nano Banana 2.1 dengan jeda acak; suara Gemini TTS Puck emosional; Remotion per segmen (kamera mengikuti kata, efek, stempel, kutipan, kartu ayat Arab, label bab, watermark); SFX rekaman asli per adegan plus skor suara tanpa melodi dan humming vokal (tanpa alat musik); end screen, thumbnail A/B, CC .srt, bab YouTube, riset judul SEO; 8 Shorts turunan 9:16; jadwal Repliz. Dibuat dari Perang Khandaq (21 Nov 2026). Pakai skill ini setiap kali user minta video panjang/longform, episode Sirah Stickman berikutnya (Bani Quraizhah, Badar, Uhud, Hudaibiyah, Fathu Makkah, dll.), kisah sejarah Islam 9 menit, \"seperti video Khandaq\", atau memanggil sirah-stickman-longform, walaupun tidak menyebut nama skill."
---

# Sirah Stickman Longform

Skill ini mencatat workflow yang **benar-benar dipakai** untuk *Perang Khandaq*. Hasilnya: film 8:50, −14,8 LUFS, terjadwal 22 Nov 2026 19:30 WIB, plus 8 Shorts. Langkah yang dicoba lalu ditinggalkan ada di `references/audit-khandaq.md`; jangan dipakai lagi.

- Aturan dalil umum (dalil shahih bernomor, ayat tanpa bacaan Arab di TTS, maks 5 hashtag) tetap dari `gaya-muslim-leveling` dan `AGENTS.md`.
- Contoh nyata ada di `assets/contoh-khandaq/`:
  - `naskah-9menit.md`, `rencana-longform.md`
  - `Seg01/04/08.tsx`, `make_seg_khandaq.py`, `prompts-seg01/02.py`
  - `metadata.md`, `youtube.md`, `caption-short5.md`, `sfx-CREDITS.md`
  - gambar acuan: `kontak-film.jpg`, `thumb-a.jpg`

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
- `voice/segNN/script.txt`: tulis ﷺ lengkap ("shallallahu 'alaihi wa sallam"). Ayat hanya terjemahan ("Dalam surat Al-Ahzab ayat sembilan, Allah berfirman: ...").
- Isi `STYLE`/`VOCAB` di `voice/gen_seg.py`. STYLE = arahan emosi per frasa kunci; contoh di `assets/contoh-khandaq`.
- Jalankan `/usr/bin/python3 -I voice/gen_seg.py NN [take]` di tmux dengan jeda acak.
- Lalu: `cd voice/segNN && /usr/bin/python3 -I tighten.py take1 1.08 0.5 && cd ../..`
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
- Shorts: satu per segmen. Isi `SHORTS`/`SERIES` di `Shorts.tsx` (hook 2 baris + sub + latar gambar kunci). Video 16:9 diletakkan di tengah, dengan CTA "Kisah lengkapnya" 2,5 dtk di akhir.

## 7. Render (tmux)
```bash
echo n | npx remotion bundle --out-dir=build && echo n | npx remotion bundle --out-dir=build-shorts
npx remotion render build Full ../<topik>_16x9_v1.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac --concurrency=6   # ±55 mnt / 9 mnt
ffmpeg -i <topik>_16x9_v1.mp4 -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart <topik>_16x9_v1-hp.mp4
ffmpeg -i <topik>_16x9_v1.mp4 -vf scale=854:480 -c:v libx264 -b:v 330k -maxrate 450k -bufsize 900k -c:a aac -b:a 64k -ac 1 -movflags +faststart <topik>_preview-480p.mp4   # <30 MB untuk SendUserFile
for n in 1..8: npx remotion render build-shorts Short$n ../shorts/<topik>-short${n}_9x16.mp4 --gl=swangle --codec=h264 --crf=20 --audio-codec=aac --concurrency=6
```
- Cek loudness film: `ffmpeg -vn -i film.mp4 -af ebur128 -f null -` → target −14 sampai −15 LUFS.
- Bundle ulang setiap kali `public/` (audio, gambar) atau `src/` berubah.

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
  - Tag ≤500 karakter.
  - Komentar pertama.
- Shorts: buat `shorts/sN/` berisi symlink `<x>-sN_9x16_v1-hp.mp4` dan `caption.md` (## TikTok / ## Instagram Reels / ## YouTube Shorts **Judul** + **Deskripsi:** / ## Facebook).
  - Maks 5 hashtag; `#Shorts` di judul ikut terhitung.
  - Arahkan ke judul video panjang.

## 9. Jadwal Repliz (setelah user bilang "jadwalkan")
1. Cek antrean semua halaman `GET /schedule?page=N&limit=100` dan filter akun ID. `repliz.py jadwal` hanya menampilkan 100 jadwal pertama, yang semuanya lama. Pola slot ID: 04:00 / 11:00 / 18:00 WIB.
2. Jalankan simulasi dulu (tanpa `--kirim`), lalu kirim di tmux:
   ```bash
   /usr/bin/python3 -I tools/repliz.py youtube projects/<topik>/publishing --jam 2026-11-22T19:30+07:00 --kirim   # video panjang, YouTube ID saja
   /usr/bin/python3 -I tools/repliz.py video projects/<topik>/shorts/s1 --jam 2026-11-23T18:00+07:00 --kirim       # tiap Short, 4 platform
   ```
   - Video panjang: malam akhir pekan selepas Isya (19:30 WIB).
   - Shorts: 1 per hari di slot 18:00 **setelah** video panjang tayang. Slot 04:00 dan 11:00 dibiarkan untuk konten lain.
3. Catat semua scheduleId di `publishing/jadwal.md`.
4. Mengubah jadwal yang sudah terkirim: `GET /schedule/<id>`, ubah field, lalu `PUT` balik dengan body yang sama (HTTP 204, ID tetap, media tidak perlu diunggah ulang).
5. Beri tahu user langkah manual di YouTube Studio:
   - sematkan komentar pertama
   - unggah `.srt`
   - pasang end screen
   - set "Related video" tiap Short ke video panjang

## Adab visual (terkunci)
- Kepala bulat polos tanpa wajah untuk **semua** sosok. Emosi lewat pose dan tanda komik.
- Rasulullah ﷺ dan sahabat yang disebut namanya tidak digambar. Gantinya ruang kosong, bayangan (Ali dalam duel), siluet berkerudung gelap (Nu'aim), sudut pandang orang pertama dengan tangan stickman (Hudzaifah), benda, atau cahaya. Malaikat tidak digambar sebagai sosok.
- Kode warna:
  - Muslim: ivory
  - Pasukan musuh: crimson + zirah
  - Yahudi: nila, digambar dengan hormat, tanpa karikatur
  - Munafik: abu-cokelat kusam
- Tanpa darah. Tanpa berhala, Ka'bah, atau simbol agama. Adegan sensitif (eksekusi dan sejenisnya) ditampilkan simbolik.
- Deskripsi video mencantumkan catatan adab dan "Narasi & humming: AI voice. Ilustrasi: AI". Untuk video panjang, set `isAiGenerated` = true.

## Jebakan yang sudah pernah terjadi
- `npx remotion bundle` menggantung di prompt "Add build to .gitignore?". Selalu `echo n |`.
- Token gcloud kedaluwarsa (401) di tengah batch gambar. Sudah ditangani `gen_nb.py`; ulangi kunci yang gagal saja.
- `afade=t=out:st=0:d=0.001` membuat file sunyi. Setelah memotong audio, cek dengan `volumedetect`.
- Rekaman SFX yang tidak dinormalisasi tak terdengar. Selalu pakai `n-*.wav` dari `sfx_prepare.sh`.
- `k("Mereka")` / `k("Orang")` / `k("hari")` bisa mengenai kata yang lebih awal. Pakai frasa.
- Preview di atas 30 MB gagal dikirim ke user. Kirim versi 480p.
- Video panjang di atas 15 menit butuh channel YouTube terverifikasi (catatan Repliz).
