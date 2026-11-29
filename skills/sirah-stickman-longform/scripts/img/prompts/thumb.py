# Thumbnail YouTube Ep8: satu fokus, kontras tinggi, sepertiga kiri kosong untuk teks (teks ditambah di Thumb.tsx).
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
SHEET, VALLEY, BOWL = (_b[k] for k in "SHEET VALLEY BOWL".split())
NOTXT = " Absolutely NO text, NO letters, NO numbers, NO logos anywhere in the image. Very bold thick outlines, saturated high-contrast colours, readable even when tiny."
S = {
    "thumb-a": "SCENE: YouTube thumbnail composition: on the RIGHT HALF, big and close, an old parchment on a dark stone wall eaten into tatters and holes, one big pale termite crawling on it in the foreground, and one small intact patch at the top glowing bright warm gold. The LEFT THIRD is a clean dark wall (negative space). Dramatic, mysterious. NO people." + NOTXT,
    "thumb-b": "SCENE: YouTube thumbnail composition: on the RIGHT HALF, big and close, " + BOWL + " on cracked ground in a narrow rocky ravine at a blood-orange dusk, a bare thorn branch overhead, a thick rope stretched across the ravine mouth behind. The LEFT THIRD is clean dark sky (negative space). Emotional, sad. NO people." + NOTXT,
}
