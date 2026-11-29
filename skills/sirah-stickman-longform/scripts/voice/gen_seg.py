"""TTS Puck per segmen longform. Dari projects/<topik>/ (naskah tiap segmen di voice/segNN/script.txt):
  /usr/bin/python3 -I voice/gen_seg.py 02 [take...]   -> voice/seg02/take1.wav + .json
Jeda acak 20-60 dtk antar panggilan."""
import json, os, random, subprocess, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "tools"))
import vertex

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE = "Puck"
BASE = ("Narator film dokumenter sejarah Islam, pria Indonesia, bercerita dengan EMOSI yang hidup dan sinematik, "
        "seperti melanjutkan film yang sama (suara dan karakter konsisten). "
        "Ucapkan 'shallallahu alaihi wa sallam' dengan lembut, hormat, dan agak cepat. ")
TAIL = " Jeda singkat di setiap elipsis. Baca SEMUA kalimat tanpa ada yang terlewat, persis sesuai teks."
# STYLE per segmen: arahan emosi kalimat demi kalimat (kutip frasa kunci dari script.txt). Contoh nyata: assets/contoh-khandaq.
STYLE = {
 "01": "Pembuka yang sendu dan menyentuh. 'Bayangkan rasa lapar yang tidak berhenti' pelan dan berat. 'anak-anak menangis karena lapar' lirih, sedih. 'memakan daun pohon, bahkan kulit hewan yang sudah kering' getir. Nama lembah dijelaskan seperti guru. 'Bukan sebulan. Tiga tahun lamanya.' berhenti sejenak, lalu berat dan mengejutkan. Kalimat terakhir mengajak, penuh rasa ingin tahu.",
 "02": "Bercerita dengan tegang. 'Quraisy kehabisan cara' cepat. Daftar kegagalan tegas. 'bersumpah akan membunuh' dingin dan mengerikan. Abu Thalib hangat, melindungi. 'Tapi mereka tetap datang' kagum. Penjelasan ikatan keluarga seperti guru. Kalimat terakhir mantap.",
 "03": "Gelap dan serius. Darun Nadwah suram. Empat larangan dibaca satu per satu, makin berat, berirama: 'Tidak ada yang boleh…'. 'untuk dibunuh' dingin. 'digantung di dalam Ka'bah, supaya terasa sakral' getir. 'Tahukah kamu?' penasaran, lalu sabda Nabi tentang Khaif Bani Kinanah khidmat.",
 "04": "Sedih dan kecewa. 'Semua, kecuali satu orang' berhenti sejenak. 'paman Nabi sendiri' tidak percaya. Ucapan Abu Lahab 'Naikkan harga…' licik dan sombong. 'Harga pun naik berlipat-lipat' cepat. 'pulang kepada anak-anak mereka dengan tangan kosong' pelan dan pilu.",
 "05": "Hangat dan merenung. Pengorbanan Khadijah kagum. 'Coba pikirkan.' jeda. 'Tahukah kamu?' lembut; sabda Nabi tentang Khadijah penuh haru dan cinta. Abu Lahab datar dan dingin. 'Tapi niatnya berbeda.' tegas. Kalimat terakhir tentang hati dan amal pelan, bijak.",
 "06": "Malam yang menegangkan, berbisik. Abu Thalib waspada. Bagian memindahkan tempat tidur pelan dan rahasia, seperti cerita yang menegangkan. 'tidak akan menemukan beliau di sana' lega. Perbandingan dua paman: 'yang satu menjaga beliau dengan sepenuh hati' hangat, 'yang satu lagi ingin beliau celaka' getir.",
 "07": "Aksi kecil yang tegang. Hakim diam-diam, berbisik. Ucapan Abu Jahal 'Kau mau membawa makanan untuk Bani Hasyim? Kau tidak akan pergi ke mana-mana!' kasar dan membentak. Ucapan Abul Bakhtari 'Itu makanan milik bibinya… Biarkan dia lewat!' marah, membela. Pukulan dibaca cepat, tidak berlebihan. 'Tapi tidak pernah cukup.' pelan dan sedih.",
 "08": "Paling sendu. Pasar dan pedagang diancam cepat. 'Tangisan anak-anak terdengar sampai ke luar lembah' lirih dan pilu. Ucapan Utbah pelan, mengenang. Kisah Sa'd dan kulit unta pelan dan getir; 'Dengan itu ia bertahan tiga hari' berat. 'Tahukah kamu?' lembut; sabda Nabi tentang ujian para nabi menguatkan, khidmat.",
 "09": "Dari gelap menuju harapan. 'masih ada orang yang hatinya belum mati' hangat. Hisyam menggiring unta di malam hari berbisik, penuh kasih. Nama-nama lima orang dibaca jelas satu per satu. Rencana malam hari berbisik, cerdik, sedikit menegangkan.",
 "10": "Klimaks yang ramai. Ucapan Zuhair 'Wahai penduduk Makkah!…' lantang dan berani; 'Demi Allah, aku tidak akan duduk sampai lembaran yang zalim ini dirobek!' menggelegar. Abu Jahal 'Kau dusta!' membentak marah. Zam'ah 'Kau yang lebih dusta!' tegas. Abul Bakhtari dan Muth'im mantap. Abu Jahal 'Ini sudah direncanakan semalam!' panik. 'Orang-orang mulai setuju' lega.",
 "11": "Ajaib dan menakjubkan. 'Allah sudah punya rencana lebih dulu' pelan dan yakin. Rayap kecil seperti cerita ajaib. 'Bismikallahumma, Dengan nama-Mu, ya Allah' sangat pelan, lembut, khidmat. Ucapan Abu Thalib berwibawa dan yakin. 'Ka'bah dibuka.' jeda menegangkan. 'Semuanya persis seperti yang dikatakan Nabi' takjub. 'Ini sihir' sinis. 'pemboikotan akhirnya dicabut' lega dan bahagia.",
 "12": "Penutup yang merenung lalu hangat. 'Coba pikirkan.' jeda. Pertanyaan tentang kebohongan tenang dan bijak. Khadijah penuh haru. Ayat Al-Insyirah 'Karena sesungguhnya bersama kesulitan ada kemudahan…' pelan, khidmat, menenangkan; diulang lebih lembut. Ringkasan tiga hal seperti guru yang hangat. Teaser 'Tapi ujian belum selesai' sendu; 'Tahun Kesedihan' berat dan pelan.",
}
VOCAB = {
 "01": ["Makkah", "Syi'b Abi Thalib", "Abu Thalib", "Nabi Muhammad"],
 "02": ["Quraisy", "Habasyah", "Hamzah", "Umar", "Abu Thalib", "Bani Hasyim", "Bani Muththalib"],
 "03": ["Darun Nadwah", "Bani Hasyim", "Bani Muththalib", "Ka'bah", "Khaif Bani Kinanah", "Quraisy"],
 "04": ["Bani Hasyim", "Abu Lahab", "Quraisy", "Makkah", "Muhammad"],
 "05": ["Abu Thalib", "Khadijah", "Makkah", "Abu Lahab", "Allah"],
 "06": ["Abu Thalib", "Abu Lahab", "Nabi Muhammad"],
 "07": ["Hakim bin Hizam", "Khadijah", "Abu Jahal", "Bani Hasyim", "Quraisy", "Abul Bakhtari"],
 "08": ["Quraisy", "Utbah bin Ghazwan", "Makkah", "Sa'd bin Abi Waqqas"],
 "09": ["Makkah", "Hisyam bin Amr", "Zuhair bin Abi Umayyah", "Muth'im bin Adi", "Abul Bakhtari", "Zam'ah bin Aswad", "Ka'bah"],
 "10": ["Zuhair", "Ka'bah", "Makkah", "Bani Hasyim", "Allah", "Abu Jahal", "Zam'ah", "Abul Bakhtari", "Muth'im", "Hisyam"],
 "11": ["Allah", "Ka'bah", "Bismikallahumma", "Abu Thalib", "Quraisy", "Muth'im"],
 "12": ["Khadijah", "Al-Insyirah", "Allah", "Tahun Kesedihan"],
}
seg = sys.argv[1]
takes = sys.argv[2:] or ["1"]
d = os.path.join(HERE, f"seg{seg}")
text = open(os.path.join(d, "script.txt"), encoding="utf-8").read().strip()
style = BASE + STYLE[seg] + TAIL
for n, take in enumerate(takes):
    if n:
        w = random.randint(20, 60); print(f"  jeda {w}s", flush=True); time.sleep(w)
    for attempt in range(4):
        try:
            bearer = vertex.token()
            raw = os.path.join(d, f"take{take}.raw")
            vertex.speak(text, raw, bearer, voice=VOICE, style=style)
            wav = os.path.join(d, f"take{take}.wav")
            if open(raw, "rb").read(4) == b"RIFF":
                os.replace(raw, wav)
            else:
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, wav], check=True)
                os.remove(raw)
            t, words = vertex.transcribe(wav, vertex.token(), vocabulary=VOCAB[seg])
            json.dump({"text": t, "words": words}, open(os.path.join(d, f"take{take}.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout.strip()
            print(f"seg{seg} take{take}: {dur}s, {len(words)} kata (naskah {len(text.split())})", flush=True)
            break
        except Exception as e:
            w = random.randint(25, 70); print(f"seg{seg} take{take} gagal: {e}; tunggu {w}s", flush=True); time.sleep(w)
