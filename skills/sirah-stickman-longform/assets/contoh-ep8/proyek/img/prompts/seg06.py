# Segmen 06: Ranjang yang berpindah
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-waspada": "SCENE: Night at the mouth of the ravine: " + AT + " standing alert holding up an oil lamp and peering out into the darkness toward the town, comic alert lines.",
"02-tempat-tidur": "SCENE: Inside a tent at night lit by one small oil lamp: " + BED + ". Calm, quiet." + NOMAN,
"03-pindah": "SCENE: Late night outside two patched tents in the ravine under the stars: " + AT + " walking quietly away from the tents with a dimmed lamp, finger raised to his lips, glancing back; a faint dotted trail in the sand between the two tents.",
"04-pengintai": "SCENE: Night: a sneaky figure in a dark ochre cloak crouching behind a boulder outside the ravine, peering at the tents, comic swirl marks of confusion above his head (no question marks).",
"05-dua-paman": "SCENE: Split composition, two men back to back: on the left " + AT + " in warm lamp light, one hand raised protectively; on the right " + AL + " in cold blue shadow, arms folded, turning away.",
"06-malam": "SCENE: " + VALLEY + " at night under a sky full of stars, tents quiet and dark, one small lamp glowing at a tent entrance. No people.",
}
