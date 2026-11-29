# Buat ulang gambar seg08 yang salah (lihat perbaiki-8.md)
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
S = {"07-ujian": "SCENE: A strong wind storm sweeping over the narrow rocky ravine at dawn: the patched cloth tents bend and flap hard but stay standing, a small young palm sapling bends in the wind without breaking, first golden light breaking through the clouds. No sandals, no mats, no Kaaba, no town. No people."}
