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
cp templates/cues.py templates/gen.py templates/tighten.py templates/tighten2.py templates/gaps.py templates/cut.py templates/splice.py templates/doa.py projects/$T/voice/
cp templates/qa.sh templates/render.sh projects/$T/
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
| `hud.tsx` | `Title`, `Captions` karaoke, `Progress`, `Watermark`, `Pill`, dan `EndCard` (CTA follow 5 dtk, teks tanpa TTS, sejak 29 Nov; versi lama ajakan aplikasi = `EndCardApp`). |
| `hud66.tsx` | `AyatCard`: Arab Amiri dengan sorotan per kata yang sinkron dengan terjemahan. |
| `asr.tsx` | `AsrCard`: kartu QS Al-'Asr 103:3 untuk **setiap** adegan CTA kirim/share (sejak #92). Dua sorotan: "saling menasihati untuk kebenaran" dan "untuk kesabaran". Pakai: `<AsrCard t={t} a={kKirim - 0.1} b={END} y={520} />`. |
| `hud69.tsx` | `Timeline` linimasa dan helper teks `rich`. |
| `hud71.tsx` | `Hook71` (hook per kalimat sejak frame 0), `Counter` (angka naik), `ArabMeaning` (Arab + arti), `Phone71` (CTA kirim ke teman). |
| `scenes68.tsx`, `scenes69.tsx`, `scenes70.tsx` | Pustaka properti dari #68–#70 yang siap dipakai ulang:<br>• #68: `Glow` (dipakai #71), `Beam`, `RainCloud`, `Basket`, `Nile`, `Cave`, `Makkah`, `Mushaf`<br>• #69: `Kaaba`, `MakkahValley`, `ArabiaMap`, `Calendar`, `Stone`, `Torch`, `Tent`, `Book`<br>• #70: `Ocean`, `Bubbles`, `Sub`, `SailShip`, `Desert`, `Prints`, `QMark` |
| `worlds80.tsx`, `worlds81.tsx`, `worlds82.tsx` | **Dunia penuh (wajib sejak #80).** `worlds80` = bahan dasar (`World, Sky, Glow, Puffs, Ridge, peaks, Grass, Flowers, Stars, TreeS, Town, Vignette`) + Kiamat, Mahsyar, taman, jembatan, kebun, malam, fajar. `worlds81` = pendakian dengan beban batu, laut, gunung, rumah, ladang, puncak. `worlds82` = pohon daun rontok (`DosaTree`, `Leaf`, `Shed`), kamar, tungku, wudhu, masjid, saf, salaman, makan, sawah, tobat. |
| `scenes78.tsx`, `scenes80.tsx`, `hud78.tsx` | `PrayBean` + `POSES` (qiyam/rukuk/sujud), `Chip`; `T`, `Pill`, `SV`, `Balon`, warna. Dipakai oleh worlds. |
| `cam.ts`, `util.ts`, `ill.tsx` | Kamera key-frame, `ramp`/`win`/`pulse`/`BACK`/`OUT`/`lerp`, serta font Fredoka & Amiri dan `ShareIcon`. |

## `film/make_timeline.py`

Generator SFX #71: 618 SFX dalam 130 dtk, tanpa musik. Helper `title`, `ladder`, `card`, `pill`, `chip`, `coin`, `stone`, `creak`, `stamp`, `mushaf`, dan `steps` dipasang di waktu `EV` dari `shots/k.txt`. Ganti blok per adegan sesuai topik baru, lalu jalankan `/usr/bin/python3 -I film/make_timeline.py`, `tools/mix.py`, dan loudnorm dua-pass ke −14 LUFS.

## `contoh-dunia82/`: film utuh dengan dunia penuh (#82, 106 dtk, 1.452 SFX)

`Video.tsx` (13 dunia, `Nomor`, `Row` penghitung, `Ayat` kartu doa per kata, `Caps` takarir), `make_timeline.py`, `cues.py` (`OPENERS` indeks kata), `gen.py` (STYLE doa), `script.txt`. Pola termudah untuk video baru: salin `Video.tsx` ke `src/`, tulis `worldsNN.tsx`, ganti isi `<W… />` dan indeks kata `ws(i)`. Indeks kata di file ini milik narasi #82, jadi semuanya harus diganti.
