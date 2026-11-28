# Template toon 2D: standar animasi Muslim Leveling (sejak #71, 28 Nov 2026)

Ini kode lengkap video **#71 Timbangan Khamr** (130,7 dtk). User menilai animasinya "Wow bagus banget" dan meminta gaya ini jadi standar. Setiap video baru mulai dari sini, lalu dunia, objek, dan event diganti sesuai topik. Aturan gaya dan kepadatan ada di `skills/gaya-muslim-leveling/SKILL.md`, bagian "Standar animasi #71". Acuan visualnya: `skills/gaya-muslim-leveling/assets/toon71-sheet.jpg`.

## Pakai

```bash
T=<topik>; Id=<PascalCase>
mkdir -p projects/$T/voice projects/$T/film projects/$T/shots
cp -r templates/remotion projects/$T/film-remotion
rm -rf projects/$T/film-remotion/src && cp -r templates/toon2d/src projects/$T/film-remotion/src
cp templates/toon2d/public/* projects/$T/film-remotion/public/
cp templates/toon2d/film/make_timeline.py projects/$T/film/
cp templates/cues.py templates/gen.py templates/tighten.py templates/splice.py projects/$T/voice/
# node_modules: symlink ke basis yang masih utuh (cek dulu dengan readlink), atau npm i
```

Setelah itu ganti `TimbanganKhamr` di `src/Root.tsx` dan `src/Video.tsx` dengan `$Id`. `public/cues.json` milik #71 dibiarkan dulu supaya proyek langsung bisa di-compile. File itu tertimpa saat `voice/cues.py` dijalankan.

## Isi `src/`

| File | Isi |
|---|---|
| `timing.ts` | **Jantung template.** `K` = waktu kata kunci, dari indeks kata `narasi.json`. `EV` = tabel event visual: satu event per frasa atau kata kunci (#71: 121 event untuk narasi 125 dtk). Murni tanpa import, jadi bisa diekspor ke `shots/k.txt` dengan `node --experimental-strip-types skills/kamera-virtual/scripts/k.mts projects/<topik>` untuk SFX. |
| `tm.ts` | Memuat `cues.json`, lalu mengekspor `K`, `EV`, `WORDS`, `STARTS`, dan `END`. |
| `Video.tsx` | Komposisi. Isinya `Layer` (crossfade 0,45 dtk atau slide), `Cam` (zoom/pan ringan per adegan), `Whip` (garis kecepatan), `breathe`, `SStamp` (stempel), dan `Stairs` (tangga tahapan). Satu objek utama, yaitu timbangan, berubah status sepanjang video. |
| `scenes71.tsx` | Pustaka properti topik #71: `Scale` (timbangan dengan koin/batu/miring/sorot), `Jug`, `Azlam`, `RiskGraph`, `BeanGrid`, `Padlock`, `Tasbih`, `BrickWall`, `Curtains`, `MosqueFront`, `Clock`, `MushafIcon`, `Balloon`, `SChip`, `Glint`, `SoftRays`. Untuk topik baru, tulis `scenesNN.tsx` sendiri dengan pola yang sama. |
| `toon.tsx` | Karakter `Bean` tanpa wajah, `House`, `Palm`, `Dome`, `SkyBG`, cahaya `Light` (golden/night/…), `INK`, `inkText`, `FxText`. |
| `env.tsx`, `sky.tsx` | Langit, bintang (lingkaran, bukan bintang berujung), `Rays`, `Vignette`, `Hourglass`. |
| `hud.tsx` | `Title`, `Captions` karaoke, `Progress`, `Watermark`, `Pill`, dan `EndCard` (ajakan aplikasi 5 dtk). |
| `hud66.tsx` | `AyatCard`: Arab Amiri dengan sorotan per kata yang sinkron dengan terjemahan. |
| `hud69.tsx` | `Timeline` linimasa dan helper teks `rich`. |
| `hud71.tsx` | `Hook71` (hook per kalimat sejak frame 0), `Counter` (angka naik), `ArabMeaning` (Arab + arti), `Phone71` (CTA kirim ke teman). |
| `scenes68.tsx`, `scenes69.tsx`, `scenes70.tsx` | Pustaka properti dari #68–#70 yang siap dipakai ulang:<br>• #68: `Glow` (dipakai #71), `Beam`, `RainCloud`, `Basket`, `Nile`, `Cave`, `Makkah`, `Mushaf`<br>• #69: `Kaaba`, `MakkahValley`, `ArabiaMap`, `Calendar`, `Stone`, `Torch`, `Tent`, `Book`<br>• #70: `Ocean`, `Bubbles`, `Sub`, `SailShip`, `Desert`, `Prints`, `QMark` |
| `cam.ts`, `util.ts`, `ill.tsx` | Kamera key-frame, `ramp`/`win`/`pulse`/`BACK`/`OUT`/`lerp`, serta font Fredoka & Amiri dan `ShareIcon`. |

## `film/make_timeline.py`

Generator SFX #71: 618 SFX dalam 130 dtk, tanpa musik. Helper `title`, `ladder`, `card`, `pill`, `chip`, `coin`, `stone`, `creak`, `stamp`, `mushaf`, dan `steps` dipasang di waktu `EV` dari `shots/k.txt`. Ganti blok per adegan sesuai topik baru, lalu jalankan `/usr/bin/python3 -I film/make_timeline.py`, `tools/mix.py`, dan loudnorm dua-pass ke −14 LUFS.
