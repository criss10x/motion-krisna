# Audit workflow Perang Khandaq (20–21 Nov 2026)

Audit ini dicek satu per satu dari isi `projects/khandaq-longform/` dan hasil akhir (`khandaq-full_16x9_v2.mp4`, 8:50, terjadwal 22 Nov 19:30 WIB). Tujuannya agar skill hanya berisi langkah yang terbukti dipakai.

Keterangan: ✅ dipakai di hasil akhir · ❌ dicoba lalu ditinggalkan · ➖ tidak dikerjakan.

## 1. Riset & naskah
| Langkah | Status | Catatan |
|---|---|---|
| Transkrip video sumber via `youtube-transcript-api` (transkrip manusia, `--languages id --exclude-generated`) | ✅ | `sumber/transkrip_id_manual.txt`; venv `/root/.local/ytdlp-venv` |
| Transkrip audio per potongan 10 menit (`vertex.transcribe`) | ✅ (cadangan) | `transkrip2.py` (berurutan, bisa diulang) dipakai; `transkrip.py` paralel ditinggalkan karena sering gagal |
| `naskah-lengkap.md` → `rencana-longform.md` (hitung durasi) → `naskah-9menit.md` (8 segmen + catatan dalil) | ✅ | User minta >8 menit (mid-roll); disetujui sebelum TTS |
| Teks Arab ayat dari `api.alquran.cloud` (`quran-simple`) | ✅ | Tidak pernah diketik dari ingatan |

## 2. Gaya & gambar
| Langkah | Status | Catatan |
|---|---|---|
| Gaya **H** komik, kepala bulat tanpa wajah (`style/h2-comic.png` sebagai referensi) | ✅ | Gaya G sinematik 2D, gaya B, dan versi bermata/mulut ditolak user |
| `gemini-nano-banana-2.1`, 2K, berurutan, jeda acak 45–110 dtk (`gen_nb.py`) | ✅ | 74 gambar, 0 Lite. Cadangan Lite tetap ada di skrip, tidak terpakai |
| `gemini-3.1-flash-lite-image` (Lite, 1K) | ❌ | Dipakai di segmen 1 v1, lalu diganti 2.1 (sering menggambar wajah) |
| Prompt per segmen `img/prompts/segNN.py` (STYLE + WORLD + kode warna + adab) | ✅ | → `scripts/img/prompts/base.py` |
| Contact sheet `kontak.sh` + edit terarah `edit_nb.py` (`edits-N.json`, asli ke `pre-edit/`) | ✅ | Edit menyebut sosok tertentu berhasil; edit umum "hapus semua wajah" gagal |
| Konversi PNG → JPG 2560 px (`public/img/segNN/`) | ✅ | |

## 3. Suara
| Langkah | Status | Catatan |
|---|---|---|
| Gemini TTS **Puck**, STYLE emosional per segmen (`voice/gen_seg.py`) | ✅ | ﷺ ditulis lengkap "shallallahu 'alaihi wa sallam" |
| Cek transkrip tiap take (baris "beda" dari `cues_seg.py`) | ✅ | Menangkap seg08 take1 yang melewatkan kata "Ahzab" → take2 |
| `tighten.py take 1.08 0.5` (seg 2–8) | ✅ | 1.12 hanya menghasilkan ±8:10 (terlalu mepet 8 menit) |
| `tighten.py take 1.12 0.45` (seg 1, dari v1) | ✅ (warisan) | Selisih tempo tidak terasa |
| `cues_seg.py` (OPENERS + perbaikan transkrip otomatis via difflib) | ✅ | |
| `voice/gen.py` + `cues.py` lama (template 9:16) | ❌ | Hanya untuk segmen 1 v1 |

