# Segmen 09: Lima orang
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-hati": "SCENE: Mecca at night: rows of dark flat-roofed houses, and among them one single window glowing warmly. No people.",
"02-unta-malam": "SCENE: Night under stars: a camel laden with food sacks walking toward the dark mouth of the ravine, its lead rope stretching out of the frame (the man is NOT drawn).",
"03-ketuk": "SCENE: Night in a lane: the long dark shadow of a man knocking on a heavy wooden door is cast on the wall by a lamp; only the shadow is visible, the man himself is out of frame.",
"04-pintu-pintu": "SCENE: A long Meccan lane at night with four different wooden doors in a row, each with a small lamp lit beside it; one long dark shadow of a man stretches along the ground past them. No visible people.",
"05-lima-bayangan": "SCENE: Night at the rocky edge of town near the hill of al-Hajun: one oil lamp on the ground casts five long dark shadows of men on a rough rock wall; the men themselves are out of frame. Conspiratorial mood.",
"06-rencana": "SCENE: Close-up by lamplight on the sand: a small square drawn in the sand with a stick, and five pebbles placed around it at different sides, like a plan. No people.",
}
