---
name: muslim-leveling-en
description: "SOP membuat ulang video Muslim Leveling (seri \"Bukan Karangan Manusia\") dalam bahasa Inggris untuk akun YouTube @muslim.levelingup: urutan episode, naskah Inggris yang natural (bukan terjemahan kaku, istilah Islami umum tetap), ayat Saheeh International, TTS Gemini en-US, teks layar Inggris di Remotion, modifikasi sidik digital (latar dibalik + zoom 105% + animasi 103%, transisi zoom-out, grading), musik latar baru yang lebih kecil, SFX tambahan, metadata YouTube, dan jadwal Repliz 2 video/hari (jam penonton Amerika + Inggris). Pakai saat user minta versi Inggris/English, video untuk penonton global/Amerika, akun @muslim.levelingup, atau menyebut muslim-leveling-en."
---

# Muslim Leveling EN: SOP versi bahasa Inggris

Mengubah video Indonesia yang sudah jadi menjadi video bahasa Inggris yang **terasa baru**: suara, teks, musik, SFX, dan susunan visual berbeda. Video Indonesia **tidak pernah diubah**; semua kerja ada di `projects/<topik>/en/`.

Baca juga: `AGENTS.md` (VPS, Vertex, aturan render), skill `gaya-muslim-leveling` (gaya, safe zone, aturan dalil). Contoh lengkap yang sudah tayang: **`projects/raja-lebah/en/`** (komposisi `RajaLebahEN`); bandingkan `en/film-remotion/src/Video.tsx` dengan `film-remotion/src/Video.tsx` untuk melihat setiap perubahan.

## Keputusan user (jangan ditanya ulang)
| Hal | Ketetapan |
|---|---|
| Kanal | **YouTube saja**: `@muslim.levelingup` (nama akun "Muslim Leveling"). Bukan TikTok/IG/FB/Threads. |
| Nama seri | Berbentuk pertanyaan: **`SERIES: COULD A HUMAN WRITE THIS? · N`**, N mulai dari 1 |
| Urutan | Ikuti nomor seri Indonesia, mulai dari yang paling awal (`tools/en_project.py status`). Nomor ganda (mis. dua proyek "17") → tanyakan urutannya ke user. |
| Watermark / end card | "Muslim Leveling" / **"Follow for more"** |
| Suara | Sadachbia, gaya narator dokumenter berbahasa Inggris |
| Bahasa | Natural untuk penutur asli, **bukan** terjemahan kata per kata. Istilah Islami umum tetap: Dunya, Akhirah, Tawakkul, Sabr, Barakah, Sunnah, Tahajjud, Surah, Qur'an. |
| Musik | Lebih kecil dari versi pertama (musik saja ±−24 LUFS, ±10 dB di bawah total), nada berbeda dari versi Indonesia |
| SFX | Banyak, supaya penonton terpaku (v2 Raja Lebah: 62 → 109 SFX) |

## Gerbang persetujuan (wajib)
1. **Draf naskah EN** (`en/naskah-en.md`) → tunjukkan narasi lengkap, lalu **tunggu persetujuan sebelum TTS**. Persetujuan untuk satu episode tidak berlaku untuk episode lain.
   Kecuali user sudah mendelegasikan batch (15 Nov 2026, ditegaskan 4 Des: "kamu saja yang konfirmasi 2x naskahnya"): periksa naskah **dua kali** sendiri (cek 1 makna/dalil/Saheeh vs ID, cek 2 dibaca ulang sebagai penutur asli + transkrip TTS) dan catat keduanya di `naskah-en.md`.
2. **Video jadi** → kirim versi HP via SendUserFile, sebut apa yang belum kamu cek (gerak/suara tidak bisa kamu tonton).
3. **Jadwal** → hanya `--kirim` kalau user minta dijadwalkan.

## Langkah

### 0. Pilih episode & cek sumber
```bash
/usr/bin/python3 -I tools/en_project.py status
```
Kolom `sumber`: `remotion` = bisa langsung; `mp4 saja` (quran-birmingham, romawi-akan-menang) = Video.tsx harus dibangun ulang dari `templates/remotion`; `kosong` = lewati. Kolom `EN`: `-`, `draf`, `narasi`, `video`, `terjadwal`.

### 1. Siapkan folder `en/`
```bash
/usr/bin/python3 -I tools/en_project.py init projects/<topik>
```
Membuat `en/film-remotion/` (salinan tanpa `build`, `node_modules` di-symlink ke target asli; kalau proyek ID tidak punya `node_modules`, dipakai `node_modules` proyek lain yang `package.json`-nya sama persis), `en/voice/gen.py` (dari `templates/gen-en.py`, transkrip en-US), `tighten.py`, `cues.py`, dan `en/film/timeline.id.json` (SFX versi Indonesia, sumber remap).