## 4. Visual Remotion
| Langkah | Status | Catatan |
|---|---|---|
| `Kit.tsx` (SegmentFrame, Shot/kamera, Stamp, Quote, DalilCard, RefTag, ChapterTag, ArrowRain, `k()`) + `Fx.tsx` | ✅ | |
| `SegNN.tsx` per segmen, `Segments.tsx`, `Full.tsx` (Series), `EndScreen.tsx` | ✅ | |
| `Video.tsx` (KhandaqSeg01 v1/v2) | ❌ | Diganti `Seg01.tsx` dengan gambar 2.1 dan koordinat yang disetel ulang |
| Subtitle karaoke di layar | ❌ | User: "tidak usah pakai subtitle" → CC .srt terpisah |
| Watermark logo + "Muslim Leveling" | ✅ | |
| Gambar ber-grid (`drawgrid`) untuk koordinat efek | ✅ | |
| QA `qa.sh NN` (still awal/tengah/akhir tiap adegan → contact sheet) | ✅ | Menangkap: teks crimson tenggelam, ﷺ tidak tampil (Readex), tumpang tindih |

## 5. Audio
| Langkah | Status | Catatan |
|---|---|---|
| SFX v1 (`make_timeline.py`, `make_seg.v1.py`): gain kecil × SCALE | ❌ | Rekaman ±40 dB di bawah narasi (nyaris tak terdengar) |
| Normalisasi SFX (`n-*.wav`) + `make_seg.py` v2 (dB relatif narasi + ducking) | ✅ | User minta SFX per adegan (derap, ringkik, dll.) |
| Ringkikan kuda Wikimedia Commons (PD + CC BY 4.0 makalah PLOS ONE/Sci Rep) | ✅ | Kredit wajib di deskripsi |
| Skor suara tanpa melodi: `wind`, `rumble`, `heartbeat` (tools/mix.py) | ✅ | User memilih "Kombinasi" |
| Humming vokal TTS (`gen_hum.py` → `pitch.py` → `choir.sh`) di 3 momen | ✅ | Judul, doa, penutup |
| Bed musik `pad/groove` bawaan mix.py (`audio.wav`) | ❌ | Ada alat musik; yang dipakai `audio-nomusic` |
| Lyria / musik AI | ➖ | Tidak dicoba (risiko ada instrumen) |
| QA rasio `MIX_STEMS=1` + `ratio.py` | ✅ | SFX rata-rata 11–20 dB di bawah narasi |

## 6. Render & kemasan
| Langkah | Status | Catatan |
|---|---|---|
| `echo n \| npx remotion bundle` (hindari prompt .gitignore yang menggantung) | ✅ | |
| Render `Full` di tmux, `--gl=swangle --crf=18 --concurrency=6` | ✅ | ±55 menit untuk 8:50 |
| Versi HP (crf 26) + preview 480p (<30 MB untuk dikirim ke user) | ✅ | Preview 720p 68 MB gagal terkirim (batas 30 MB) |
| Thumbnail: gambar 2.1 tanpa teks + teks Bangers di `Thumb.tsx` (A/B) | ✅ | A dipilih |
| 8 Shorts 9:16 (`Shorts.tsx`: video 16:9 di tengah, hook atas, CTA akhir) | ✅ | Satu per segmen |
| `make_srt.py` (CC + bab YouTube) | ✅ | |
| `metadata.md` + riset SEO (saran pencarian YouTube) | ✅ | Judul: "Perang Khandaq dalam 9 Menit \| Kisah Lengkap Animasi Perang Ahzab" |
| Versi Inggris | ➖ | User: "tidak usah jadi versi inggris" |
| Teks Threads | ➖ | Butuh persetujuan draf (belum diminta) |

## 7. Jadwal
| Langkah | Status | Catatan |
|---|---|---|
| Cek antrean Repliz akun ID (semua halaman) | ✅ | Pola slot ID 04:00 / 11:00 / 18:00 WIB |
| `repliz.py youtube publishing` (video panjang, thumbnail kustom, AI flag, komentar pertama) | ✅ | Min 19:30 WIB |
| `repliz.py video shorts/sN` (4 platform), 1/hari 18:00 WIB setelah video panjang | ✅ | |
| Ubah jadwal terkirim: GET lalu `PUT /schedule/<id>` | ✅ | Dipakai untuk ganti judul SEO |
| Langkah manual YouTube Studio (pin komentar, .srt, end screen, Related video Shorts) | ✅ (dicatat) | `publishing/jadwal.md` |

## Referensi yang tidak dijadikan skill aktif
`/root/referensi/stickman-video-director` (repo kaomei) hanya diambil pustaka SFX CC0/CC BY dan ide thumbnail high-CTR. Workflow-nya tidak dipasang sebagai skill (keputusan user).
