# Segmen 12: Bersama kesulitan ada kemudahan
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-pikir": "SCENE: The empty ravine after the siege at morning: tents taken down, ashes of an old fire, a single oil lamp still burning on a rock. No people.",
"02-peti": "SCENE: Close-up: an empty carved wooden chest, its lid open, beside a small oil lamp still burning steadily and a neatly folded fine shawl. No people.",
"03-tunas": "SCENE: Sunrise over the bare mountains of Mecca, golden rays; in the foreground a small bright green sprout growing out of cracked dry earth. No people.",
"04-kabah-senja": "SCENE: " + KAABA + " at golden sunset with an orange sky and birds. No people.",
"05-tali-putus": "SCENE: The mouth of the ravine in morning light: a thick old rope that once stretched across it now lies cut in two on the ground. No people.",
"06-teaser": "SCENE: A simple house at night: an empty sleeping mat with a rumpled wool blanket, a small oil lamp beside it almost going out, its flame flickering low, a sad quiet mood. No people.",
}
