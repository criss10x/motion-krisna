# Segmen 02: Kenapa sampai begini
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-buntu": "SCENE: " + HALL + ": " + ELD + " sitting in a frustrated circle, one scratching his head, one throwing up his hands, comic sweat drops and swirl marks of frustration.",
"02-sumpah": "SCENE: " + KAABA + " under a dark stormy sky: " + ELD + " standing in a tight group raising their right hands high in an oath, " + AJ + " in the centre with his fist raised, menacing comic dark aura lines.",
"03-abu-thalib": "SCENE: The walled courtyard of a modest Meccan house: " + AT + " standing on a step and speaking earnestly to " + KIN + " gathered before him, worried comic sweat drop above his head.",
"04-belum-islam": "SCENE: Several men of the family in faded sand-brown robes stepping forward together with fists on their chests, nodding firmly (comic determination lines), " + AT + " watching gratefully with his staff.",
"05-ikatan": "SCENE: Close-up still life: a thick braided rope tied in a strong knot binding a bundle of wooden walking sticks together, leaning against a rough stone wall in warm light. No people.",
"06-masuk-lembah": "SCENE: " + KIN + " with a few women in long robes and full headscarves, all seen from behind, carrying cloth bundles and water skins, walking into the narrow mouth of the rocky ravine; " + AT + " leads them with his staff, also from behind.",
}
