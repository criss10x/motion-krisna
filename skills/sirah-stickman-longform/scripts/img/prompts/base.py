# Dasar prompt gambar Sirah Stickman (gaya H komik tanpa wajah). Tiap segNN.py mengimpor file ini lalu menambah S = {kunci: adegan}.
# Ganti SETTING dan KODE WARNA per episode; aturan adab di ADAB jangan dihapus.
REF = "style/gaya-h.jpg"   # salin dari skill: assets/gaya-h-referensi.jpg
STYLE = ("Match the attached image's art style exactly: bold comic-book stickman cartoon, heavy black ink outlines, halftone dot shading, "
         "saturated punchy colours, dynamic camera angles. "
         "Characters: stickmen whose heads are PLAIN blank round circles with ZERO facial features (no eyes, no mouth, no eyebrows) on anyone. "
         "Emotion is shown ONLY by exaggerated body language plus cartoon effect marks (sweat drops, effort lines, motion/speed lines, dust puffs, "
         "impact bursts, trembling lines, swirl marks). Every character has a complete body. ")
# --- GANTI per episode ---
SETTING = ("Setting: Medina, Arabia, 627 CE, winter. Geography: a palm-grove oasis town of flat-roofed mud-brick houses; fields of jagged BLACK "
           "volcanic basalt lava rock (harrah) flank the town on east and west; Mount Uhud is a big reddish mountain far to the north. ")
COLOURS = ("LOCKED COLOUR CODE: Muslims wear plain off-white / ivory robes (izar and rida, simple wrapped headcloths, 7th-century Hijaz, "
           "no Ottoman turbans); the enemy army wears deep crimson cloaks over dark chainmail with simple rounded iron helmets or headcloths "
           "(no Roman crests), spears, round shields, crimson banners; Jewish tribesmen wear deep indigo-blue garments, depicted respectfully "
           "as dignified people, no caricature; hypocrites (munafiq) wear drab grey-brown robes. ")
# --- jangan dihapus ---
ADAB = ("The Prophet Muhammad and named companions are NEVER drawn as figures (show them only as an empty space, a shadow, a light, "
        "an object, or a first-person view of plain stickman hands). No angels as figures. NO BLOOD OR GORE. No idols, no Kaaba, no religious "
        "symbols drawn. Named historical people are never shown as identifiable individuals. No single figure singled out as a leader, no halos, "
        "NO text, NO letters, NO numbers, NO question marks, NO speech bubbles, no watermark. 16:9 widescreen. ")
WORLD = SETTING + COLOURS + ADAB
# Potongan yang sering perlu ditambahkan ke adegan:
BEFORE = "BEFORE the enemy arrived: no enemy soldiers, no tents, no banners anywhere, only Muslims. "
NO_BROW = "Do NOT put a foreground figure wiping his brow with a band over the eyes. "
