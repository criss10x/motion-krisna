# Segmen 05: Dua cara mengeluarkan harta
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-peti": "SCENE: Inside a modest tent: a fine carved wooden chest standing open and almost empty, a few gold bracelets and a necklace laid on a cloth beside it ready to be exchanged, warm lamp light. No people.",
"02-terkaya": "SCENE: Flashback with a warm sepia tint: a long rich trade caravan of camels laden with bales of fine cloth leaving a large stone house in Mecca, camel drivers in tan robes leading them. No women.",
"03-bagi-gandum": "SCENE: In the ravine: an open sack of wheat; several hands in ivory and sand-brown sleeves reach in from the edges of the frame, each receiving a small portion of grain. Only hands and sleeves visible.",
"04-kenang": "SCENE: Night inside a simple house: " + SEAT + ", a small oil lamp burning, and a neatly folded fine woven shawl resting on a chest nearby, a gentle nostalgic mood." + NOMAN,
"05-pundi-lahab": "SCENE: Outside a grain store in town: " + AL + " smugly tossing a fat gold pouch onto a merchant's table, coins spilling, while the merchant locks a heavy door with a big iron padlock.",
"06-timbangan": "SCENE: Close-up still life: an old brass balance scale on a stone ledge; on the left pan a small heap of round bread loaves in warm golden light, on the right pan a heavy iron padlock in cold blue shadow. No people.",
}
