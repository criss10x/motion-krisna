# Segmen 08: Daun dan kulit kering
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-musim-haji": "SCENE: A crowded Meccan market in the pilgrimage season: a Quraysh leader in ochre with a slate-blue headcloth whispering a threat into a merchant's ear, the merchant clutching his sacks nervously, comic sweat drops.",
"02-borong": "SCENE: Quraysh men in ochre hauling away every sack from a market stall on their shoulders, leaving it bare; a man in a faded sand-brown robe arriving too late with an empty basket, slumping.",
"03-tangis": "SCENE: The mouth of the ravine seen from the town: big comic sound-wave lines rippling out from the ravine; townspeople in ochre robes cover their ears and turn away.",
"04-daun": "SCENE: Close-up: a thorny acacia branch stripped completely bare of leaves, a few torn leaves on a flat rock below, harsh midday sun, heat shimmer. No people.",
"05-kulit": "SCENE: Night: a piece of dried, curled camel hide lying among thorny desert bushes under a bright full moon. No people.",
"06-api": "SCENE: Night close-up: a tiny fire between stones with small pieces of dried hide roasting on a flat stone, two flat grinding stones and a clay cup of water beside it. No people.",
"07-ujian": "SCENE: A strong wind storm sweeping over the ravine at dawn: the patched tents bend and flap hard but stay standing, a small palm sapling bends in the wind without breaking, first light breaking through clouds. No people.",
}
