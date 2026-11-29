# Segmen 03: Lembaran perjanjian
import os, runpy
_b = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), "base.py"))
REF, STYLE, WORLD = _b["REF"], _b["STYLE"], _b["WORLD"]
AT, AL, AJ, ABK, ELD, KIN, BOYS, MOTHER, SANDAL, SEAT, BED, VALLEY, SHEET, KAABA, INSIDE, HALL, BOWL, NOMAN = (_b[k] for k in "AT AL AJ ABK ELD KIN BOYS MOTHER SANDAL SEAT BED VALLEY SHEET KAABA INSIDE HALL BOWL NOMAN".split())
S = {
"01-darun-nadwah": "SCENE: " + HALL + " at night: " + ELD + " and " + AJ + " leaning in around a low table on which lies a blank parchment sheet, oil lamps throwing sinister long shadows.",
"02-jual-beli": "SCENE: A Meccan market stall with sacks of grain: a merchant in ochre turns his back and folds his arms, refusing; a man in a faded sand-brown robe holds out a few coins, shoulders drooping, comic sweat drop.",
"03-tidak-bicara": "SCENE: A narrow Meccan lane: a group of townspeople in ochre robes turn their backs and walk away from two men in sand-brown robes; a wooden door is being slammed shut with comic action lines.",
"04-tulis": "SCENE: Close-up by lamplight: a hand in an ochre sleeve writing with a reed pen on " + SHEET + ", an ink pot beside it. Only the hand and sleeve are visible.",
"05-gantung": "SCENE: " + INSIDE + ": " + SHEET + " hung on the stone wall with a cord, " + ELD + " standing back admiring it with smug folded arms.",
"06-khaif": "SCENE: Years later: a wide rocky valley outside Mecca at dusk, the valley of Khayf Bani Kinana, a few plain white travel tents in the distance and a kneeling camel with an empty saddle; " + SANDAL + " on the sand by the nearest tent entrance." + NOMAN,
}
