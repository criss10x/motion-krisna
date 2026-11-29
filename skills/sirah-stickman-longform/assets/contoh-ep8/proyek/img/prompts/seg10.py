# Segmen 10: Lembaran ini harus dirobek
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-seruan": "SCENE: " + KAABA + " at midday: a crowd of townspeople in ochre robes; from one spot in the middle of the crowd big comic sound-wave bursts explode outward (no clearly visible speaker); heads turning.",
"02-bentak": "SCENE: " + KAABA + ": " + AJ + " pointing furiously and shouting into the crowd, comic anger veins and steam puffs.",
"03-sahut": "SCENE: " + KAABA + ": a new comic sound-wave burst erupts from a different side of the ochre crowd, heads whipping around toward it, " + AJ + " startled.",
"04-menyusul": "SCENE: High angle over " + KAABA + ": three more comic sound-wave bursts erupt from three different corners of the ochre crowd, people in the middle turning left and right.",
"05-panik": "SCENE: " + AJ + " panicking at the edge of the crowd, waving his arms, big comic sweat drops, looking small as the crowd turns away from him.",
"06-setuju": "SCENE: " + KAABA + " in bright sunlight: the ochre crowd nodding together and raising their hands in agreement, comic sparkle lines.",
}
