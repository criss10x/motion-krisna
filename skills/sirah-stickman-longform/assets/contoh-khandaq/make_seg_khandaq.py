"""SFX per segmen longform (v2: dirancang per adegan) -> film/timeline-segNN.json, mix, salin ke public/audio/segNN.wav.
Dari projects/khandaq-longform/:  /usr/bin/python3 -I film/make_seg.py 01 02 ...
Tanpa alat musik:
- SFX sintetis (tools/mix.py), termasuk skor suara tanpa melodi: wind, rumble, heartbeat
- rekaman asli (film/sfx/n-*.wav: CC0, CC BY 4.0, PD; lihat CREDITS.md)
- humming vokal TTS (hum-*.wav) di 3 momen: judul, doa Ahzab, penutup
Level rekaman memakai dB relatif narasi: lv(..., db) -> 0 dB = sekeras narasi (bed) / puncak penuh (one-shot).
Versi lama (v1): film/make_seg.v1.py."""
import json, os, random, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SCALE = 0.12      # untuk SFX sintetis lama (add)
MIXFX = 0.55      # pengali fx di tools/mix.py


def clean(s):
    return re.sub(r"[^a-z0-9'À-ɏ-]", "", s.lower()).strip("'")


class Seg:
    def __init__(self, n):
        self.n = n
        c = json.load(open(os.path.join(ROOT, "film-remotion", "public", "cues", f"seg{n}.json"), encoding="utf-8"))
        self.S, self.W, self.END = c["scenes"], c["words"], c["duration"]
        self.fx = []
        self.r = random.Random(int(n) * 7)

    def k(self, txt, nth=1, after=0):
        parts = [clean(p) for p in txt.split()]
        n = 0
        for i in range(len(self.W) - len(parts) + 1):
            if self.W[i]["s"] < after:
                continue
            if all(clean(self.W[i + j]["w"]) == p for j, p in enumerate(parts)):
                n += 1
                if n == nth:
                    return self.W[i]["s"]
        raise SystemExit(f"seg{self.n}: kata tidak ketemu {txt!r}")

    def st(self, i):
        return self.S[i]["start"]

    def en(self, i):
        return self.S[i]["end"]

    # --- SFX sintetis lama (gain x SCALE) ---
    def add(self, t, kind, gain, **kw):
        self.fx.append({"t": round(max(0.0, t), 3), "kind": kind, "gain": round(gain * SCALE, 5), **kw})

    # --- level dB relatif narasi (rekaman & skor suara) ---
    def _g(self, db):
        return round(10 ** (db / 20) / MIXFX, 5)

    def lv(self, t, name, db, **kw):
        kw.setdefault("duck", True)   # rekaman otomatis turun saat narasi, naik lagi di jeda
        self.fx.append({"t": round(max(0.0, t), 3), "kind": "sample", "gain": self._g(db), "file": f"film/sfx/{name}", **kw})

    def bed(self, a, b, name, db, offset=0.0, duck=True, fade=0.8, pitch=1.0):
        self.lv(a, name, db, until=round(b, 3), loop=True, fade=fade, offset=offset, duck=duck, pitch=pitch)

    def synth(self, a, b, kind, db, **kw):
        kw.setdefault("duck", True)
        self.fx.append({"t": round(max(0.0, a), 3), "kind": kind, "gain": self._g(db), "until": round(b, 3), **kw})

    def wind(self, a, b, db, strength=1.0, gusts=4.0, duck=True):
        self.synth(a, b, "wind", db, strength=strength, gusts=gusts, seed=self.r.randint(1, 999), duck=duck)

    def rumble(self, a, b, db):
        self.synth(a, b, "rumble", db, seed=self.r.randint(1, 999))

    def heart(self, a, b, db, bpm=80):
        self.synth(a, b, "heartbeat", db, bpm=bpm, duck=False)

    def hum(self, t, name, db, until):
        self.lv(t, f"hum-{name}.wav", db, until=round(until, 3), fade=1.6, duck=True)

    def whinny(self, t, i, db, pitch=1.0):
        self.lv(t, f"n-whinny{i}.wav", db, pitch=pitch, fade=0.05)

    def army(self, a, b, db0, db1, horses=6, period=0.46, stop=False):
        """derap banyak kuda: langkah gallop rekaman, diacak per kuda, volume bergeser dari db0 ke db1"""
        files = ["n-gallop-ground.wav", "n-gallop-grass.wav", "n-gallop-muffled.wav", "n-gallop-clicky.wav"]
        for h in range(horses):
            p = period * self.r.uniform(0.9, 1.1)
            t = a + self.r.uniform(0, p)
            off = self.r.uniform(-4, 0)
            while t < b - 0.1:
                x = (t - a) / max(0.1, b - a)
                self.lv(t, self.r.choice(files[:3] if h else files), db0 + (db1 - db0) * x + off - 3, pitch=self.r.uniform(0.9, 1.08), fade=0.01)
                t += p * self.r.uniform(0.97, 1.03)
        if stop:
            self.add(b - 0.05, "scrape", 0.5, dur=0.6)

    def gravel(self, t, db=-14, n=6, spread=0.6):
        for i in range(n):
            self.lv(t + self.r.uniform(0, spread), f"n-mining{self.r.randint(0, 4)}.wav", db - self.r.uniform(0, 8), pitch=self.r.uniform(1.3, 1.9), fade=0.01)

    def digging(self, a, b, db=-12, every=0.55):
        t = a
        while t < b:
            self.lv(t, f"n-mining{self.r.randint(0, 4)}.wav", db - self.r.uniform(0, 6), pitch=self.r.uniform(0.85, 1.15), fade=0.01)
            t += every * self.r.uniform(0.7, 1.4)

    def arrows(self, a, b, db=-10):
        t = a
        while t < b:
            self.lv(t, "n-draw.wav", db - self.r.uniform(0, 6), pitch=self.r.uniform(1.3, 1.8))
            self.add(t + 0.22, "whoosh", 0.16, dur=0.25)
            if self.r.random() < 0.55:
                self.lv(t + 0.45, "n-wood-heavy.wav", db - 4 - self.r.uniform(0, 6), pitch=self.r.uniform(1.1, 1.5), fade=0.01)
            t += self.r.uniform(0.25, 0.6)

    def steps(self, a, n, db=-12, gap=0.45):
        for i in range(n):
            self.lv(a + i * gap * self.r.uniform(0.9, 1.1), f"n-footstep0{self.r.randint(0, 3)}.wav", db - self.r.uniform(0, 3), fade=0.01)

    def count(self, t, n=10, step=0.08):
        self.fx += [{"t": round(t + i * step, 3), "kind": "klik", "pitch": 1.5 + 0.05 * i, "gain": round(0.14 * SCALE, 5)} for i in range(n)]

    def transitions(self):
        for i in range(1, len(self.S)):
            self.add(self.st(i) - 0.35, "whoosh", 0.16, dur=0.6)
        self.add(self.END - 0.9, "whoosh", 0.18, dur=0.9)


