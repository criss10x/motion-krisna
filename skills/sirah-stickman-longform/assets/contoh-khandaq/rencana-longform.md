# Rencana longform Perang Khandaq (target ±9 menit)

## Kenapa sumber 55 menit jadi ±9 menit
| Bagian video sumber | Menit | Kata | Dipakai? |
|---|---|---|---|
| Perang Khandaq | 0–27 | 3.315 | Ya, dipadatkan |
| Pengepungan Bani Quraizhah | 27–31 | 486 | Tidak (ghazwah tersendiri, kandidat episode berikutnya) |
| Bani Musthaliq + haditsul ifki | 31–55 | 3.182 | Tidak (peristiwa lain) |

Inti Khandaq di sumber hanya 27 menit. Isinya banyak dialog dramatisasi yang diulang, pertanyaan retoris, dan ringkasan ganda. Naskah 7 menit memakai ±24% kata sumber; versi 9 menit ±33%.

## Tempo
Segmen 1 = 136 kata → 67 detik (Puck emosional, tempo 1.12), jadi ±2,05 kata/detik.

## Tambahan untuk versi 9 menit (+±290 kata)
| # | Tambahan | Dalil | Masuk segmen |
|---|---|---|---|
| A | Syair para penggali dan jawaban Rasulullah ﷺ: "Ya Allah, tak ada kehidupan kecuali kehidupan akhirat, ampunilah Anshar dan Muhajirin" | Bukhari 2834–2835 | 3 |
| B | Detail duel Ali vs Amr: tantangan Amr, tawaran Ali (masuk Islam atau pulang) | Sirah Ibnu Ishaq (ada di sumber) | 5 |
| C | Doa Rasulullah ﷺ saat Ashar terlewat: "Semoga Allah memenuhi rumah dan kubur mereka dengan api…" | Bukhari 2931, Muslim 627 | 5 |
| D | Sa'd bin Mu'adz terkena panah di urat lengan, lalu berdoa (jembatan ke episode Quraizhah) | Bukhari 4122 | 5 |
| E | Kaum munafik: "Allah dan Rasul-Nya hanya menjanjikan tipu daya", "rumah kami terbuka" | Al-Ahzab 12–13 (ada di sumber) | 6 |
| F | Hudzaifah: rasa dingin kembali begitu ia tiba di perkemahan Muslim | Muslim 1788 (ada di sumber) | 7 |
| G | Doa Rasulullah ﷺ atas Ahzab: "Allahumma munzilal kitab… ihzimil ahzab" | Bukhari 2933, Muslim 1742 | 8 |

## Pembagian segmen
| Seg | Isi | Kata | ±Durasi | Gambar |
|---|---|---|---|---|
| 1 | Hook + asal mula (selesai, gambar Lite) | 136 | 1:07 | 9 |
| 2 | Abu Sufyan tergoda + ide Salman | 94 | 0:46 | 7 |
| 3 | Medan Madinah + menggali, syair, Jabir | 160 | 1:18 | 11 |
| 4 | Batu yang tak mau pecah + musuh terhenti | 88 | 0:43 | 7 |
| 5 | Amr bin Abdu Wudd + Ashar terlewat + doa + Sa'd | 203 | 1:39 | 13 |
| 6 | Pengkhianatan Quraizhah + munafik (Al-Ahzab 10–13) | 131 | 1:04 | 9 |
| 7 | Siasat Nu'aim + malam Hudzaifah | 156 | 1:16 | 11 |
| 8 | Doa Ahzab + angin (Al-Ahzab 9) + penutup | 130 | 1:03 | 9 |
| | **Total** | ±1.100 | **±9:15** | **±76** (67 baru, +9 kalau segmen 1 diulang dengan 2.1) |

## Gambar: Nano Banana 2.1
- Script: `img/gen_nb.py`. Berjalan berurutan (satu per satu), dengan jeda acak 45–110 detik antar-gambar. Kalau kena 429 (kuota), mundur acak 60–150 detik dan makin lama di tiap percobaan.
- Prompt per segmen: `img/prompts/segNN.py` (STYLE + WORLD + S), dengan referensi gaya `style/h2-comic.png`.
- Perkiraan waktu: ±2–3 menit per gambar, jadi ±3–4 jam untuk semuanya. Dicicil per segmen.
- Cek wajah tiap batch. Kalau ada wajah, perbaiki dengan edit yang menunjuk sosok tertentu (`seg01/edit_target.py`).

## Alur per segmen (workflow lama, tidak diubah)
naskah segmen → gambar 2.1 → QA wajah/geografi → TTS Puck (STYLE emosional) → `tighten.py 1.12 0.45` → cues → adegan + efek `Fx.tsx` → SFX → still QA → render segmen.

Penggabungan: satu komposisi Remotion `KhandaqFull` berisi semua segmen berurutan. Satu kali render ±9 menit (±50 menit render), lalu versi HP.

## Adab visual
Nabi ﷺ dan sahabat yang disebut namanya tidak digambar.
- Rasulullah ﷺ memukul batu: kapak dan tiga kilatan cahaya.
- Ali vs Amr: kepulan debu, kilatan pedang, stempel "ALLAHU AKBAR".
- Hudzaifah: sudut pandang orang pertama.
- Sa'd: anak panah melesat, kain berdarah tanpa luka yang vulgar.
- Jabir: periuk dan orang banyak yang makan.
- Ide Salman: diagram parit di atas peta.

## Usulan tambahan (pilih)
1. Bab/timestamp YouTube otomatis dari awal segmen.
2. File subtitle .srt (CC) dari waktu kata. Tidak dibakar ke video, tapi bagus untuk SEO dan aksesibilitas.
3. Kartu dalil di layar ("HR. Bukhari no. …") dan teks Arab ayat Al-Ahzab 9–13 sebagai visual.
4. 8 Shorts 9:16 dari tiap segmen yang mengarah ke video panjang.
5. End screen 20 detik (subscribe + video berikutnya).
6. Suasana audio tanpa alat musik: angin, gumam pasukan, api, drone rendah.
7. Versi Inggris untuk @muslim.levelingup memakai gambar dan efek yang sama.
8. Seri "Sirah Stickman": episode berikutnya Bani Quraizhah, dijembatani lewat kisah Sa'd.
