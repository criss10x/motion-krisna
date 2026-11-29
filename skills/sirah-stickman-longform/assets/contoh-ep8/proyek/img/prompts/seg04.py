# Segmen 04: Satu paman memilih pergi
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-semua-masuk": "SCENE: Wide shot from behind: elderly men with staffs, men, women in full headscarves and " + BOYS + " all walking into the narrow mouth of " + VALLEY + ", carrying bundles. Everyone seen from behind.",
"02-lahab-pergi": "SCENE: At the mouth of the ravine: " + AL + " striding away toward the town with his nose in the air and his cloak swirling, his back turned on " + KIN + " who stand at the ravine mouth watching him go, comic shock marks.",
"03-hadang": "SCENE: The gate of a busy Meccan market: " + AL + " blocking a caravan of laden camels with his arms spread, wagging a finger at merchants in tan robes who lean in to listen, a heavy gold pouch dangling from his belt.",
"04-harga": "SCENE: A grain stall: a greedy merchant in tan raising his hand high with comic upward arrow-shaped motion lines (no text), a man in a faded sand-brown robe staring at his tiny coin pouch in shock, comic sweat drops.",
"05-tangan-kosong": "SCENE: Dusk in the ravine: a father in an ivory robe seen from behind walking back toward a patched tent with empty hands hanging, " + BOYS + " waiting at the tent entrance, comic tear drops.",
}
