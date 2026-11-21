# Segmen 1 (contoh kerangka). Kunci = nama file gambar, urut sesuai adegan di naskah.
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD, BEFORE = _b["REF"], _b["STYLE"], _b["WORLD"], _b["BEFORE"]
S = {
    "01-pembuka": "SCENE: Extreme wide shot at dawn ... (satu aksi jelas, siapa di mana, warna sesuai kode, emosi lewat pose + tanda komik).",
    "02-adegan-dua": "SCENE: ...",
}
