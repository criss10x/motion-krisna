"""Humming vokal tanpa alat musik (Gemini TTS Puck), 2 take per momen. Dari voice/hum/: /usr/bin/python3 -I gen_hum.py
Pilih take dengan pitch.py (segmen bersuara panjang 2-5 dtk & rentang nada lebar = senandung), olah dengan choir.sh."""
import os, random, subprocess, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "tools"))
import vertex
T = {
 "judul": ("Aaaaaaah... aaaaaaaah... aaaaaaaaaah... ooooooh... aaaaaaaaah... aaaaaaaaaah...",
           "Sing a slow, majestic, solemn wordless melody on 'aah' like the epic opening of an a cappella nasheed: long held notes that rise to a powerful, noble peak, gentle Arabic-style melodic ornaments, deep resonant chest voice. No words, no speaking."),
 "doa": ("Mmmmmmm... mmmmmmmm... mmmmmmmmm... hmmmmmmm... mmmmmmmmm... mmmmmmmm...",
         "Hum very softly with closed lips a slow, sorrowful, prayerful wordless melody, like a quiet a cappella nasheed in a cold dark night: long sustained notes, gentle Arabic ornaments, tender and humble. No words, no speaking."),
 "penutup": ("Ooooooooh... aaaaaaaah... ooooooooh... aaaaaaaaah... ooooooooh... aaaaaaaaah...",
             "Sing a slow, warm, hopeful wordless melody on 'ooh' and 'aah' like the peaceful ending of an a cappella nasheed at sunrise: long held notes, gentle Arabic ornaments, uplifting and grateful. No words, no speaking."),
}
first = True
for k, (txt, st) in T.items():
    for take in (1, 2):
        if not first:
            w = random.randint(20, 55); print(f"  jeda {w}s", flush=True); time.sleep(w)
        first = False
        raw = f"{k}{take}.raw"
        for a in range(3):
            try:
                vertex.speak(txt, raw, vertex.token(), voice="Puck", style=st); break
            except Exception as e:
                print("gagal", e, flush=True); time.sleep(random.randint(30, 70))
        if open(raw, "rb").read(4) == b"RIFF": os.replace(raw, f"{k}{take}.wav")
        else:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, f"{k}{take}.wav"], check=True); os.remove(raw)
        print(k, take, "ok", flush=True)
print("SELESAI")
