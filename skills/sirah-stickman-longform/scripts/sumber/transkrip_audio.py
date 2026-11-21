"""Cadangan riset kalau transkrip manusia (youtube-transcript-api) tidak ada/diblokir: transkrip audio sumber per potongan 10 menit.
1) unduh audio:  /root/.local/ytdlp-venv/bin/yt-dlp -f bestaudio -o sumber/audio.m4a <url>
2) potong:       mkdir -p sumber/chunk && ffmpeg -i sumber/audio.m4a -f segment -segment_time 600 -ar 16000 -ac 1 sumber/chunk/c%03d.wav
3) dari projects/<topik>/: /usr/bin/python3 -I sumber/transkrip_audio.py "Khandaq,Ahzab,Salman"   -> sumber/transkrip_audio.txt
Aman diulang: potongan yang sudah punya .json dilewati."""
import glob, json, os, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "tools"))
import vertex
HERE = os.path.dirname(os.path.abspath(__file__))
VOCAB = tuple(x.strip() for x in (sys.argv[1] if len(sys.argv) > 1 else "").split(",") if x.strip())
files = sorted(glob.glob(os.path.join(HERE, "chunk", "c*.wav")))
for f in files:
    out = f.replace(".wav", ".json")
    if os.path.exists(out):
        continue
    for a in range(10):
        try:
            text, words = vertex.transcribe(f, vertex.token(), vocabulary=VOCAB)
            json.dump({"text": text, "words": words}, open(out, "w"), ensure_ascii=False); print(f, "ok", len(words), flush=True); break
        except Exception as e:
            print(f, "gagal", str(e)[:120], flush=True); time.sleep(20 + 10 * a)
lines = [json.load(open(f.replace(".wav", ".json")))["text"] for f in files if os.path.exists(f.replace(".wav", ".json"))]
open(os.path.join(HERE, "transkrip_audio.txt"), "w", encoding="utf-8").write("\n\n".join(lines))
print("SELESAI", len(lines), "potongan")