### 2. Naskah Inggris → `en/naskah-en.md` + `en/voice/script.txt`
Baca `naskah.md`, `voice/script.txt`, dan semua teks di `film-remotion/src/Video.tsx` versi Indonesia.
- **Narasi**: pertahankan beat (hook, fakta, ayat, "to be fair"/jujur, ummi, refrein, CTA), tulis ulang dengan kalimat Inggris alami. Panjang ±220–240 kata untuk ±85 dtk.
- **Ayat**: TTS **tidak** membaca Arab. Format: `In Surah An-Nahl, verse sixty-eight, Allah says: "<terjemahan>"`. Terjemahan **Saheeh International**, cek tiap ayat:
  `curl -s https://quranenc.com/api/v1/translation/aya/english_saheeh/16/68`. Merapikan urutan kata di narasi boleh (catat di naskah); kartu ayat di layar memakai teks asli.
- **Hal yang hilang dalam bahasa Inggris** harus dijelaskan dalam satu kalimat (contoh: perintah berbentuk perempuan → "In Arabic, every one of them is in the feminine form.").
- Shalawat: "Prophet Muhammad, peace be upon him" di narasi, ﷺ di teks.
- Refrein tetap: **"He couldn't read or write… so who taught him?"**; CTA "Save this." + teaser episode berikutnya (judul Inggrisnya). Teaser selalu mengikuti **urutan seri EN**, bukan teaser versi Indonesia: seri ID dulu dibagi per musim ("episode terakhir · 4/4"), seri EN terus bersambung → tulis "Next episode: …" dan kartu "NEXT · EPISODE N+1". Nomor N dihitung dari episode EN yang sudah dibuat (Abu Lahab = EN 3 walau bukan BKM).
- Angka tulis dengan kata atau digit biasa ("two thousand", "394"); hindari singkatan yang ambigu.
- `naskah-en.md` berisi: narasi, ayat (Saheeh, tanggal cek), tabel teks layar ID → EN, rencana modifikasi visual/audio. Lalu **minta persetujuan**.

### 3. TTS + durasi
Isi `VOCAB` (nama yang sulit, maks ±4) dan baris per-video di `STYLE` (`en/voice/gen.py`), lalu dari `projects/<topik>/en/`:
```bash
/usr/bin/python3 -I voice/gen.py                 # take1 + take2
/usr/bin/python3 -I voice/tighten.py take2 1.00 0.7   # sejak Ep 43: tempo 1.00 (tanpa dipercepat)
```
Sadachbia en-US mentah sudah ±2,5–2,8 kata/dtk, dan user menilai narasi ID 2,16 kata/dtk "cepet banget" (3 Des 2026), jadi EN tidak dipercepat lagi; cukup pangkas jeda. Ep 1–42 memakai 1.06.
**Bandingkan transkrip tiap take dengan script.txt** dan pilih take yang bersih (Raja Lebah take1 menyisipkan "seventh second century"). Ulangi satu take: `voice/gen.py 2`.

### 4. Cues
```bash
/usr/bin/python3 -I tools/en_project.py words projects/<topik>   # index:word@detik
```
Di `en/voice/cues.py`: `OPENERS` = kata pembuka tiap adegan (sama jumlahnya dengan adegan ID), `BOUNDS = []`, `FIX` = indeks → ejaan caption (tanda baca, "Prophet", "Him,", kutip “ ”), `EXTRA["ayat"]` = bagian Arab untuk sorotan **yang diwaktukan ke frasa terjemahan Inggrisnya** (bagi rata berurutan sepanjang frasa), `ref` gaya Inggris `An-Nahl 16:68`. Lalu `/usr/bin/python3 -I voice/cues.py`.

### 5. Video.tsx versi EN
**Cara cepat (sejak Ep 12):** tulis `en/edits.py` berisi `N` (nomor episode EN), `K = dict(...)` (detik kata Inggris, nama kunci sama dengan versi ID), `NEXT` (opsional) dan `EDITS = [(lama, baru[, jumlah]), ...]`, lalu
```bash
/usr/bin/python3 -I tools/en_project.py tsx projects/<topik>
```
Alat ini selalu membangun ulang dari Video.tsx Indonesia (aman diulang) dan otomatis: label seri, blok K, `Bg`/`BT` + bungkus baris `<Sky|Stars|Clouds .../>`, refrein, kartu Al-'Ankabut 48 & An-Najm 3–4, SIMPAN, BERIKUTNYA, Download sekarang, transisi zoom-out, grading, nama komposisi `…EN` di Root.tsx. Ia mencetak `TIDAK KENA` (EDITS yang tidak cocok) dan `SISA?` (teks yang masih mirip Indonesia). `SISA?` tidak lengkap: tetap periksa daftar `grep -o 'text="[^"]*"\|label="[^"]*"\|id="[^"]*"…'` dan contact sheet. Proyek yang menghitung K dengan `kw("kata")` saat runtime (mis. Maryam): K tetap ditulis sebagai angka; `export` fungsi `kw`/`kwe` agar tsc tidak protes.
Setelah `remap`, jalankan `tools/en_project.py autosfx projects/<topik>` (whoosh tiap Title, thunk tiap kartu/pill, riser→impact tiap ayat), lalu tambahkan manual: hook, refrein, SFX tema. Proyek tanpa data ayat di cues tidak mendapat drop musik otomatis: isi `bed.drops` di timeline.json.

