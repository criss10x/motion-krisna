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
 "01": "Pembuka pelan dan tegang seperti badai mendekat; angka besar diucapkan berat; kalimat judul megah seperti judul film.",
 "02": "...",
}
# VOCAB per segmen: nama/istilah yang sering salah dengar di transkrip (pendek saja, tiap entri membiaskan transkrip).
VOCAB = {
 "01": ["Khandaq", "Ahzab"],
 "02": [],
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
