# Segmen 07: Sekarung gandum
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-gandum": "SCENE: Dawn in a narrow rocky lane leading toward the ravine: a donkey carrying two sacks of wheat, its lead rope stretching out of the frame (the man leading it is NOT drawn), tiptoeing comic stealth lines.",
"02-hadang": "SCENE: The same lane: " + AJ + " jumps out and spreads his arms to block the donkey with the wheat sacks, grabbing the lead rope, which still goes out of frame; comic anger marks.",
"03-abul-bakhtari": "SCENE: The same lane: " + ABK + " striding in and pointing angrily at " + AJ + ", who is still holding the donkey's lead rope; comic steam puffs.",
"04-menolak": "SCENE: " + AJ + " stubbornly stamping his foot with arms folded in front of the donkey, " + ABK + " shaking a fist, comic clash spark between them.",
"05-jatuh": "SCENE: " + AJ + " sitting dazed on the ground in a dust cloud with little comic stars spinning around his head, a large dry camel jawbone lying in the dust nearby; " + ABK + " walking away dusting off his hands. NO blood, no wound.",
"06-selundup": "SCENE: Night: the donkey with one small sack of wheat entering the dark mouth of the ravine, lead rope out of frame; inside, a row of many empty wooden bowls waiting on a rock. No visible people.",
}
