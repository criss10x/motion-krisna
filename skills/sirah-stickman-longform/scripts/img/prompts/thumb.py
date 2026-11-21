# Thumbnail YouTube (high CTR): satu fokus, kontras tinggi, sepertiga kiri kosong untuk teks besar (teks ditambah di Thumb.tsx, BUKAN oleh model).
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
NOTXT = " Absolutely NO text, NO letters, NO numbers, NO logos anywhere in the image. Very bold thick outlines, saturated high-contrast colours, readable even when tiny."
S = {
    "thumb-a": "SCENE: YouTube thumbnail composition, dramatic low angle. On the RIGHT HALF: <satu momen paling dramatis, satu fokus besar>. "
               "The LEFT THIRD of the frame is mostly calm empty sky and dark ground (clean negative space). Strong rim light, deep shadows, cinematic." + NOTXT,
    "thumb-b": "SCENE: <alternatif untuk Test & Compare>. The LEFT THIRD is clean negative space." + NOTXT,
}
