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
def seg01(s):
    k = s.k
    s.wind(0, s.END, -30)
    s.rumble(0, s.st(1), -18)
    s.army(0.3, s.st(1), -36, -15, horses=8)          # pasukan mendekat dari jauh
    t = k("terhenti")                                   # kata dari narasi (frasa 2 kata kalau katanya umum)
    s.whinny(t - 0.15, 6, -3); s.add(t, "impact", 0.65); s.gravel(t + 0.1, -12, n=8, spread=0.9)


BUILD = {"01": seg01}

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
