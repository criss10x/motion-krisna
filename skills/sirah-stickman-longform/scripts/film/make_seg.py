"""SFX per segmen longform (v2: dirancang per adegan) -> film/timeline-segNN.json, mix, salin ke public/audio/segNN.wav.
Dari projects/<topik>/ (jalankan film/sfx_prepare.sh sekali dulu):  /usr/bin/python3 -I film/make_seg.py 01 02 ...
Tanpa alat musik:
- SFX sintetis (tools/mix.py), termasuk skor suara tanpa melodi: wind, rumble, heartbeat
- rekaman asli (film/sfx/n-*.wav: CC0, CC BY 4.0, PD; lihat CREDITS.md)
- humming vokal TTS (hum-*.wav, voice/hum/) di maks 3 momen haru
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
        if kind == "riser" and "dur" in kw:          # riser butuh until
            kw["until"] = round(t + kw.pop("dur"), 3)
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
# Satu fungsi per segmen. Pola yang terbukti (Khandaq, lihat assets/contoh-khandaq/make_seg_khandaq.py):
#   dasar   : s.wind(0, s.END, -30)  (skor suara tipis sepanjang segmen)
#   suasana : s.bed(a, b, "n-fire.wav" / "n-outdoor.wav" / "n-birds.wav", -14..-24)
#   aksi    : s.army(...) derap, s.whinny(t, i, -3..-12) di JEDA narasi, s.gravel, s.digging, s.arrows, s.steps
#   tegang  : s.heart(a, b, -15..-17, bpm=78..112), s.rumble(a, b, -16..-22)
#   haru    : s.hum(t, "judul"/"doa"/"penutup", -8, until=...)  (maks 3 momen per film)
#   aksen   : s.add(t, "impact"/"riser"/"thunk"/"pop"/"whoosh"/"slide"/"klik", gain)  + s.count(t) untuk angka hitung naik
def town(s, a, b, db=-28):
    s.bed(a, b, "n-outdoor.wav", db); s.bed(a, b, "n-birds.wav", db - 3)

def night(s, a, b, db=-30):
    s.bed(a, b, "n-outdoor.wav", db, pitch=0.85)

def lamp(s, a, b, db=-30):
    s.bed(a, b, "n-fire.wav", db)

def gifts(s, t, n=4, db=0.12):
    for i in range(n):
        s.add(t + i * 0.12, "clink", db, pitch=1.6 + 0.2 * i)

def drops(s, a, b, every=0.7):
    t = a
    while t < b:
        s.add(t, "plip", 0.22, pitch=s.r.uniform(0.9, 1.3)); t += every * s.r.uniform(0.7, 1.3)

# ===== Episode Nabi 08 "Tiga Tahun Pemboikotan": lembah, pasar, Darun Nadwah, Ka'bah. SFX baru: kertas, stempel, koin, rayap.
# Humming 3 momen: pembuka lembah lapar (seg01, judul), lembaran dimakan rayap (seg11, doa), ayat penutup (seg12, penutup).
def paper(s, t, db=0.16):
    s.add(t, "scrape", db, dur=0.7); s.add(t + 0.15, "slide", db * 0.8, dur=0.6)

def stamp(s, t, g=0.32):
    s.add(t, "thunk", g); s.add(t + 0.02, "impact", g * 0.6)

def coins(s, t, n=6, g=0.12):
    for i in range(n):
        s.add(t + i * 0.09 + s.r.uniform(0, 0.04), "clink", g, pitch=s.r.uniform(1.3, 2.1))

def termite(s, a, b, g=0.06):
    t = a
    while t < b:
        s.add(t, "crunch", g, size=s.r.uniform(0.25, 0.45)); t += s.r.uniform(0.18, 0.45)

def typing(s, a, dur, n, g=0.16):
    for i in range(n):
        s.add(a + i * dur / max(1, n) + s.r.uniform(0, 0.03), "key", g)

def ring(s, t, g=0.07):
    s.add(t, "thread", g, dur=0.45)

def shutter(s, t):
    s.add(t, "snap", 0.35); s.add(t + 0.02, "impact", 0.18); s.add(t + 0.05, "whoosh", 0.12, dur=0.4)

def seg01(s):
    k, st, en = s.k, s.st, s.en
    s.add(k("lapar"), "pop", 0.22); ring(s, k("kulit"))
    s.wind(0, s.END, -29, gusts=5); s.hum(0.2, "judul", -21, until=en(1) + 0.3)
    s.add(k("Bukan"), "pop", 0.2); s.add(k("bukan"), "pop", 0.22)
    s.lv(st(1) + 0.3, "n-cloth1.wav", -24)
    s.add(k("daun"), "pop", 0.18)
    night(s, st(3), en(3), -30); lamp(s, st(3), en(3), -32)
    paper(s, k("berlangsung")); s.add(k("sebulan"), "riser", 0.12, dur=1.2)
    stamp(s, k("Tiga") + 0.02); s.count(k("Tiga") + 0.3, n=12, step=0.1)
    s.add(k("mundur"), "whoosh", 0.22, dur=1.0); town(s, st(5), s.END, -30)

def seg02(s):
    k, st, en = s.k, s.st, s.en
    s.wind(0, s.END, -30); lamp(s, 0, en(0), -30)
    s.add(k("Siksaan"), "pop", 0.2); s.add(k("Habasyah"), "pop", 0.2); s.add(k("Lalu Hamzah"), "pop", 0.24)
    s.bed(st(1), en(1), "n-crowd.wav", -26); s.add(k("bersumpah"), "impact", 0.35); s.heart(st(1), en(1), -25, bpm=96)
    town(s, st(2), en(3), -30); paper(s, k("Bani Hasyim") - 0.3, 0.12)
    s.add(k("Bani Hasyim"), "pop", 0.2); s.add(k("Bani Muththalib"), "pop", 0.2); s.add(k("melindungi"), "riser", 0.12, dur=1.0)
    s.add(k("tetap datang"), "impact", 0.28)
    s.add(k("ikatan keluarga"), "thunk", 0.25)
    s.steps(st(5) + 0.1, 8, db=-24, gap=0.42)

def seg03(s):
    k, st, en = s.k, s.st, s.en
    ring(s, k("digantung") + 0.2)
    s.wind(0, s.END, -31); lamp(s, 0, en(0), -26); s.heart(k("perjanjian"), en(0), -26, bpm=84)
    paper(s, k("Tidak ada") - 0.6, 0.2)
    for w in ["menikah", "berjual", "duduk", "berbicara"]:
        s.add(k(w), "thunk", 0.22)
    stamp(s, k("menyerahkan"), 0.36)
    lamp(s, st(3), en(3), -28); s.add(st(3) + 0.2, "thread", 0.1, dur=1.2)
    s.lv(k("digantung"), "n-creak1.wav", -18); s.add(k("digantung"), "thunk", 0.25)
    s.add(k("Tahukah"), "pop", 0.3); town(s, st(5), s.END, -30); s.add(k("Khaif"), "riser", 0.12, dur=1.2)

def seg04(s):
    k, st, en = s.k, s.st, s.en
    stamp(s, k("berpihak"), 0.3)
    s.wind(0, s.END, -30); s.steps(0.4, 10, db=-24, gap=0.4)
    s.add(k("kecuali satu"), "impact", 0.3); s.lv(k("Abu Lahab"), "n-cloth3.wav", -18)
    town(s, st(2), en(3), -28); s.bed(st(2), en(3), "n-crowd.wav", -27); s.lv(st(2) + 0.3, "n-trot.wav", -24)
    s.add(k("Naikkan"), "thunk", 0.22)
    s.add(k("Harga pun"), "pop", 0.25); s.add(k("naik"), "pop", 0.3, pitch=1.3); s.add(k("berlipat-lipat"), "impact", 0.3); coins(s, k("berlipat-lipat") + 0.1, 8)
    s.add(k("tangan kosong") - 0.3, "drop", 0.14, dur=0.8); s.wind(st(4), s.END, -26, gusts=5)

def seg05(s):
    k, st, en = s.k, s.st, s.en
    ring(s, k("hati dan"))
    s.wind(0, s.END, -31); lamp(s, 0, en(0), -28)
    s.lv(st(0) + 0.3, "n-creak2.wav", -20); coins(s, k("Khadijah"), 5, 0.1)
    s.lv(st(1) + 0.2, "n-trot.wav", -24); town(s, st(1), en(2), -30)
    s.add(k("habis"), "drop", 0.12, dur=0.7)
    s.add(k("Tahukah"), "pop", 0.3); lamp(s, st(3), en(3), -30); s.add(k("Ia membantuku"), "riser", 0.08, dur=1.6)
    coins(s, k("Abu Lahab") + 0.4, 8, 0.13); s.lv(k("kelaparan", 2), "n-metal-heavy.wav", -16)
    coins(s, k("Dari luar") + 0.4, 6, 0.1); s.add(k("niatnya"), "impact", 0.32)
    s.add(k("hati dan"), "pop", 0.24)

def seg06(s):
    k, st, en = s.k, s.st, s.en
    ring(s, st(3) + 0.4)
    s.wind(0, s.END, -31); night(s, 0, s.END, -29); lamp(s, 0, en(1), -30)
    s.add(k("waspada"), "thunk", 0.24)
    s.lv(st(1) + 0.4, "n-cloth1.wav", -22)
    s.heart(st(2), en(3), -26, bpm=78); s.add(k("memindahkan"), "slide", 0.16, dur=1.4); s.steps(k("memindahkan") + 0.2, 4, db=-30, gap=0.6)
    s.add(k("tidak akan"), "pop", 0.22)
    s.add(k("sama-sama"), "pop", 0.24); s.add(k("satu lagi"), "thunk", 0.24)

def seg07(s):
    k, st, en = s.k, s.st, s.en
    s.add(k("Abul Bakhtari"), "slide", 0.14, dur=0.4); ring(s, k("jatuh") + 0.5)
    s.wind(0, s.END, -31); town(s, 0, en(0), -30); s.steps(0.4, 8, db=-26, gap=0.5)
    s.add(k("Tapi Abu Jahal"), "impact", 0.3); s.lv(k("menarik"), "n-cloth3.wav", -14); s.heart(st(1), en(3), -25, bpm=104)
    s.add(k("Itu makanan"), "thunk", 0.24)
    s.add(k("tetap menolak"), "thunk", 0.24)
    s.lv(k("tulang") - 0.05, "n-punch.wav", -10); s.add(k("jatuh"), "impact", 0.38); s.lv(k("jatuh") + 0.1, "n-cloth1.wav", -16)
    night(s, st(5), s.END, -30); paper(s, st(5) + 0.4, 0.12); s.add(st(5) + 2.0, "thunk", 0.22)
    s.add(k("Tapi tidak"), "drop", 0.12, dur=0.8)

def seg08(s):
    k, st, en = s.k, s.st, s.en
    s.add(0.8, "scrape", 0.1, dur=2.0); s.add(0.3, "slide", 0.12, dur=0.5)
    s.wind(0, s.END, -30); s.bed(0, en(1), "n-crowd.wav", -25); town(s, 0, en(1), -30)
    s.add(k("diancam"), "thunk", 0.22); s.add(k("diborong"), "slide", 0.14, dur=0.6)
    s.add(k("Tangisan"), "riser", 0.1, dur=1.4); s.wind(st(2), en(3), -25, gusts=5)
    s.add(k("Sahabat Utbah"), "pop", 0.2)
    night(s, st(4), en(5), -30); s.add(k("kulit unta"), "pop", 0.2)
    s.bed(st(5), en(5), "n-fire.wav", -22); s.add(k("menumbuknya"), "thunk", 0.2); s.add(k("menumbuknya") + 0.35, "thunk", 0.18)
    s.count(k("Dengan itu") + 0.3, n=3, step=0.35)
    s.add(k("Tahukah"), "pop", 0.3); s.wind(st(6), s.END, -24, gusts=6)

def seg09(s):
    k, st, en = s.k, s.st, s.en
    s.wind(0, s.END, -31); night(s, 0, s.END, -28)
    s.add(k("belum mati"), "riser", 0.1, dur=1.2)
    s.lv(st(1) + 0.3, "n-trot.wav", -26)
    for i in range(2):
        s.lv(k("Ia mendatangi") + i * 0.4, "n-wood-heavy.wav", -14, pitch=1.2)
    for w in ["Zuhair", "Muth'im", "Abul", "Zam'ah"]:
        s.add(k(w), "pop", 0.2)
    lamp(s, st(4), s.END, -27); s.add(k("lima orang"), "thunk", 0.26)
    s.add(k("bergantian"), "pop", 0.24)

def seg10(s):
    k, st, en = s.k, s.st, s.en
    s.add(k("Zuhair") + 0.2, "slide", 0.14, dur=0.4)
    s.wind(0, s.END, -31); s.bed(0, s.END, "n-crowd.wav", -22)
    s.add(k("Wahai"), "impact", 0.28); s.add(k("Demi Allah"), "impact", 0.32)
    s.add(k("Kau dusta"), "impact", 0.34); s.heart(st(1), en(3), -26, bpm=100)
    s.add(k("Kau yang"), "impact", 0.32)
    for w in ["Abul", "Muth'im", "Hisyam"]:
        s.add(k(w), "pop", 0.24)
    s.add(k("Ini sudah"), "thunk", 0.26); s.add(k("tenggelam"), "drop", 0.12, dur=0.8)
    s.bed(st(5), s.END, "n-crowd.wav", -17); s.add(k("mulai setuju"), "riser", 0.12, dur=1.0)

def seg11(s):
    k, st, en = s.k, s.st, s.en
    typing(s, k("Tapi Allah") - 0.1, (k("Seekor") - k("Tapi Allah")) * 0.85, 7); shutter(s, k("dicabut") + 0.25); stamp(s, k("dicabut") + 1.05, 0.3)
    s.wind(0, s.END, -31); termite(s, 0.6, k("kalimat") + 0.2, 0.06)
    s.add(k("Rayap itu") - 0.3, "slide", 0.12, dur=0.6)
    s.hum(k("kalimat") + 0.2, "doa", -20, until=en(1) + 0.4)
    s.steps(st(2) + 0.2, 8, db=-24, gap=0.42); town(s, st(2), en(3), -30)
    s.bed(st(3), en(3), "n-crowd.wav", -27); s.heart(k("Kalau ia"), en(3), -26, bpm=90)
    s.lv(k("Ka'bah dibuka") - 0.1, "n-creak3.wav", -10); s.add(k("Semuanya"), "impact", 0.36)
    s.add(k("Ini sihir"), "thunk", 0.22)
    s.add(k("dicabut"), "impact", 0.34); s.bed(st(6), s.END, "n-birds.wav", -22)

def seg12(s):
    k, st, en = s.k, s.st, s.en
    typing(s, k("Tapi ujian") - 0.1, (k("Di episode") - k("Tapi ujian")) * 0.8, 4); ring(s, k("menyerahkan"))
    s.wind(0, s.END, -31); town(s, 0, en(1), -30); lamp(s, st(1), en(1), -30)
    s.add(k("tanpa harta"), "pop", 0.2); s.add(k("tanpa dagang"), "pop", 0.2); s.add(k("tanpa makanan"), "pop", 0.22)
    s.add(k("tidak pernah"), "pop", 0.24)
    s.hum(st(2) - 0.2, "penutup", -21, until=en(2) + 0.6); s.bed(st(2), en(4), "n-birds.wav", -26)
    s.add(k("Bertahan"), "pop", 0.3); s.add(k("Harta dinilai"), "pop", 0.3); s.add(k("Dan kezaliman"), "pop", 0.3)
    s.wind(st(5), s.END, -25, gusts=5); s.heart(st(5), s.END, -26, bpm=88); s.add(s.END - 0.8, "impact", 0.32)


BUILD = {f"{i:02d}": globals()[f"seg{i:02d}"] for i in range(1, 13)}


if __name__ == "__main__":
    for n in sys.argv[1:]:
        s = Seg(n)
        s.transitions()
        BUILD[n](s)
        narr = f"voice/seg{n}/narasi.wav"
        T = {"duration": s.END, "narration": {"file": narr, "at": 0}, "beats": [{"at": 0}], "sfx": sorted(s.fx, key=lambda e: e["t"])}
        json.dump(T, open(os.path.join(HERE, f"timeline-seg{n}.json"), "w"), indent=1)
        subprocess.run(["/usr/bin/python3", "-I", os.path.join(ROOT, "..", "..", "tools", "mix.py"), "--project", ROOT, "--timeline", f"timeline-seg{n}.json"], check=True)
        dst = os.path.join(ROOT, "film-remotion", "public", "audio")
        os.makedirs(dst, exist_ok=True)
        shutil.copy(os.path.join(HERE, f"audio-nomusic-seg{n}.wav"), os.path.join(dst, f"seg{n}.wav"))
        print(f"seg{n}: {len(s.fx)} sfx -> public/audio/seg{n}.wav")