Semua edit di `en/film-remotion/src/`. Ganti nama komposisi di `Root.tsx` dan nama export → `<Nama>EN`.
1. **K**: ganti **nilai** saja (detik kata Inggris yang setara), **nama kunci tetap** (dipakai `remap`). Kata yang urutannya berubah dalam bahasa Inggris: pilih kata yang maknanya sama.
2. **Semua teks layar** ke Inggris: `Title`, `Pill`, chip, label kartu, hook (`HookLine`), refrein, CTA, teaser, `AyahCard` (`id` = Saheeh, `refT` = `Al-'Ankabut 29:48`), label seri, end card "Follow for more" (proyek ID lama ada yang masih "Download sekarang"; selalu ganti). Tulisan Arab tetap. Cari sisa teks Indonesia:
   `grep -nE ">[^<>{}]*[A-Za-z]{3,}[^<>{}]*<|text=\"|id=\"|refT=" src/Video.tsx`
3. **Adegan ayat**: dulu sorotan Arab ikut bacaan Arab; sekarang ikut terjemahan Inggris. Kalau judul dan sorotan Arab berebut tempat, sembunyikan sorotan di kata kunci berikutnya (pola `hide` di Scene5 Raja Lebah) dan ganti judul dengan `Pill` di dekat objek.
   Pola yang dipakai di Ep 5–11 (proyek ID yang menampilkan bacaan Arab dulu, lalu judul terjemahan): `rec` jangan dipudarkan di kata terjemahan (`K.dan3` dsb. kini = `A1.s`), pindahkan `Sweep` ke **bawah judul** (top ±640–720) dengan latar `rgba(8,10,24,0.62)` + `borderRadius: 28` (Arab di atas awan/objek terang jadi terbaca), dan pill rujukan `until={S[n].end + 0.3}` di bawah sorotan.
   **Jendela waktu yang jadi negatif bikin render error** (`inputRange must be strictly monotonically increasing`): `Pill`/`win()` dengan `until` = kata yang dulu sesudah bacaan Arab, kini sama atau lebih awal dari `at`. Cari `until={K.` dan `win(t, <angka>` di adegan ayat.
   **Angka detik tertulis langsung** (`flashAt(t, [30.4, ...])`, `win(t, 22.9, ...)`) tidak ikut `K`: hitung ulang ke waktu Inggris.
   **Label seri** di proyek yang lebih baru berupa teks langsung di `SeriesLabel` (`SERI: BUKAN KARANGAN MANUSIA · N`), bukan konstanta `SERIES`.
   **CTA ajakan komentar** (mis. Kulit) diganti teaser episode EN berikutnya.
4. **Sidik digital** (salin pola dari `raja-lebah/en`):
   ```tsx
   const BT = 1.03; // animasi latar 103%
   const Bg: React.FC<{ children: React.ReactNode; dy?: number }> = ({ children, dy = 0 }) => (
     <AbsoluteFill style={{ transform: `translateY(${dy}px) scaleX(-1) scale(1.05)` }}>{children}</AbsoluteFill>
   );
   ```
   - Bungkus **lapisan latar** tiap adegan (Sky, Stars, Clouds, Mountain, Valley, HexField, Dust, Rays, Swarm, sarang/objek dekor yang menempel di latar) dengan `<Bg>`, dan beri `t={t * BT}` (juga `pan`/`x` yang memakai `lt`). **Jangan** bungkus teks, kartu, ayat, objek utama yang punya label, atau **diagram berskala/penampang** (mis. penampang gunung + braket km di Gunung Pasak): diagram yang dibalik membuat label dan panah salah arah; cukup beri zoom ringan tanpa flip (`BgZ`).
   - Kalau objek latar yang dibalik menabrak teks, geser dengan `dy` **dan** taruh `<Bg><Sky .../></Bg>` di belakangnya (tanpa itu bagian atas jadi hitam). Overlay gelap penuh layar taruh di luar `Bg`.
   - Matahari/bulan dari `Valley` pindah ke kiri setelah dibalik: turunkan `sun.y` kalau menabrak judul.
   - Transisi adegan di komponen utama: `scale` **1.05 → 1.005** (zoom-out, versi ID zoom-in) dan `rotate` dengan tanda **terbalik**.
   - Grading: overlay `linear-gradient(180deg, rgba(255,150,80,0.10), rgba(90,40,140,0.08))` dengan `mixBlendMode: "soft-light"` di atas adegan, sebelum `Leaks`.
5. QA still (dari `en/film-remotion/`): `npx tsc --noEmit -p .`, `npx remotion bundle --out-dir=build`, still tiap ±2–3 dtk (`--gl=swangle --scale=0.5`) → contact sheet → cek: teks Indonesia tersisa, teks keluar safe zone (y 250–1440, x<940), tabrakan teks vs objek yang dibalik, bagian hitam akibat `dy`, panjang baris Inggris (hook `whiteSpace: nowrap` bisa melebar).