# ===================================================================================================
def seg01(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.bed(0, 3.6, "n-birds.wav", -24, offset=4)
    # pasukan mendekat: derap jauh -> dekat, gemuruh tanah
    s.rumble(0, k("terhenti") + 0.3, -18)
    s.army(0.3, s.st(2), -36, -15, horses=8)
    s.lv(s.st(1) - 0.2, "n-crowd.wav", -26, dur=s.st(2) - s.st(1) + 0.4, fade=1.0, offset=3, pitch=0.9)
    s.whinny(k("datang"), 7, -14)
    s.whinny(k("Mereka yakin"), 10, -16)
    s.add(k("10.000"), "impact", 0.45); s.count(k("10.000"))
    s.add(k("hitungan") - 0.15, "slide", 0.25, dur=0.45); s.add(k("hitungan") + 0.3, "hiss", 0.06, dur=1.6)
    # terhenti: derap berhenti mendadak, kuda meringkik, kerikil jatuh ke parit
    t = k("terhenti")
    s.army(s.st(2), t, -18, -12, horses=7, period=0.42, stop=True)
    s.add(s.st(2), "riser", 0.22, until=t)
    s.whinny(t - 0.15, 6, -3)
    s.whinny(t + 0.9, 3, -9)
    s.add(t, "impact", 0.65)
    s.gravel(t + 0.1, -12, n=8, spread=0.9)
    # parit
    s.wind(s.st(3), s.en(3), -27, gusts=3)
    s.gravel(s.st(3) + 1.0, -22, n=5, spread=4.0)
    for w in ["panjang", "lebar"]:
        s.add(k(w), "slide", 0.22, dur=0.4); s.add(k(w), "thunk", 0.4)
    s.add(k("dalam"), "slide", 0.22, dur=0.3); s.add(k("dalam"), "impact", 0.35)
    s.whinny(k("melompatinya") + 0.4, 8, -10)
    # bingung: kuda gelisah, gumam pasukan
    s.bed(s.st(4) - 0.3, s.en(4) + 0.3, "n-trot.wav", -16, pitch=0.8)
    s.lv(s.st(4), "n-crowd.wav", -28, dur=s.en(4) - s.st(4), fade=1.0, offset=12, pitch=0.85)
    s.whinny(k("bingung"), 2, -11)
    for i, p in enumerate([1.3, 1.6, 1.1]):
        s.add(k("Seumur") - 1.0 + 0.15 * i, "pop", 0.28, pitch=p)
    # lapar: angin dingin, gali jauh
    s.wind(s.st(5) - 0.3, s.en(5) + 0.3, -18, gusts=5)
    s.digging(s.st(5), s.en(5), -26, 0.7)
    s.add(k("3.000"), "thunk", 0.45); s.count(k("3.000"), 8, 0.1)
    s.add(k("lapar"), "pop", 0.3, pitch=0.9); s.add(k("kelelahan"), "pop", 0.3, pitch=0.8)
    # judul: humming megah
    s.hum(s.st(6) - 0.4, "judul", -8, until=s.st(7) + 1.2)
    s.add(k("Inilah"), "impact", 0.4)
    s.add(k("Perang") - 1.0, "riser", 0.3, until=k("Perang Khandaq") + 0.4); s.add(k("Khandaq"), "impact", 0.7)
    # Bani Nadhir di tenda
    s.bed(s.st(7) - 0.3, s.en(7) + 0.3, "n-fire.wav", -14)
    s.add(k("Nadhir"), "thunk", 0.4)
    s.add(k("berkeliling") - 0.25, "whoosh", 0.22, dur=0.5); s.add(k("berkeliling"), "slide", 0.12, dur=1.0)
    s.add(k("Quraisy") - 0.1, "pop", 0.28, pitch=1.0); s.add(k("Ghathafan") - 0.1, "pop", 0.28, pitch=1.15)
    s.add(k("kabilah-kabilah"), "pop", 0.25, pitch=1.3); s.add(k("kabilah-kabilah") + 0.3, "pop", 0.25, pitch=1.45)
    s.add(k("bersatu") - 0.5, "riser", 0.2, until=k("bersatu") + 0.9); s.add(k("bersatu") + 0.9, "thunk", 0.45)
    # Ahzab bersatu
    s.lv(s.st(8) - 0.2, "n-crowd.wav", -16, dur=s.END - s.st(8), fade=1.2, offset=8)
    s.army(s.st(8), s.END - 0.6, -18, -20, horses=5)
    s.whinny(s.st(8) + 0.6, 9, -10)
    for i in range(4):
        s.add(s.st(8) + 0.25 * (i + 1), "whoosh", 0.12, dur=0.35)
    s.add(61.55, "impact", 0.35); s.add(61.6, "hiss", 0.12, dur=1.4); s.add(65.35, "impact", 0.3)
    s.add(k("Ahzab") - 1.2, "riser", 0.3, until=k("Ahzab")); s.add(k("Ahzab"), "impact", 0.65)


def seg02(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.bed(0, s.en(0) + 0.3, "n-trot.wav", -12, pitch=0.85)
    s.bed(s.st(1) - 0.3, s.en(1) + 0.3, "n-fire.wav", -14)
    s.lv(s.st(1), "n-crowd.wav", -26, dur=s.en(1) - s.st(1), fade=1.0, offset=20, pitch=0.85)
    s.add(k("Badar") - 0.5, "riser", 0.2, until=k("Badar")); s.add(k("Badar"), "impact", 0.45)
    s.bed(s.st(2) - 0.3, s.en(2) + 0.3, "n-outdoor.wav", -22, offset=8)
    s.add(k("agama"), "pop", 0.22); s.add(k("menjawab"), "pop", 0.22, pitch=0.8)
    s.add(k("dusta"), "thunk", 0.45); s.heart(k("Padahal"), s.en(2) + 0.2, -16, bpm=78)
    s.lv(s.st(3), "n-punch.wav", -4); s.add(s.st(3), "impact", 0.55)
    s.bed(s.st(3), s.en(3) + 0.3, "n-fire.wav", -14, offset=1)
    # kabilah bergabung: derap, sorak, ringkik
    s.army(s.st(4) - 0.2, s.en(4) + 0.2, -22, -13, horses=7)
    s.rumble(s.st(4) - 0.2, s.en(4) + 0.3, -18)
    s.lv(s.st(4), "n-crowd.wav", -20, dur=s.en(4) - s.st(4) + 0.3, fade=1.0, offset=3)
    for w, i in [("Ghathafan", 7), ("Sulaim", 5), ("Asad", 10)]:
        s.add(k(w), "thunk", 0.35); s.whinny(k(w) + 0.2, i, -13)
    t = k("10.000"); s.add(t - 1.2, "riser", 0.25, until=t); s.add(t, "impact", 0.6); s.count(t)
    # utusan berkuda masuk Madinah
    s.army(s.st(5) - 0.6, s.st(5) + 2.4, -10, -6, horses=1, period=0.36)
    s.whinny(s.st(5) + 2.3, 1, -6)
    s.add(s.st(5), "whoosh", 0.3, dur=0.7)
    s.bed(s.st(5) + 1.5, s.END, "n-birds.wav", -22, offset=10)
    s.bed(s.st(6) - 0.3, s.END, "n-outdoor.wav", -22, offset=15)
    s.add(k("bertahan"), "pop", 0.28); s.add(k("keluar"), "pop", 0.28, pitch=1.2)
    t = k("parit"); s.add(t - 0.8, "riser", 0.22, until=t); s.add(t, "impact", 0.4); s.add(t + 0.02, "klik", 0.2, pitch=2.0)
    s.add(k("Orang Arab"), "thunk", 0.45)


def seg03(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.bed(0, s.en(0) + 0.3, "n-birds.wav", -22)
    t = k("kuda")
    s.army(t - 1.2, t - 0.2, -12, -8, horses=1, period=0.4, stop=True)
    s.whinny(t + 0.1, 4, -9); s.gravel(t, -16, 5, 0.5); s.add(t, "impact", 0.35)
    s.bed(s.st(2) - 0.3, s.en(2) + 0.3, "n-birds.wav", -18, offset=5)
    s.wind(s.st(3) - 0.3, s.en(3) + 0.3, -20, gusts=3)
    for d in (0.4, 1.0, 1.6):
        s.lv(s.st(3) + d, "n-wood-heavy.wav", -10, pitch=0.9)      # memancang patok
    s.add(k("situlah") - 0.6, "riser", 0.2, until=k("situlah")); s.add(k("situlah"), "impact", 0.45)
    s.add(s.st(4), "impact", 0.4)
    s.digging(s.st(4), s.en(5), -10, 0.45)
    s.bed(s.st(4), s.en(7), "n-outdoor.wav", -22, offset=10)
    s.lv(k("debu"), "n-cloth1.wav", -10)
    s.wind(s.st(6) - 0.3, s.en(6) + 0.3, -14, gusts=5)
    s.add(k("dingin") + 0.2, "pop", 0.25, pitch=0.8); s.add(k("paceklik"), "thunk", 0.4); s.add(k("lapar"), "pop", 0.28, pitch=0.7)
    s.digging(s.st(7), s.en(7), -15, 1.4)          # ayunan cangkul seirama syair
    s.bed(s.st(8) - 0.3, s.en(8) + 0.3, "n-fire.wav", -20)
    s.lv(k("menyembelih"), "n-cloth3.wav", -14); s.add(k("cukup"), "thunk", 0.35)
    s.bed(s.st(9) - 0.3, s.END, "n-fire.wav", -12, offset=1)
    s.synth(s.st(9), s.en(9) + 0.3, "boil", -26)
    s.add(k("mengundang"), "impact", 0.35)
    s.lv(k("periuk"), "n-pot1.wav", -6)
    s.lv(s.st(10), "n-crowd.wav", -26, dur=s.END - s.st(10), fade=1.2, offset=15, pitch=0.9)
    t = k("seribu"); s.add(t - 0.8, "riser", 0.22, until=t); s.add(t, "impact", 0.5); s.count(t)
    t = k("periuknya"); s.add(t - 0.6, "riser", 0.2, until=t + 0.2); s.lv(t + 0.2, "n-pot2.wav", -6); s.add(t + 0.2, "klik", 0.25, pitch=2.2)


def seg04(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.bed(0, s.en(4), "n-outdoor.wav", -24)
    s.digging(0.2, s.st(1) - 0.8, -12, 0.6)
    s.lv(k("dipecahkan") - 0.5, "n-metal-heavy.wav", -8, pitch=1.2); s.add(k("dipecahkan"), "thunk", 0.4)
    for t in [k("memukul"), k("memercik"), k("bertakbir")]:
        s.lv(t - 0.02, "n-metal-heavy.wav", -3); s.lv(t, "n-mining2.wav", -5, pitch=0.7); s.add(t, "impact", 0.45); s.add(t + 0.02, "klik", 0.2, pitch=2.4)
    for n in (1, 2, 3):
        t = s.k("Allahu", n)
        s.add(t - 0.6, "riser", 0.22, until=t); s.lv(t, "n-mining2.wav", -4, pitch=0.6); s.add(t, "impact", 0.55)
        s.count(t + 0.3, 5, 0.07)
        s.lv(t + 1.4, "n-crowd.wav", -22, dur=1.6, fade=0.4, offset=5 + n)    # para sahabat ikut bertakbir
    t = s.st(3) + 0.1
    s.add(t, "impact", 0.8); s.lv(t, "n-mining4.wav", -2, pitch=0.6); s.lv(t + 0.05, "n-mining1.wav", -4, pitch=0.5)
    s.gravel(t + 0.1, -10, 10, 1.0); s.add(t, "scrape", 0.3, dur=0.8)
    s.add(k("buang"), "pop", 0.22, pitch=0.8); s.add(k("Beberapa"), "riser", 0.15, until=k("terbukti")); s.add(k("terbukti"), "thunk", 0.45)
    t = k("enam"); s.add(t, "impact", 0.4); s.count(t, 6, 0.12)
    # pasukan tiba dan terpaku di tepi parit
    t = k("terpaku")
    s.army(s.st(6) - 0.4, t, -18, -10, horses=7, stop=True)
    s.rumble(s.st(6) - 0.4, s.END, -18)
    s.whinny(t - 0.1, 9, -6); s.whinny(t + 0.8, 5, -12)
    s.lv(s.st(6), "n-crowd.wav", -22, dur=s.END - s.st(6), fade=1.0, offset=6)
    s.add(k("10.000"), "impact", 0.5); s.count(k("10.000"))
    s.add(k("Hujan"), "impact", 0.4)
    s.arrows(s.st(7), s.END - 0.8, -9)
    s.add(k("Hari demi") - 0.1, "slide", 0.25, dur=0.45); s.add(k("Hari demi") + 0.3, "hiss", 0.07, dur=2.0)


def seg05(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.bed(0, s.en(5) + 0.3, "n-outdoor.wav", -24)
    t = k("melompati")
    s.army(0.1, t + 0.1, -14, -6, horses=2, period=0.38)
    s.add(t, "whoosh", 0.35, dur=0.6); s.add(t + 0.25, "impact", 0.5); s.lv(t + 0.25, "n-punch.wav", -6)
    s.whinny(t + 0.35, 3, -6); s.gravel(t + 0.3, -12, 6, 0.6)
    s.whinny(k("Amr") + 0.2, 7, -12)
    s.lv(s.st(1), "n-crowd.wav", -22, dur=s.en(2) - s.st(1) + 0.3, fade=1.0, offset=12)
    s.lv(k("Siapa") - 0.35, "n-draw.wav", -4, pitch=0.8); s.add(k("Siapa"), "impact", 0.5)
    s.bed(s.st(2) - 0.2, s.en(2) + 0.3, "n-trot.wav", -14, pitch=1.15)
    for i in range(3):
        s.add(s.st(2) + 0.2 + 0.7 * i, "pop", 0.25, pitch=1.0 + 0.15 * i)
    s.add(k("Ali") - 0.3, "whoosh", 0.25, dur=0.5); s.add(k("Ali"), "thunk", 0.45)
    s.heart(k("Ali"), k("Debu"), -17, bpm=78)
    s.add(k("masuk"), "pop", 0.25); s.add(k("pulang"), "pop", 0.25, pitch=1.2); s.add(k("menolak"), "impact", 0.45)
    s.lv(k("turun"), "n-cloth3.wav", -8); s.steps(k("turun") + 0.4, 3, -10, 0.4)
    s.heart(k("Debu"), k("takbir"), -15, bpm=112)
    s.wind(k("Debu") - 0.2, k("takbir") + 0.5, -16, gusts=6)
    for t in [k("Debu") + 0.2, k("menutupi"), k("Lalu") - 0.35]:
        s.lv(t, "n-metal-heavy.wav", -2, pitch=1.15); s.add(t, "klik", 0.2, pitch=2.5)
    t = k("takbir"); s.add(t - 0.8, "riser", 0.28, until=t); s.add(t, "impact", 0.75)
    s.lv(t + 0.4, "n-crowd.wav", -12, dur=2.6, fade=0.5, offset=1)          # sorak takbir kaum Muslimin
    t = s.st(5)
    s.add(t, "impact", 0.5); s.lv(t + 0.15, "n-metal-heavy.wav", -8, pitch=0.75)
    s.army(t + 0.3, s.en(5), -14, -28, horses=4, period=0.38)
    s.whinny(t + 0.6, 9, -9)
    s.bed(s.st(6) - 0.3, s.en(7) + 0.3, "n-outdoor.wav", -24, offset=12)
    s.arrows(s.st(6), s.en(6), -9)
    s.add(k("Ashar"), "thunk", 0.4)
    s.wind(s.st(7), s.en(7), -22, gusts=2)
    s.add(k("Semoga"), "pop", 0.15, pitch=0.8)
    s.lv(s.st(8) - 0.2, "n-fire.wav", -20, dur=s.en(8) - s.st(8) + 0.4)
    s.add(k("terkena") - 0.25, "whoosh", 0.35, dur=0.35); s.lv(k("terkena"), "n-wood-heavy.wav", -6, pitch=1.4); s.add(k("terkena"), "impact", 0.4)
    s.bed(s.st(9) - 0.3, s.END, "n-fire.wav", -15, offset=0.5)
    s.add(k("Kisah") - 0.2, "riser", 0.18, until=k("Kisah") + 1.0); s.add(k("Kisah") + 1.0, "thunk", 0.35)


def seg06(s):
    k = s.k
    s.wind(0, s.END, -28)
    s.bed(0, s.en(0) + 0.3, "n-fire.wav", -24)
    for d in (1.0, 1.35, 1.7):
        s.lv(d, "n-wood-heavy.wav", -6, pitch=0.85)          # mengetuk pintu benteng
    s.lv(k("Quraizhah") + 0.3, "n-wood-heavy.wav", -12, pitch=0.7)
    t = k("membatalkan")
    s.add(t - 0.6, "riser", 0.25, until=t); s.add(t, "impact", 0.6)
    s.lv(t, "n-cloth3.wav", -2, pitch=1.4); s.lv(t + 0.08, "n-cloth1.wav", -4, pitch=1.6)    # perjanjian dirobek
    s.add(k("terjepit"), "impact", 0.5)
    s.lv(k("depan"), "n-crowd.wav", -18, dur=2.6, fade=0.8, offset=4); s.rumble(s.st(2), s.en(3) + 0.3, -16)
    s.heart(k("terjepit"), s.en(3) + 0.3, -17, bpm=92)
    s.add(k("depan"), "thunk", 0.35); s.add(k("belakang") - 0.6, "thunk", 0.35)
    s.bed(s.st(3) - 0.3, s.en(3) + 0.3, "n-fire.wav", -22, offset=1)
    s.add(k("wanita"), "pop", 0.25, pitch=0.9)
    s.add(k("yaitu") - 0.6, "riser", 0.15, until=k("yaitu")); s.add(k("yaitu") - 0.3, "whoosh", 0.18, dur=0.8)
    s.rumble(s.st(4), s.en(5), -22)
    t = k("diguncang"); s.add(t, "impact", 0.5); s.add(t, "rattle", 0.25, dur=3.0, rate=9.0); s.gravel(t, -14, 8, 2.5)
    s.bed(s.st(6) - 0.3, s.END, "n-outdoor.wav", -22, offset=20)
    s.add(k("Mereka berkata"), "pop", 0.18, pitch=0.8); s.add(k("rumah-rumah"), "pop", 0.18, pitch=0.85)
    s.add(k("Padahal") + 0.3, "thunk", 0.45); s.add(k("Mereka hanya"), "whoosh", 0.25, dur=0.5)
    s.steps(k("lari"), 6, -10, 0.22)


def seg07(s):
    k = s.k
    s.wind(0, s.st(5), -26)
    s.bed(0, s.en(0) + 0.3, "n-fire.wav", -22)
    s.lv(1.4, "n-creak2.wav", -8, pitch=0.8); s.steps(1.8, 3, -12, 0.5)            # meniti papan di atas parit
    s.whinny(4.5, 2, -22, pitch=0.9)
    s.add(k("berbisik"), "hiss", 0.1, dur=1.2)
    s.bed(s.st(1) - 0.3, s.en(1) + 0.3, "n-fire.wav", -20, offset=0.5)
    s.add(k("berbisik", 2), "hiss", 0.1, dur=1.2)
    s.bed(s.st(2) - 0.3, s.en(2) + 0.3, "n-fire.wav", -12, offset=1)
    t = k("ditolak"); s.add(t - 0.4, "riser", 0.2, until=t); s.add(t, "impact", 0.55)
    s.bed(s.st(3) - 0.3, s.en(3) + 0.3, "n-outdoor.wav", -22)
    t = s.st(4) + 0.15; s.add(t, "impact", 0.4); s.add(t + 0.05, "hiss", 0.12, dur=1.2)
    # malam Hudzaifah: dingin menusuk, jantung berdebar, lalu hangat setelah didoakan
    s.wind(s.st(5) - 0.3, k("mendoakannya") + 1.5, -17, gusts=5)
    s.heart(k("Hudzaifah"), k("hilang"), -17, bpm=96)
    s.bed(s.st(5) - 0.3, s.en(5), "n-fire.wav", -26, offset=2)
    s.add(k("mendoakannya") - 0.3, "riser", 0.18, until=k("hilang")); s.add(k("hilang"), "klik", 0.2, pitch=2.0)
    s.wind(k("hilang"), s.en(7), -32, gusts=2)
    s.bed(s.st(6) - 0.2, s.en(7) + 0.3, "n-fire.wav", -14, fade=1.0)
    s.steps(k("Ia berjalan"), 5, -13, 0.55)
    s.whinny(k("Abu") - 0.6, 5, -22, pitch=0.85)
    s.add(k("Abu"), "thunk", 0.35)
    t = k("Satu")
    s.lv(t, "n-creak1.wav", -4, pitch=0.7); s.lv(t + 0.5, "n-creak3.wav", -8, pitch=0.6)        # busur ditarik
    s.heart(t, k("jangan membuat") + 0.6, -15, bpm=104)
    s.add(k("jangan membuat"), "pop", 0.2, pitch=0.8)
    s.lv(k("jangan membuat") + 1.0, "n-creak2.wav", -10, pitch=0.6); s.lv(k("jangan membuat") + 1.3, "n-cloth3.wav", -10)
    s.wind(k("rasa", 2) - 0.4, s.END, -14, gusts=6)
    s.add(k("rasa", 2) - 0.3, "hiss", 0.16, dur=s.END - k("rasa", 2)); s.add(k("rasa", 2), "impact", 0.35)


def seg08(s):
    k = s.k
    s.wind(0, s.st(1), -30)
    s.hum(0.3, "doa", -8, until=s.st(1) + 0.4)
    s.add(k("kalahkanlah"), "riser", 0.12, until=k("Ahzab"))
    # badai
    t = s.st(1) + 0.1
    s.add(t - 1.0, "riser", 0.3, until=t); s.add(t, "impact", 0.8)
    s.wind(s.st(1) - 0.3, s.st(7) + 3.0, -13, gusts=6)
    s.rumble(s.st(1), s.en(6), -16)
    s.add(k("kencang"), "impact", 0.45)
    for d in (0.0, 0.25, 0.55, 0.9):
        s.lv(k("Tenda") + d, s.r.choice(["n-cloth1.wav", "n-cloth3.wav"]), -10, pitch=s.r.uniform(0.8, 1.2))
    s.lv(k("api") - 0.3, "n-fire.wav", -10, dur=1.0, fade=0.3); s.add(k("api") + 0.3, "hiss", 0.25, dur=0.8)
    t = s.st(3); s.lv(t, "n-pot1.wav", -9); s.lv(t + 0.18, "n-pot2.wav", -10); s.lv(t + 0.36, "n-pot1.wav", -13, pitch=0.85)
    t = s.st(4)
    s.army(t - 0.2, s.en(4) + 0.6, -14, -16, horses=8, period=0.38)
    s.whinny(t + 0.1, 3, -9); s.whinny(t + 0.8, 6, -12); s.whinny(t + 1.5, 9, -14, pitch=1.1)
    s.lv(t, "n-crowd.wav", -16, dur=s.en(5) - t + 0.3, fade=0.6, offset=5)
    s.add(k("kita"), "impact", 0.4)
    s.army(s.st(6), s.en(6) + 1.0, -12, -30, horses=6)
    s.count(s.st(6) + 0.1)
    s.add(k("wahai") - 0.3, "whoosh", 0.2, dur=0.8)
    s.wind(s.st(7) + 2.5, s.en(7), -24, gusts=2)
    # pagi: parit kosong, burung, humming penutup
    s.bed(s.st(8) - 0.3, s.en(9) + 0.3, "n-birds.wav", -14, offset=2)
    s.bed(s.st(8) - 0.3, s.END, "n-outdoor.wav", -24)
    s.add(k("kosong"), "thunk", 0.35)
    s.hum(s.st(9) - 0.6, "penutup", -8, until=s.END)
    s.add(k("mulai") - 0.5, "riser", 0.18, until=k("kitalah")); s.add(k("kitalah"), "impact", 0.4)
    s.steps(s.st(9) + 0.3, 14, -16, 0.5)            # barisan kaum Muslimin melangkah
    t = k("pengkhianatan"); s.add(t - 1.2, "riser", 0.25, until=t); s.add(t, "impact", 0.6); s.add(t + 0.05, "hiss", 0.12, dur=1.4)


BUILD = {"01": seg01, "02": seg02, "03": seg03, "04": seg04, "05": seg05, "06": seg06, "07": seg07, "08": seg08}

if __name__ == "__main__":
    for n in sys.argv[1:]:
        s = Seg(n)
        s.transitions()
        BUILD[n](s)
        narr = "voice/narasi.wav" if n == "01" else f"voice/seg{n}/narasi.wav"
        T = {"duration": s.END, "narration": {"file": narr, "at": 0}, "beats": [{"at": 0}], "sfx": sorted(s.fx, key=lambda e: e["t"])}
        json.dump(T, open(os.path.join(HERE, f"timeline-seg{n}.json"), "w"), indent=1)
        subprocess.run(["/usr/bin/python3", "-I", os.path.join(ROOT, "..", "..", "tools", "mix.py"), "--project", ROOT, "--timeline", f"timeline-seg{n}.json"], check=True)
        dst = os.path.join(ROOT, "film-remotion", "public", "audio")
        os.makedirs(dst, exist_ok=True)
        shutil.copy(os.path.join(HERE, f"audio-nomusic-seg{n}.wav"), os.path.join(dst, f"seg{n}.wav"))
        print(f"seg{n}: {len(s.fx)} sfx -> public/audio/seg{n}.wav")
