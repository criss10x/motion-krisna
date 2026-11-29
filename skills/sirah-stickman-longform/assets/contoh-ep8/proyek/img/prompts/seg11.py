# Segmen 11: Rayap kecil
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-rayap": "SCENE: Extreme close-up of " + SHEET + " hanging on a plain stone wall in dim light; one tiny pale termite crawls on it, leaving little eaten holes behind. No people.",
"02-habis": "SCENE: Close-up of the same parchment on the stone wall, now eaten almost entirely into tatters and holes, crumbs on the floor; only one small patch at the top remains intact, glowing a soft warm gold (no letters). No people.",
"03-berangkat": "SCENE: " + AT + " striding out of the ravine with determination, staff in hand, followed by a group of young men of his family in sand-brown robes, all seen from behind, heading toward the town.",
"04-tantang": "SCENE: " + KAABA + ": " + AT + " standing tall before " + ELD + " and " + AJ + ", planting his staff and pointing toward the Kaaba, the leaders exchanging nervous glances.",
"05-pintu": "SCENE: The wooden door of the Kaaba swung open, " + ELD + " crowding at the doorway peering inside, huge comic shock marks and jaw-drop poses.",
"06-sihir": "SCENE: " + KAABA + ": " + ELD + " and " + AJ + " turning away scoffing and waving their hands dismissively, comic grumble marks.",
"07-keluar": "SCENE: Morning: the families of the ravine walking out of the narrow mouth into golden sunlight, all seen from behind, " + BOYS + " running ahead, women in full headscarves, elderly men with staffs.",
}
