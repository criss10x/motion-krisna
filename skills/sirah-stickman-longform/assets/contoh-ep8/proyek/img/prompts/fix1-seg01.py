# Buat ulang gambar seg01 yang salah (lihat perbaiki-8.md)
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
S = {"05-tiga-tahun": "SCENE: The same narrow rocky ravine with a few patched cloth tents, seen from a high angle at dusk; the sky above is split diagonally: on the left a blazing desert sun, on the right a thin crescent moon with stars; comic swirl lines of passing time circle across the sky. The tents look faded and patched. NO trench, NO ditch, NO fortress, NO walls, NO tools, NO pickaxes. No people."}
