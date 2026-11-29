# Segmen 01: Lembah yang lapar
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-lapar": "SCENE: Close-up at dusk in " + VALLEY + ": " + BOWL + " on cracked dry ground in front of a patched cloth tent, a bare leafless thorn branch above, long cold shadows. No people.",
"02-ibu": "SCENE: Inside the entrance of a patched tent in the ravine at dusk: " + MOTHER + " kneeling and hugging a small boy in a little sand-brown robe (also seen from behind), comic tear drops flying, " + BOWL + " beside them.",
"03-daun": "SCENE: In the ravine: three men in faded sand-brown robes seen from behind reaching up to pick the very last leaves from a scraggly thorny acacia tree; on a flat rock nearby lies a dried, curled piece of animal hide. Comic sweat drops, weary slumped poses.",
"04-lembah": "SCENE: Wide view of " + VALLEY + " at dusk, smoke from one small cooking fire; in the foreground, in front of the simplest little tent, " + SANDAL + " on a flat stone." + NOMAN,
"05-tiga-tahun": "SCENE: The same narrow ravine shown as a time-lapse: the sky split diagonally into a blazing desert sun on one side and a thin crescent moon with stars on the other, comic swirl lines of passing time, the tents faded and patched. No people.",
"06-mundur": "SCENE: Mecca town seen from a hillside on a bright afternoon, " + KAABA + " in the middle of the low flat-roofed houses, big comic rewind swirl lines spiralling in the sky. No people.",
}