### 5b. Proyek kamera-virtual (`timing.ts`, BKM 23 ke atas)
Tandanya: `film-remotion/src/timing.ts` berisi `makeTiming()`, `Video.tsx` tidak punya `const K = {`, dan SFX dibuat `film/make_timeline.py` dari event `EV`. `tsx` mengenalinya otomatis:
- `K` di `en/edits.py` berisi **ekspresi** `kw()` kata Inggris sebagai string, nama kunci sama dengan ID: `tidak1='kw("wasn", 0)'`, `aku2='kw("i", kw("accord", S3))'`. Kunci yang tidak dipakai di mana pun otomatis diisi 0; `tsx` hanya melapor kunci yang DIPAKAI tapi belum diisi. Nilai bukan-kw (mis. `gagal1: g1`) juga ditulis: `gagal1='g1'`.
- `kw()` mencocokkan **awalan** kata (setelah tanda baca dibuang) dan mengambil kemunculan pertama setelah `after`: hindari kata yang sama muncul lebih awal di adegan itu ("just as fluent" merebut `kw("just")`), dan ingat "he" cocok dengan "heaven". Angka di transkrip ("14", "10", "Mecca") diperbaiki lewat `FIX` di `cues.py` supaya `kw("fourteen")` ketemu.
- `TEDITS = [(lama, baru[, jumlah])]` untuk baris `timing.ts` di luar blok K yang memakai kata Indonesia (mis. `const g1 = kw("gagal", S6)` → `"failed"`).
- Sidik digital: kamera 105% di dalam `cam()` (label/gelembung yang memakai `scr(c, …)` tetap menempel ke dunia), goyang kamera beda fase, Stars/Clouds end card dibalik + 103%, grading sebelum `<Vignette k=`. Dunia **tidak** dibalik: peta/arah kiblat/label dunia akan salah.
- Teks layar di `Video.tsx` lewat `EDITS` seperti biasa; cek juga template literal (`{n}× DITANYA`, `` `BULAN KE-${m}` ``) yang tidak tertangkap `SISA?`, label `<text>` SVG di dunia (peta, botol), `head="…"` InfoCard, dan larik label (`["1 KITAB", …]`).
- Kartu terjemahan yang dibangun dari kata narasi (`TRW` antara dua K) otomatis berbahasa Inggris; teks kartu lain ada di `EXTRA.visual` di `en/voice/cues.py` (ganti `id`/`src` dengan Saheeh).
- Lalu, dari root repo:
  ```bash
  node --experimental-strip-types --no-warnings tools/en_kcheck.mts projects/<topik>   # K yang dipakai tidak boleh terbalik urutannya
  (cd projects/<topik>/en/film-remotion && npx tsc --noEmit -p .)                      # error TS6133 yang juga ada di ID boleh diabaikan
  /usr/bin/python3 -I tools/en_project.py sfx projects/<topik>    # k.txt EN → make_timeline.py ID dijalankan di en/ + bed EN; DROPS = [("qari", "qari_end")] di edits.py
  ```
  `sfx` menggantikan `remap` + `autosfx` (SFX otomatis mengikuti event Inggris). Lanjut `mix.py` + `loudnorm` seperti biasa.
- QA cepat satu browser: `node tools/en_qa.mjs projects/<topik>/en/film-remotion <Nama>EN <outdir> 0.5 t1 t2 …` lalu tile ffmpeg. Judul Inggris lebih panjang sering jadi 3 baris dan menimpa kartu: pendekkan atau kecilkan `size`; judul yang `until`-nya kata sesudahnya (mis. `K.beliau9 + 0.6`) bisa tumpang tindih dengan judul berikut bila kata Inggrisnya rapat: petakan kunci itu ke kata yang lebih awal.
- Versi ID v2 tanpa qari (klaim copyright YouTube): versi EN juga tanpa qari; ayat dibacakan narator dalam terjemahan Saheeh.
- **Toon 2D yang memakai `timing.ts` + K (template #71, pilot `timbangan-khamr/en`, 4 Des 2026):** jalur yang sama. Bedanya: K ditulis sebagai `w(indeks kata EN)` / `we(…)` (indeks dari `tools/en_project.py words`), teks layar tersebar di beberapa file → `FEDITS = {"hud71.tsx": [...], "hud.tsx": [...], "scenes71.tsx": [...]}` (dibangun ulang dari file ID tiap kali), kamera 105% di komponen `Cam` dan arah slide `Layer` dibalik (otomatis), `toLocaleString("id-ID")` → `"en-US"`, end card lama "Download aplikasi" → "Follow". Kunci K yang bernama kata kunci Python (`global`) ditulis `K["global"] = 'w(95)'`.
- Jebakan batch 4 Des (ayat-kursi, badar-319, ikhlas-powerful, unta-diciptakan):
  - `film/make_timeline.py` ID kadang mencari kata Indonesia (`W['Satu,']`, `W['kenal']`): `sfx` menyalinnya sekali ke `en/film/`, lalu ganti kuncinya dengan kata Inggris (dict `W` menyimpan kemunculan TERAKHIR; untuk kemunculan tertentu pakai `c['words'][i]['s']`).
  - Teks hook dengan `<span>` setelah kata (`Ayat <span…>`) kehilangan spasi di render: tulis `The{" "}<span…>`.
  - `cues.py` lama hanya menerima `OPENERS` berupa string (bukan indeks): pakai kata pembuka adegan.
  - `narasi.json` final ID bisa berbeda dari `voice/script.txt` (badar-319 punya kalimat tambahan): selalu baca narasi final (`tools/en_inspect.py` mencetak per adegan).
  - `cam()` bisa berada di `cam.ts` (bukan `Video.tsx`): `tsx` menulis ulang `cam.ts` otomatis.
  - Proyek dialog multi-suara (`voice/gen_multi.py`, mis. ikhlas-dicintai) belum didukung.
  - Label seri ID "Surah (pendek) yang kamu baca tiap shalat · n" → masuk seri EN (preseden surah-alashr = EN 40); seri lain yang bukan argumen kepenulisan (Pola Tersembunyi, unta) → video lepas, label dikosongkan.
- Proyek dengan doa/bacaan Arab TTS yang disisipkan (`doa.py`, sayyidul-istighfar, enam-kalimat-rezeki) **belum** didukung alat.

### 5c. Proyek indeks kata langsung (format C: `T(i)`/`TE(i)`/`E(i)`/`ws(i)`, tanpa `K`; sejak 4 Des 2026)
Tandanya: waktu ditulis sebagai indeks kata ID di mana-mana (`ramp(t, T(57), T(60))`, `ws(144)`, larik data `{ at: 140 }`, `OPS = [33, 38, …]`, `ROWS = [{ a: 24, b: 31 }]`) dan juga di `film/make_timeline.py` (`T=lambda i:W[i]['s']`). Pilot: `kopi-ibadah-malam/en`, lalu cek-shalat (toon `ws`), dosa-jadi-kebaikan, kalimat-orbit (`export const T` di `time.ts`), 30-kebiasaan-nabi.
- `en/edits.py` berisi **`IMAP = {indeks kata ID: indeks kata EN}`** (+ `N`, `EDITS`, `FEDITS`, `DROPS`, opsional `GRADE_AT`, `PYEDITS`). `tsx` mengganti definisi fungsi waktu (`const T = (i: number) => WD[i].s;`, juga `export const`) dengan `ims()`/`ime()` dari `src/imap.ts` yang dibuat otomatis; `sfx` membangun ulang `make_timeline.py` ID dengan peta yang sama (`film/imap.json`). Jadi indeks ID di kode dan larik data **tidak perlu diubah satu per satu**.
- Jangkar otomatis = kata pembuka tiap adegan (ID ↔ EN) + kedua ujung; indeks ID tanpa jangkar diinterpolasi linear. `tsx` melapor jumlah indeks yang diinterpolasi dan **IMAP TERBALIK** (urutan EN berlawanan → ramp/win bisa error): pilih kata EN lain.
- Mengisi IMAP: `tools/en_project.py imaphint projects/<topik>` mencetak tiap indeks literal yang dipakai (kata ID + konteks) dengan tebakan indeks EN (proporsional per adegan) + konteks EN. Tebakan sering meleset satu-dua kata: tulis indeks kata EN yang maknanya sama. **Indeks di larik data tidak terdeteksi** (`OPS`, `ROWS`, `MASUD`, `FR`, `FWD/BWD`, `STEPS`, `items`): baca baris `CEK … T(r.at)` dari `tsx` dan tambahkan indeks itu manual.
- Kode yang mengulang kata EN sendiri butuh fungsi lain dari `imap.ts`: `rws(i)`/`rwe(i)` = waktu kata EN langsung, `ix(i)` = indeks EN (pecahan) dari indeks ID. Contoh: karaoke terjemah ayat `WD.slice(a, b + 1)` → `WD.slice(Math.round(ix(a)), Math.round(ix(b)) + 1)`; pencarian kata isi `let k = op` → `let k = Math.round(ix(op))` lalu `T(HAB[i])` → `rws(HAB[i])`; filter caption `i >= 15` → indeks EN. `tsx` mencetak `CEK` untuk `WD[n]`, `i >= n`, `.slice(n` dan pemanggilan fungsi waktu dengan argumen bukan angka.
- Penghitung yang butuh beberapa kata ID ("sampai tiga kali" → EN hanya "three times"): geser lewat EDITS (`[ws(109) - 0.6, ws(109) - 0.3, ws(110) + 0.1]`).
- Sidik digital tidak otomatis (tidak ada kamera): bungkus lapisan latar dengan `<Bg>` lewat EDITS (mis. `<AbsoluteFill key={i} style={{ opacity: o }}><Bg>`); animasi latar 103% (`t * BT`) hanya bila latar tidak memakai `ramp` berbasis kata (kalau memakai, cukup balik + zoom). Grading masuk sebelum `<Vignette k=`; kalau tidak ada, isi `GRADE_AT` = awal baris sesudah lapisan latar. `tsx` melapor bila belum ada lapisan latar dibalik.
- End card toon: varian follow (`Follow akun ini / untuk belajar Islam setiap hari…`) ada di `hud.tsx` `EndCard`, bukan `EndCardApp`: terjemahkan keduanya lewat FEDITS bila ragu, cek frame terakhir.
- Contoh lokal yang diganti (palindrom "kasur ini rusak" → "never odd or even") kadang membuat latar tidak cocok (kasur rusak): pakai latar adegan lain di larik `SCENES` dan `void <Komponen>;` supaya tsc tidak protes.
- DROPS boleh berisi `"s120"`/`"e159"` = awal/akhir kata ID 120/159 lewat IMAP.
- **Latar yang memuat tulisan** (papan nama, peta Madinah–Armenia, kalender ×1/×2, silsilah, timbangan berlabel; seri toon Perjalanan Al-Qur'an & Rahasia Bahasa) **jangan dibalik**: tulisan jadi terbalik. Cukup `transform: "scale(1.05)"` di lapisan adegan (sidik digital tetap dari bahasa, suara, teks, grading, musik). Cek dulu `grep '<text\|label=' scenes.tsx props*.tsx`.
- **Hook yang menjanjikan durasi** ("In 2 minutes…") → total video termasuk end card wajib ≤ 2:00. Naskah EN biasanya lebih panjang dari ID: ringkas sebelum TTS (target ±280 kata) dan pilih take yang lebih pendek.
- **Kata kunci hook dicek di transkrip tiap take**: transkriber sempat menulis "revealed" untuk "reviewed" dan "5" untuk "two" di satu take, sementara take lain benar → pakai take yang transkripnya benar (difflib script vs transkrip per take).
- Chip/label di larik `items={[{ id: "…", at: T(n) }]}`, `Chips`, `STEP_LABEL`, garis waktu `[["masa Nabi", 140], …]`, dan label komponen latar (`label="…"`) sering lolos dari `SISA?`: selalu cek contact sheet penuh.
- **Transkrip bisa memberi `start > end`** (bahagia-satu-kali: "Hayatan" 68.98–67.86) → muncul `IMAP TERBALIK` palsu di jangkar adegan. Cek `start > end` di `narasi.json` sesudah tighten dan betulkan `start` = akhir kata sebelumnya + 0.08.
- **Kata Arab yang terlewat transkriber** ("SubhanAllah", doa makan) dicari lewat jeda > 1 dtk + `silencedetect`, lalu **disisipkan ke `takeN.json` sebelum `tighten.py`** supaya audionya tidak ikut dipangkas sebagai jeda (sesudah tighten juga bisa, seperti doa sembilan-penghapus, asalkan jedanya tidak terpotong).
- Takarir yang membaca `WD` lewat fungsi waktu (`ws(c[0])`, `ws(k)` di `Caps`) harus memakai `rws()` lewat EDITS, karena `CHUNKS` sudah berindeks kata EN. Karaoke doa `t < WD[i].e` dengan indeks ID → `ime(i)`.
- Proyek dengan peta indeks sendiri (`WD[MAP[i]].s` di time.ts: perahu-tanpa-tukang, dua-puluh-lima-nabi) belum didukung `tsx`: tunda.

### 6. Audio: SFX + musik
```bash
/usr/bin/python3 -I tools/en_project.py remap projects/<topik>
```
Memindah SFX Indonesia ke waktu Inggris (peta K lama → K baru + batas adegan), memasang bed EN (`EN_BED`: bpm 84, akor Dm/A–Bb–F/A–C/G, pad 0.19, groove 0.14, arp 0.1, bright 0.22, duck 0.6) dan drop musik di adegan ayat.

Lalu **tambah SFX penegas** ke `en/film/timeline.json` (Raja Lebah v2 menambah 47):
| Momen | SFX (gain kira-kira) |
|---|---|
| Lingkungan bertema (lebah, laut, angin…) | `bees` (0.03–0.045, `until`, `n`), `blub`/`plip` untuk air, `room` |
| Sebelum kata kunci hook | `riser` 1–1.5 dtk (0.05) → `impact` tepat di kata (0.09) |
| Tiap judul layar berganti | `whoosh` dur 0.5 (0.07) |
| Kartu/catatan muncul | `thunk` (0.06–0.07) |
| Masuk ayat | `riser` pendek → `impact` lembut (0.06), `clink` pitch 1.6 (0.04) |
| Sesuatu hancur/dicoret | `impact` + `glasscrack` (0.07) |
| Cairan/isi naik | `pour` (`until`, start/end, height) |
| Pengungkapan/kilau | `clink` pitch 1.4–2.0 (0.05–0.06), `powerup` |
| Sebelum refrein "so who taught him?" | `riser` (0.04) |
| Teaser episode berikutnya | SFX sesuai tema teaser |

Mix dan normalisasi:
```bash
/usr/bin/python3 -I tools/mix.py --project projects/<topik>/en
/usr/bin/python3 -I tools/en_project.py loudnorm projects/<topik>   # target -14.0 LUFS, peak ≤ -1.0, musik saja ±-24
```

### 7. Render + versi HP
Dari `en/film-remotion/` di tmux (±15 menit), tunggu dengan `while tmux has-session -t =render; do sleep 10; done` (pakai `=`: tanpa itu tmux mencocokkan awalan, jadi `render` juga cocok dengan `render2` dan antrean menunggu dirinya sendiri; untuk render kedua pakai nama sesi yang tidak berawalan sama, mis. `render-b`) di background:
```bash
tmux new-session -d -s render "cd $PWD && npx remotion bundle --out-dir=build > ../render.log 2>&1 && npx remotion render build <Nama>EN ../<topik>-en_9x16_v1.mp4 --gl=swangle --codec=h264 --crf=18 --audio-codec=aac >> ../render.log 2>&1"
cd .. && ffmpeg -i <topik>-en_9x16_v1.mp4 -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart <topik>-en_9x16_v1-hp.mp4
```
Cek durasi, −14 LUFS, beberapa frame dari MP4. Kirim HP mp4 + `caption-en.md` via SendUserFile. Revisi → naikkan versi (`_v2`).

### 8. Metadata YouTube → `en/caption-en.md`
`repliz.py video-en` mengunggah **versi penuh** `en/*_9x16_vN.mp4` (bukan `-hp`, sejak 23 Nov 2026).

Format yang dibaca `repliz.py video-en`:
```
**Title (≤100 chars):**
<judul Inggris yang memancing rasa ingin tahu> #Shorts

**Description:**
<ringkasan fakta, ayat Arab + Saheeh International (Qur'an 16:68–69), poin 🐝🍯🔬, Qur'an 29:48 + refrein, "Series: Could a Human Write This? · Episode N", ajakan follow>

#quran #islam #couldahumanwritethis #muslimleveling

**Tags:** 6–8 frasa dipisah koma
```
**Maks 5 hashtag termasuk `#Shorts` di judul** → deskripsi maks 4 hashtag (selalu ada `#muslimleveling`). `repliz.py` menolak kalau lebih.

### 9. Jadwal Repliz (hanya jika diminta)
**2 video/hari** (permintaan user 2026-11-18): satu slot untuk pasar Amerika, satu untuk pasar Inggris, berjarak jauh. Riset blog vendor (Birdeye, ClickAnalytic, SocialBu; bukan data resmi YouTube), perbarui dengan data YouTube Studio → Analytics → Audience:
| Slot | Waktu lokal | UTC (Repliz menyimpan) | WIB untuk `--jam` |
|---|---|---|---|
| US | 19.00 ET (16.00 PT), prime time sore | 00.00 hari berikutnya | 07.00 hari berikutnya |
| UK | 14.00 GMT (jendela makan siang 12–15; = 09.00 ET) | 14.00 | 21.00 |

Urutan antrean: UK hari D (14.00 UTC) → US hari D (00.00 UTC D+1) → UK D+1 … Jam di atas untuk EST/GMT. **DST**: Amerika 14 Mar – 7 Nov 2027 → slot US 23.00 UTC = 06.00 WIB; Inggris 28 Mar – 31 Okt 2027 → slot UK 13.00 UTC = 20.00 WIB. Cek slot terisi dulu (`repliz.py jadwal` hanya menampilkan 100 pertama; filter akun `@muslim.levelingup`).
Mengubah jam jadwal yang sudah ada **tanpa upload ulang**: `PUT /schedule/<id>` dengan body lengkap (title, description, topic, type, medias, meta, additionalInfo, replies, scheduleAt; tanpa accountId) dari `GET /schedule/<id>`; respons 204, ID tetap.
```bash
/usr/bin/python3 -I tools/repliz.py video-en projects/<topik> --jam 2026-11-17T00:00+07:00          # simulasi
/usr/bin/python3 -I tools/repliz.py video-en projects/<topik> --jam 2026-11-17T00:00+07:00 --kirim  # kirim
```
Catat ID dan jam (ET, UTC, WIB) di `en/naskah-en.md` bagian `## Jadwal Repliz` (dipakai `status`). Salah jadwal: `repliz.py hapus <id>` lalu kirim ulang.

## Jebakan yang sudah terjadi
- `node_modules` proyek lama berupa symlink relatif; `init` mengikuti target aslinya. Jangan `rsync --exclude build` tanpa `/` (ikut menghapus folder `build` di dalam paket).
- Versi Indonesia lama membaca ayat dalam bahasa Arab dan memakai `BOUNDS` manual; versi EN memakai `OPENERS` karena semua kata ada di transkrip.
- `Bg` dengan `dy` tanpa `Sky` di belakangnya → pita hitam di atas.
- Gerbang hashtag menghitung `#Shorts` di judul.
- `tools/mix.py`: pad dulu berhenti di detik 64 (sudah diperbaiki: diulang sepanjang durasi); `bed.chords` dan SFX `bees` tersedia sejak versi EN.
- `tmux has-session -t render` mencocokkan awalan nama, jadi juga cocok dengan `render2`: antrean render kedua menunggu dirinya sendiri dan macet berjam-jam (Laut Gelap, 2026-11-15). Pakai `-t =nama` dan nama sesi yang tidak berawalan sama.
- Draf naskah EN juga ditulis di `en/naskah-en.md` bersama tabel teks layar ID → EN; di pesan persetujuan, sebut penyimpangan dari versi ID (teaser, end card, ayat yang digabung, terjemahan tafsir yang dirapikan) supaya user bisa menolak.
- TTS bisa **melewatkan satu kalimat** (Bahasa Semut: kalimat hook berkutip "language" hilang di dua take; Angin: take 2 melompat dari "Yet the Qur'an" ke kalimat berikutnya). Bandingkan jumlah kata transkrip dengan `wc -w script.txt`; kalau kurang, rapikan kalimatnya (buang kutip) lalu ulang take itu.
- Transkrip memecah kata berstrip jadi dua entri berturut ("pain", "pain-sensing"; "worst", "worst-burned"): di `FIX` isi entri pertama dengan kata lengkap dan entri kedua `""` (caption membuang kata kosong).
- `OPENERS` dicocokkan berurutan dari depan: "To be" ikut cocok dengan "to be felt" di adegan sebelumnya (Kulit). Pakai pembuka yang khas ("To be fair,") dan cek batas adegan hasil `cues.py`.
- Refrein + kartu jawaban An-Najm butuh ±2 dtk sebelum adegan CTA. Kalau jeda setelah "taught him?" < 1,5 dtk, sisipkan hening (Rumah Laba-laba: 1,6 dtk; geser `narasi.json` setelah titik sisip) dan geser batas adegan di `cues.py`.
- Antrean render banyak episode: satu sesi tmux per episode (`ep05`, `ep06`, …), tiap sesi menunggu sesi sebelumnya dengan `-t =epNN`.
- **Kalimat diakhiri elipsis bisa dilewati TTS di semua take** (Kahfi 309: "…and it turns out…" hilang di 4 take). Akhiri kalimat dengan titik/koma; elipsis hanya di tengah kalimat.
- Proyek lama (seri Mukjizat/Angka/Rahasia Bahasa) punya **waktu manual di Video.tsx**: `kw()`/`kwe()` runtime, `ansAt`, `times: [...]`, `until={19.4}`, `ramp(t, 31.2, 32)`, `WORDS.slice(24, 45)`, `INSERT`/`AYATS` berbasis indeks kata di `cues.py`. Cari dengan `grep -nE "(ramp|win|interpolate)\(t, [^)]*\b[1-9][0-9](\.[0-9]+)?\b"` dan petakan ulang ke detik EN; still gagal "inputRange must be strictly monotonically increasing" berarti dua K tertukar karena urutan kata Inggris beda ("vast desert", "iron ring", "rush… like moths") → tukar nilainya.
- `init` sekarang mengosongkan `BOUNDS` manual ID; proyek yang di-init sebelumnya cek `grep "^BOUNDS = \[[0-9]" projects/*/en/voice/cues.py`. `cues.py` sangat lama (Al-Fatihah) tanpa `OPENERS` → isi `BOUNDS` EN manual.
- Varian Neon (`<Background>`) tidak dikenali builder (0 lapisan Bg): bungkus manual `<Bg><Background t={t * BT} /></Bg>`. Komponen `Title` proyek lama tidak mengenal `_`: tambahkan `.replace(/_/g, " ")` atau pakai `*KATA* *KATA*`.
- Font KUFI tidak punya `×` (tampil sebagai titik): pakai kata "TIMES" atau bungkus `×` dengan `fontFamily: READEX`. Format angka ID (`toLocaleString("id-ID")`, `replace(".", ",")`, regex pemisah ribuan ".") → ubah ke format EN.
- Deskripsi YouTube: `#1`/`#2` (mis. "Secret #1") terhitung hashtag oleh `repliz.py` → tulis "Secret 1".
- Video yang bukan soal "siapa penulis Al-Qur'an" (Al-Fatihah, Aamiin, Allahu Akbar) diunggah lepas: tanpa label seri dan tanpa nomor episode.
- Judul 2 baris di atas kartu ayat/perkamen sering menimpa kartu karena teks Inggris lebih panjang: kecilkan `size` (60–70) atau pendekkan teks; cek di contact sheet.
- Jangan janjikan YouTube pasti menganggapnya konten baru; yang paling membedakan adalah bahasa, suara, dan teks.
- **Transkriber en-US melewatkan kata Arab** yang diucapkan TTS ("Bismillah, Ar-Rahman", "laa tahzan", marratain/karratain, hasir, Ba'sun shadid, manafi'; batch 4 Des). Tandanya: jumlah kata transkrip kurang dari script.txt dan ada jeda > 1 dtk di posisi itu. Setelah `tighten.py`, cari jeda di `narasi.json`, pastikan berisi suara (`ffmpeg -ss A -to B -i voice/narasi.wav -af silencedetect=n=-30dB:d=0.06 -f null -`), lalu sisipkan kata ke `narasi.json` dengan start/end dari segmen suara (sisipkan dari indeks terbesar dulu). Baru isi OPENERS/K dari indeks hasil sisipan.
- **Kata homofon di aksen Amerika**: "halve" = "have" (langkah-setan). Pakai kata yang tidak ambigu ("cut the distance in half").
- **Frasa yang sama di dua kalimat berdekatan** membuat TTS melompati satu kalimat (maryam-kurma: "I wish I had died" di kalimat 1 dan 2). Ubah salah satu kalimat ("once said exactly that").
- **Vertex 429 (RESOURCE_EXHAUSTED) sering**: jalankan TTS per take dalam loop retry di background (`for tk in 1 2; do for i in 1..8; do gen.py $tk && break; sleep 75; done; done`), supaya take yang sudah jadi tidak dibuat ulang. Menghentikan loop: pakai PID dari `ps -eo pid,args | awk '/pola-di-escape/ && !/awk/'`; jangan `pkill -f`/`pgrep -f` dengan pola yang juga ada di perintahmu sendiri (shell sendiri ikut terbunuh, exit 144).
- **Topik kembar**: sebelum membuat versi EN, cek `grep -li <kata kunci> projects/*/en/voice/script.txt`. gelombang-internal ditunda karena isinya sama dengan EN #2 laut-gelap (24:40), seperti gunung-akar vs gunung-pasak.
