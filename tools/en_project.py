#!/usr/bin/env python3
"""Helpers for the English version of a Muslim Leveling video (skill `muslim-leveling-en`). Run from the repo root:

  /usr/bin/python3 -I tools/en_project.py status                     # series order + English state per episode
  /usr/bin/python3 -I tools/en_project.py init     projects/<topik>  # build projects/<topik>/en/ from the Indonesian project
  /usr/bin/python3 -I tools/en_project.py words    projects/<topik>  # en/voice/narasi.json as  index:word@start  (for OPENERS/FIX/K)
  /usr/bin/python3 -I tools/en_project.py remap    projects/<topik>  # en/film/timeline.json: Indonesian SFX moved to English timing
  /usr/bin/python3 -I tools/en_project.py loudnorm projects/<topik>  # two-pass -14 LUFS -> en/film-remotion/public/narasi.wav
  /usr/bin/python3 -I tools/en_project.py tsx      projects/<topik>  # en Video.tsx/Root.tsx from the Indonesian one + en/edits.py (N, K, NEXT, EDITS)
  /usr/bin/python3 -I tools/en_project.py autosfx  projects/<topik>  # after remap: whoosh per Title, thunk per card/pill, riser+impact per verse
  /usr/bin/python3 -I tools/en_project.py sfx      projects/<topik>  # kamera-virtual projects (timing.ts): k.txt + film/make_timeline.py + EN bed
  /usr/bin/python3 -I tools/en_project.py imaphint projects/<topik>  # word-index projects: used ID indices + EN guess (to fill IMAP)

Word-index projects (T(i)/TE(i)/ws(i)/we(i) literals in src + film/make_timeline.py, no K): en/edits.py IMAP = {ID index:
EN index}. `tsx` swaps the time accessors for ims()/ime() from a generated src/imap.ts (anchors = IMAP + scene openers,
linear interpolation between), `sfx` rebuilds make_timeline.py with the same map (film/imap.json) + PYEDITS.

Kamera-virtual projects (K computed by makeTiming() in film-remotion/src/timing.ts, SFX from film/make_timeline.py):
`tsx` rewrites the `const K = {...}` block of timing.ts with en/edits.py K (values = kw("english", S3) expressions or
seconds; key names unchanged), applies TEDITS to timing.ts, zooms the camera 105% inside cam() (overlays tied to world
coordinates stay aligned) and adds the grading. Then `sfx` replaces remap + autosfx.

The Indonesian project is never written to. `remap` needs the English Video.tsx to keep the same K key names as the
Indonesian one (only the values change) and en/film-remotion/public/cues.json to exist.
"""
import glob, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Bed for English versions: about 5 dB under the Indonesian default, ducked deeper, different tune (user, 2026-11-15).
EN_BED = {"bpm": 84, "pad": 0.19, "groove": 0.14, "arp": 0.1, "bright": 0.22, "duck": 0.6,
          "chords": [[110.0, 146.83, 174.61, 220.0], [116.54, 146.83, 174.61, 233.08], [110.0, 130.81, 174.61, 220.0], [98.0, 130.81, 164.81, 196.0]]}


def sh(*cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def series_no(proj):
    p = os.path.join(proj, "naskah.md")
    if not os.path.exists(p):
        return None
    m = re.search(r'Bukan Karangan Manusia"?\*?\*?\s*·?\s*(\d+)|BUKAN KARANGAN MANUSIA · (\d+)|Bukan Karangan Manusia" (\d+)/', open(p, encoding="utf-8").read())
    return int(next(g for g in m.groups() if g)) if m else None


def status():
    rows = []
    for d in sorted(glob.glob(os.path.join(ROOT, "projects", "*", ""))):
        d = d.rstrip("/")
        n = series_no(d)
        src = "remotion" if os.path.isdir(os.path.join(d, "film-remotion", "src")) else ("mp4 saja" if glob.glob(os.path.join(d, "*.mp4")) else "kosong")
        en = os.path.join(d, "en")
        st = "-"
        if os.path.isdir(en):
            st = "draf"
            if os.path.exists(os.path.join(en, "voice", "narasi.wav")):
                st = "narasi"
            if glob.glob(os.path.join(en, "*_9x16_v*-hp.mp4")):
                st = "video"
            nk = os.path.join(en, "naskah-en.md")
            if os.path.exists(nk) and "## Jadwal Repliz" in open(nk, encoding="utf-8").read():
                st = "terjadwal"
        rows.append((n if n is not None else 999, os.path.basename(d), src, st))
    for n, name, src, st in sorted(rows):
        print(f"{'' if n == 999 else n:>3}  {name:<22} sumber: {src:<9} EN: {st}")


def init(proj):
    proj = os.path.abspath(proj)
    src = os.path.join(proj, "film-remotion")
    en = os.path.join(proj, "en")
    if not os.path.isdir(os.path.join(src, "src")):
        sys.exit(f"{proj}: tidak ada film-remotion/src. Proyek lama (mis. hanya preview.html + mp4) harus dibangun ulang dari templates/remotion dulu.")
    if os.path.exists(os.path.join(en, "film-remotion")):
        sys.exit(f"{en}/film-remotion sudah ada; tidak ditimpa.")
    nm = os.path.realpath(os.path.join(src, "node_modules"))
    if not os.path.isdir(nm):
        nm = shared_node_modules(src) or sys.exit(f"node_modules tidak ditemukan ({nm}) dan tidak ada proyek lain dengan dependencies sama; jalankan npm i di {src} dulu.")
    for sub in ("voice", "film", "shots"):
        os.makedirs(os.path.join(en, sub), exist_ok=True)
    r = sh("rsync", "-a", "--exclude", "/build", "--exclude", "node_modules", "--exclude", "public/narasi.wav", src + "/", os.path.join(en, "film-remotion") + "/")
    if r.returncode:
        sys.exit(r.stderr)
    os.symlink(nm, os.path.join(en, "film-remotion", "node_modules"))
    shutil.copy(os.path.join(ROOT, "templates", "gen-en.py"), os.path.join(en, "voice", "gen.py"))
    shutil.copy(os.path.join(ROOT, "templates", "tighten.py"), os.path.join(en, "voice", "tighten.py"))
    cues = os.path.join(proj, "voice", "cues.py")
    shutil.copy(cues if os.path.exists(cues) else os.path.join(ROOT, "templates", "cues.py"), os.path.join(en, "voice", "cues.py"))
    # batas adegan manual versi ID (bacaan Arab) tidak berlaku untuk narasi EN: pakai OPENERS
    ec = os.path.join(en, "voice", "cues.py")
    src = re.sub(r"(?m)^BOUNDS = \[[0-9].*$", "BOUNDS = []  # EN: OPENERS (versi ID memakai batas manual)", open(ec, encoding="utf-8").read())
    open(ec, "w", encoding="utf-8").write(src)
    tl = os.path.join(proj, "film", "timeline.json")
    if os.path.exists(tl):
        shutil.copy(tl, os.path.join(en, "film", "timeline.id.json"))
    print(f"OK {en}\n  film-remotion/ (node_modules -> {nm})\n  voice/gen.py (en-US), voice/tighten.py, voice/cues.py (isi ulang OPENERS/FIX/EXTRA)\n"
          f"  film/timeline.id.json\nBerikutnya: tulis en/naskah-en.md + en/voice/script.txt, tunggu persetujuan user, baru TTS.")


def deps(pkg):
    try:
        j = json.load(open(pkg, encoding="utf-8"))
    except (OSError, ValueError):
        return None
    return j.get("dependencies"), j.get("devDependencies")


def shared_node_modules(src):
    """A real node_modules of another project whose package.json has exactly the same dependencies (projects share one install)."""
    want = deps(os.path.join(src, "package.json"))
    for nm in sorted(glob.glob(os.path.join(ROOT, "projects", "*", "film-remotion", "node_modules"))):
        real = os.path.realpath(nm)
        if os.path.isdir(os.path.join(real, "remotion")) and deps(os.path.join(os.path.dirname(real), "package.json")) == want:
            return real
    return None


def words(proj):
    w = json.load(open(os.path.join(proj, "en", "voice", "narasi.json"), encoding="utf-8"))["words"]
    print(" ".join(f"{i}:{x['word']}@{x['start']:.2f}" for i, x in enumerate(w)))


def kmap(path):
    src = open(path, encoding="utf-8").read()
    body = src[src.index("const K = {"):]
    body = body[:body.index("};")]
    return {k: float(v) for k, v in re.findall(r"(\w+): ([\d.]+)", body)}


def remap(proj):
    en = os.path.join(proj, "en")
    ko, kn = kmap(os.path.join(proj, "film-remotion", "src", "Video.tsx")), kmap(os.path.join(en, "film-remotion", "src", "Video.tsx"))
    oc = json.load(open(os.path.join(proj, "film-remotion", "public", "cues.json"), encoding="utf-8"))
    nc = json.load(open(os.path.join(en, "film-remotion", "public", "cues.json"), encoding="utf-8"))
    pairs = [(ko[k], kn[k]) for k in ko if k in kn] + [(a["start"], b["start"]) for a, b in zip(oc["scenes"], nc["scenes"])] + [(oc["duration"], nc["duration"])]
    mono = []
    for a, b in sorted(set(pairs)):  # keep a strictly increasing old->new map (drop keys whose order changed)
        if not mono or (a > mono[-1][0] and b > mono[-1][1]):
            mono.append((a, b))

    def m(t):
        if t <= mono[0][0]:
            return round(t * mono[0][1] / mono[0][0], 3) if mono[0][0] else t
        for (a0, b0), (a1, b1) in zip(mono, mono[1:]):
            if t <= a1:
                return round(b0 + (t - a0) * (b1 - b0) / (a1 - a0), 3)
        return round(t - mono[-1][0] + mono[-1][1], 3)

    T = json.load(open(os.path.join(en, "film", "timeline.id.json")))
    for x in T["sfx"]:
        x["t"] = m(x["t"])
        if "until" in x:
            x["until"] = m(x["until"])
    T["duration"] = nc["duration"]
    T["narration"] = {"file": "voice/narasi.wav", "at": 0}
    T["bed"] = dict(EN_BED, drops=[[round(a["s"] - 0.1, 2), round(a["e"] + 0.2, 2)] for a in nc.get("ayat", [])])
    json.dump(T, open(os.path.join(en, "film", "timeline.json"), "w"), indent=1)
    print(f"{len(mono)} titik jangkar, {len(T['sfx'])} SFX, durasi {T['duration']}, drop musik {T['bed']['drops']}\n"
          f"Berikutnya: tambah SFX penegas (lihat skill), lalu: /usr/bin/python3 -I tools/mix.py --project {en}")


ID_WORDS = r"\b(yang|dengan|tidak|tak|kita|kamu|dari|ini|itu|untuk|adalah|tahun|abad|dan|atau|lalu|sudah|belum|bukan|siapa|semua|Nabi|ayat|surat|ulama|keselarasan|terputus|pasti|persis|sama|teruskan|dekat|jauh|berbisik|kirim|komputer|berhasil|terbukti|menunggu|hafalan|pelepah|seperti|jadilah|wahyu|membaca|membacakan|dibacakan|mengulang|lidahmu|sehari|subuh|ashar|isya|bin|raja|tanpa|mikroskop|sel|ilmu|merah|nama|penjelasan|dikutip|ibunya|putrinya|ayah|ibu|wahai|jumlah|teks|kali|foto|segar|pahit|sifatnya|terjaga|tetap|kini|dulu|Aristoteles|Empedokles|Yunani|Mesir|Romawi|Persia|bukti|unta|air|berat|tubuh|Ibnu|Katsir|QS|jari|kulit|darah|hewan|manusia|lain|bulat|lonjong|sebelum|menurut|kata|orang|tanah|langit|laut|gunung|bumi|awan|hujan|angin|lalat|semut|lebah|benang|rumah|susu|kotoran|ciptaan|juga|hanya|lebih|dua|tiga|satu|ribu|juta|menit|jam|hari|bulan|matahari|cahaya|perempuan|laki|ibu|anak|kitab|tulis|baca|pelajaran|simpan|berikutnya|ke-\d+)\b"


# ---------- format indeks kata langsung (T(i)/TE(i)/ws(i)/we(i) tersebar di src + film/make_timeline.py) ----------
# en/edits.py IMAP = {indeks kata ID: indeks kata EN}. Jangkar otomatis: kata pembuka tiap adegan (ID <-> EN) + kedua ujung.
# Indeks ID tanpa jangkar diinterpolasi linear di antara jangkar terdekat. Fungsi waktu di src diganti ims()/ime() (src/imap.ts),
# lambda di make_timeline.py diganti _t() (film/imap.json), jadi indeks ID di kode/larik data tidak perlu diubah satu per satu.
ACC_TS = re.compile(r"(?m)^(export )?const (\w+) = \(i: number\) => (\w+)\[i\]\.(s|e);")
ACC_PY = re.compile(r"\b(\w+)\s*=\s*lambda i\s*:\s*W\[i\]\['(s|e)'\]")


def openers(cues_path):
    c = json.load(open(cues_path, encoding="utf-8"))
    W, out = c["words"], []
    for s in c["scenes"][:-1]:  # adegan terakhir = end card
        i = next((k for k, w in enumerate(W) if w["s"] >= s["start"] - 1e-6), None)
        if i is not None and (not out or i > out[-1]):
            out.append(i)
    return out, len(W)


def anchors(proj, IMAP):
    """[(id, en)] urut, tanpa duplikat; IMAP menimpa jangkar adegan; ujung (nID, nEN) virtual."""
    oi, ni = openers(os.path.join(proj, "film-remotion", "public", "cues.json"))
    oe, ne = openers(os.path.join(proj, "en", "film-remotion", "public", "cues.json"))
    A = {0: 0}
    if len(oi) == len(oe):
        A.update(zip(oi, oe))
    else:
        print(f"catatan: jumlah adegan ID {len(oi)} != EN {len(oe)}; jangkar adegan dilewati")
    A.update({int(k): int(v) for k, v in IMAP.items()})
    A[ni] = ne
    return sorted(A.items()), ni, ne


def imap_x(A, i):
    for (a0, b0), (a1, b1) in zip(A, A[1:]):
        if i <= a1:
            return b0 + (i - a0) * (b1 - b0) / (a1 - a0) if a1 > a0 else b1
    return A[-1][1]


def imap_t(A, W, i, k="s"):
    x = imap_x(A, i)
    j, f = int(x), x - int(x)
    if j >= len(W) - 1:
        return W[-1][k]
    return W[j][k] + f * (W[j + 1][k] - W[j][k])


IMAP_TS = '''// VERSI EN (dibuat `tools/en_project.py tsx`): indeks kata versi ID -> waktu kata EN.
// Jangkar [ID, EN] = en/edits.py IMAP + kata pembuka adegan; indeks ID di antaranya diinterpolasi linear.
import cues from "../public/cues.json";
const WEN = cues.words as { s: number; e: number }[];
const A: [number, number][] = __A__;
export const ix = (i: number) => {
  for (let k = 0; k < A.length - 1; k++) {
    const [a0, b0] = A[k], [a1, b1] = A[k + 1];
    if (i <= a1) return a1 > a0 ? b0 + ((i - a0) * (b1 - b0)) / (a1 - a0) : b1;
  }
  return A[A.length - 1][1];
};
const at = (i: number, k: "s" | "e") => {
  const x = ix(i), j = Math.floor(x), f = x - j;
  if (j >= WEN.length - 1) return WEN[WEN.length - 1][k];
  return WEN[j][k] + f * (WEN[j + 1][k] - WEN[j][k]);
};
export const ims = (i: number) => at(i, "s");
export const ime = (i: number) => at(i, "e");
// waktu kata EN langsung (untuk kode yang mengulang kata EN sendiri, mis. caption)
export const rws = (i: number) => WEN[i].s;
export const rwe = (i: number) => WEN[i].e;
'''

IMAP_PY = '''
# VERSI EN (tools/en_project.py sfx): indeks kata ID -> waktu kata EN (film/imap.json = jangkar dari en/edits.py IMAP)
import json as _json
_IM = _json.load(open('film/imap.json'))
def _x(i):
    for (a0, b0), (a1, b1) in zip(_IM, _IM[1:]):
        if i <= a1: return b0 + (i - a0) * (b1 - b0) / (a1 - a0) if a1 > a0 else b1
    return _IM[-1][1]
def _t(i, k):
    x = _x(i); j = int(x); f = x - j; n = len(W)
    if j >= n - 1: return W[n - 1][k]
    return W[j][k] + f * (W[j + 1][k] - W[j][k])
'''


def acc_rewrite(src, rel="./imap"):
    """Ganti definisi fungsi waktu indeks kata dengan versi IMAP + import. Kembalikan (src, nama fungsi)."""
    names = [m.group(2) for m in ACC_TS.finditer(src)]
    if not names:
        return src, []
    used = set()

    def rep(m):
        f = "ims" if m.group(4) == "s" else "ime"
        used.add(f)
        return f"{m.group(1) or ''}const {m.group(2)} = (i: number) => {f}(i); // EN: indeks kata ID -> waktu kata EN (imap.ts)"
    src = ACC_TS.sub(rep, src)
    last = [m.end() for m in re.finditer(r"(?m)^import [^;]*;[ \t]*$", src)][-1]
    src = src[:last] + f'\nimport {{ {", ".join(sorted(used))} }} from "{rel}";' + src[last:]
    return src, names


def imap_import_fix(src):
    """Import dari ./imap hanya nama yang benar-benar dipakai (hindari TS6133 setelah EDITS)."""
    m = re.search(r'(?m)^import \{ ([^}]*) \} from "\./imap";$', src)
    if not m:
        return src
    rest = src[:m.start()] + src[m.end():]
    names = [n for n in ("ims", "ime", "rws", "rwe", "ix") if re.search(rf"(?<![\w.]){n}\(", rest)]
    src = src[:m.start()] + f'import {{ {", ".join(names)} }} from "./imap";' + src[m.end():]
    # larik kata ID yang kini tidak dipakai lagi (fungsi waktu pindah ke imap.ts): hindari TS6133
    for d in re.finditer(r"(?m)^const (\w+) = (?:cues\.words|WORDS|WD)\b.*$", src):
        if len(re.findall(rf"(?<![\w.]){d.group(1)}\b", src)) == 1:
            src = src[:d.end()] + f"\nvoid {d.group(1)}; // EN: waktu kata lewat imap.ts" + src[d.end():]
            break
    return src


def imap_used(proj):
    """Indeks literal yang dipakai fungsi waktu di src + make_timeline.py versi ID: {indeks: [lokasi]}.
    Nama fungsi waktu dikumpulkan dari semua file src (bisa didefinisikan di time.ts lalu diimpor)."""
    src = os.path.join(proj, "film-remotion", "src")
    files = [f for f in glob.glob(os.path.join(src, "*.ts*")) if not f.endswith("timing.ts")] + [os.path.join(proj, "film", "make_timeline.py")]
    files = [f for f in files if os.path.exists(f)]
    texts = {f: open(f, encoding="utf-8").read() for f in files}
    names = set()
    for f, s in texts.items():
        names |= {m.group(2) for m in ACC_TS.finditer(s)} | {m.group(1) for m in ACC_PY.finditer(s)}
    out = {}
    for f, s in texts.items():
        for n in names:
            for m in re.finditer(rf"(?<![\w.]){n}\((\d+)\)", s):
                out.setdefault(int(m.group(1)), set()).add(os.path.basename(f))
    return out


def imaphint(proj):
    """Bantu mengisi IMAP: tiap indeks ID yang dipakai -> kata ID + konteks, tebakan indeks EN (proporsional per adegan) + konteks."""
    en = os.path.join(proj, "en")
    WI = json.load(open(os.path.join(proj, "film-remotion", "public", "cues.json"), encoding="utf-8"))["words"]
    WE = json.load(open(os.path.join(en, "film-remotion", "public", "cues.json"), encoding="utf-8"))["words"]
    cfg = {}
    ep = os.path.join(en, "edits.py")
    if os.path.exists(ep):
        exec(open(ep, encoding="utf-8").read(), cfg)
    A, ni, ne = anchors(proj, cfg.get("IMAP", {}))
    Ad = dict(A)
    oi, _ = openers(os.path.join(proj, "film-remotion", "public", "cues.json"))
    ctx = lambda W, i: " ".join(("[" + W[k]["w"] + "]" if k == i else W[k]["w"]) for k in range(max(0, i - 3), min(len(W), i + 4)))
    for i in sorted(imap_used(proj)):
        if i >= ni:
            continue
        g = Ad.get(i, round(imap_x(A, i)))
        sc = sum(1 for o in oi if o <= i)
        mark = "=" if i in cfg.get("IMAP", {}) else ("A" if i in Ad else "~")
        print(f"S{sc:<2} {i:>3}{mark} {ctx(WI, i):<60} -> {g:>3} {ctx(WE, min(g, len(WE) - 1))}")


def tsx_imap(proj, en, cfg, s, miss):
    """Format indeks kata langsung: Video.tsx + file src lain yang punya fungsi waktu, imap.ts, film/imap.json."""
    A, ni, ne = anchors(proj, cfg.get("IMAP", {}))
    inv = [(a, b) for a, b in zip(A, A[1:]) if b[1] < a[1]]
    for a, b in inv:
        miss.append(f"IMAP TERBALIK: ID {a[0]}->EN {a[1]} tapi ID {b[0]}->EN {b[1]} (ramp/win bisa error; pilih kata EN lain)")
    dst = os.path.join(en, "film-remotion", "src")
    open(os.path.join(dst, "imap.ts"), "w", encoding="utf-8").write(IMAP_TS.replace("__A__", json.dumps([list(x) for x in A])))
    json.dump([list(x) for x in A], open(os.path.join(en, "film", "imap.json"), "w"))
    s, names = acc_rewrite(s)
    srcd = os.path.join(proj, "film-remotion", "src")
    if not names and not any(ACC_TS.search(open(f, encoding="utf-8").read()) for f in glob.glob(os.path.join(srcd, "*.ts*")) if not f.endswith("timing.ts")):
        miss.append("IMAP: tidak ada fungsi waktu `const X = (i: number) => WD[i].s;` di src")
    used = imap_used(proj)
    expl = set(int(k) for k in cfg.get("IMAP", {}))
    auto = set(a for a, _ in A)
    interp = sorted(i for i in used if i not in auto and i < ni)
    print(f"IMAP: {len(A)} jangkar ({len(expl)} manual), {len(used)} indeks literal dipakai, {len(interp)} diinterpolasi"
          + (f": {interp}" if interp else ""))
    return s, names


def tsx(proj):
    """Build en/film-remotion/src/Video.tsx from the Indonesian Video.tsx + en/edits.py (N, K, NEXT, EDITS). Re-runnable."""
    en = os.path.join(proj, "en")
    cfg = {}
    exec(open(os.path.join(en, "edits.py"), encoding="utf-8").read(), cfg)
    if "IMAP" in cfg:
        cfg.setdefault("K", {})
    N, K, EDITS, NEXT = cfg["N"], cfg["K"], cfg.get("EDITS", []), cfg.get("NEXT", cfg["N"] + 1)
    s = open(os.path.join(proj, "film-remotion", "src", "Video.tsx"), encoding="utf-8").read()
    miss = []
    imapm = "IMAP" in cfg
    timing = not imapm and "\nconst K = {" not in s and os.path.exists(os.path.join(proj, "film-remotion", "src", "timing.ts"))
    cam_ts = False
    acc_names = []
    if timing:
        tsx_timing(proj, en, K, cfg.get("TEDITS", []), miss)
    if imapm:
        s, acc_names = tsx_imap(proj, en, cfg, s, miss)

    def R(a, b, cnt=1, need=True):
        nonlocal s
        c = s.count(a)
        if c != cnt and (need or c):
            miss.append(f"{c}x (mau {cnt}): {a[:90]}")
            return
        s = s.replace(a, b)

    def RX(pat, rep, flags=0):
        nonlocal s
        s = re.sub(pat, rep, s, flags=flags)

    s = (f"// VERSI EN (Series: Could a Human Write This? · {N}), dibuat `tools/en_project.py tsx` dari Video.tsx Indonesia + en/edits.py.\n"
         "// Beda: narasi & teks Inggris, latar dibalik (Bg) + zoom 105%, animasi latar 103%, transisi zoom-out, grading soft-light.\n") + s
    RX(r"SERI: BUKAN KARANGAN MANUSIA · \d+(?:/\d+)?", f"SERIES: COULD A HUMAN WRITE THIS? · {N}")
    BG = ('\n// Versi EN: Bg = latar dibalik kiri-kanan + zoom 105%; animasi latar 103%\nconst BT = 1.03;\n'
          'const Bg: React.FC<{ children: React.ReactNode }> = ({ children }) => (\n'
          '  <AbsoluteFill style={{ transform: "scaleX(-1) scale(1.05)" }}>{children}</AbsoluteFill>\n);\n')
    if imapm:  # tanpa kamera/K: Bg dipasang manual lewat EDITS di lapisan latar
        last = [m.end() for m in re.finditer(r"(?m)^import [^;]*;[ \t]*$", s)][-1]
        s = s[:last] + "\n" + BG + s[last:]
    elif timing:
        last = [m.end() for m in re.finditer(r"(?m)^import [^;]*;[ \t]*$", s)][-1]
        s = s[:last] + "\n" + BG + s[last:]
        # kamera 105%: kamera-virtual di dalam cam() (label/gelembung yang memakai scr(c, ...) tetap menempel; goyang beda fase),
        # toon 2D di komponen Cam (+ arah slide Layer dibalik)
        CAMV = "return { ...c, z: c.z * (1 + 0.012 * Math.sin(t * 0.8)) };"
        CAMT = "transform: `translate(${(tx ?? ox) - ox}px, ${(ty ?? oy) - oy}px) scale(${z})`"
        if CAMV in s:
            R(CAMV, "return { ...c, z: c.z * 1.05 * (1 + 0.012 * Math.sin(t * 0.8 * BT + 1.3)) };")
        elif CAMT in s:
            R(CAMT, "transform: `translate(${(tx ?? ox) - ox}px, ${(ty ?? oy) - oy}px) scale(${z * 1.05})`")
            R("(x) => x * x * (3 - 2 * x))) * 1100 : 0) - (slideOut ? ramp(t, b - 0.25, b + 0.2, (x) => x * x * (3 - 2 * x)) * 1100 : 0);",
              "(x) => x * x * (3 - 2 * x))) * -1100 : 0) - (slideOut ? ramp(t, b - 0.25, b + 0.2, (x) => x * x * (3 - 2 * x)) * -1100 : 0);", need=False)
        elif CAMV in open(os.path.join(proj, "film-remotion", "src", "cam.ts"), encoding="utf-8").read() if os.path.exists(os.path.join(proj, "film-remotion", "src", "cam.ts")) else False:
            cam_ts = True  # cam() ada di cam.ts: ditulis ulang di bawah
        else:
            miss.append("kamera: tidak ada cam() kamera-virtual maupun Cam toon; tambah zoom 105% manual")
    else:
        a = s.index("\nconst K = {")
        b = s.index("};", a)
        body = ",\n  ".join(", ".join(f"{k}: {v}" for k, v in list(K.items())[i:i + 8]) for i in range(0, len(K), 8))
        s = s[:a] + BG + f"const K = {{\n  {body},\n" + s[b:]
    # langit/bintang/awan latar: tiap baris berdiri sendiri dibungkus Bg, animasinya 103%
    RX(r"(?m)^(\s*)<(Sky|Stars|Clouds) ([^\n<>]*?)/>[ \t]*$",
       lambda m: f"{m.group(1)}<Bg><{m.group(2)} {m.group(3).replace('t={t}', 't={t * BT}')}/></Bg>")
    # teks tetap seri
    for a_, b_ in [("Ia tak bisa membaca", "He couldn't read"), ("dan menulis…", "or write…"), ("lalu siapa yang", "so who"),
                   ("mengajarinya?", "taught him?"), ("Download sekarang", "Follow for more"), ('"*SIMPAN*"', '"SAVE *THIS"'),
                   ('"*SIMPAN"', '"SAVE *THIS"'), ("QS. Al-'Ankabut: 48", "Al-'Ankabut 29:48"), ("QS. An-Najm: 3–4", "An-Najm 53:3–4")]:
        s = s.replace(a_, b_)
    RX(r'text="TAK PERNAH \| \*MEMBACA \*& \*MENULIS" y=\{(\d+)\} size=\{\d+\}', r'text="NEVER READ, | *NEVER *WROTE" y={\1} size={76}')
    RX(r'id="(?:Engkau|Dan engkau)[^"]*"', 'id="And you did not recite before it any scripture, nor did you inscribe one with your right hand."')
    RX(r'id="[^"]*wahyu[^"]*"', 'id="It is not but a revelation revealed."')
    RX(r"BERIKUTNYA · \d+", f"NEXT · EPISODE {NEXT}")
    rootsrc = open(os.path.join(proj, "film-remotion", "src", "Root.tsx"), encoding="utf-8").read()
    rc = re.search(r"component=\{(\w+)\}", rootsrc)
    m = re.search(rf"export const ({rc.group(1)}): React.FC", s) if rc else None
    m = m or re.search(r"export const (\w+): React.FC", s)
    name = m.group(1)
    s = s.replace(f"export const {name}: React.FC", f"export const {name}EN: React.FC")
    R("scale: String(interpolate(lt, [0, s.end - s.start], [1, 1.04], clamp)),", "scale: String(interpolate(lt, [0, s.end - s.start], [1.05, 1.005], clamp)),", need=not (timing or imapm))
    RX(r"rotate: `\$\{\(i % 2 \? -0\.5 : 0\.5\)", "rotate: `${(i % 2 ? 0.45 : -0.45)")
    GRADE = ('<AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,150,80,0.10), rgba(90,40,140,0.08))", '
             'mixBlendMode: "soft-light", pointerEvents: "none" }} />')
    if timing or imapm:
        i = s.find("\n      <Vignette k=")
        if i < 0 and cfg.get("GRADE_AT"):  # format indeks kata tanpa Vignette: sisipkan sebelum baris ini (edits.py)
            i = s.find("\n" + cfg["GRADE_AT"])
        if i < 0:
            miss.append("grading: <Vignette k= tidak ada (isi GRADE_AT di edits.py = awal baris sesudah lapisan latar)")
        else:
            s = s[:i] + "\n      " + GRADE + s[i:]
    else:
        R("      <Leaks t={t} />\n", "      " + GRADE + "\n      <Leaks t={t} />\n")
    for e in EDITS:
        R(e[0], e[1], e[2] if len(e) > 2 else 1)
    if "<Bg>" not in s:  # mis. toon 2D: tidak ada Sky/Stars/Clouds yang dibungkus, jadi helper Bg tidak disisipkan (hindari TS6133)
        s = s.replace(BG, "\n// Versi EN: tanpa lapisan Bg (kamera 105% + grading)\nconst BT = 1.03;\n" if "* BT" in s else "\n// Versi EN: tanpa lapisan Bg (kamera 105% + grading)\n", 1)
    dst = os.path.join(en, "film-remotion", "src")
    if cam_ts:
        c = open(os.path.join(proj, "film-remotion", "src", "cam.ts"), encoding="utf-8").read()
        c = c.replace("return { ...c, z: c.z * (1 + 0.012 * Math.sin(t * 0.8)) };", "return { ...c, z: c.z * 1.05 * (1 + 0.012 * Math.sin(t * 0.8 * 1.03 + 1.3)) };  // EN: kamera 105%, goyang beda fase")
        open(os.path.join(dst, "cam.ts"), "w", encoding="utf-8").write(c)
    # FEDITS = {"hud71.tsx": [(lama, baru[, jumlah]), ...]}: teks di file src lain (dibangun ulang dari versi ID setiap kali)
    fed = dict(cfg.get("FEDITS", {}))
    if imapm:  # file src lain yang punya fungsi waktu indeks kata ikut ditulis ulang
        for f in sorted(glob.glob(os.path.join(proj, "film-remotion", "src", "*.ts*"))):
            fn = os.path.basename(f)
            if fn not in ("Video.tsx", "imap.ts", "timing.ts") and ACC_TS.search(open(f, encoding="utf-8").read()):
                fed.setdefault(fn, [])
    for fn, eds in fed.items():
        fs = open(os.path.join(proj, "film-remotion", "src", fn), encoding="utf-8").read()
        if imapm:
            fs, nm = acc_rewrite(fs)
            acc_names += nm
        for e in eds:
            c, want = fs.count(e[0]), (e[2] if len(e) > 2 else 1)
            if c != want:
                miss.append(f"FEDITS {fn} {c}x (mau {want}): {e[0][:80]}")
                continue
            fs = fs.replace(e[0], e[1])
        open(os.path.join(dst, fn), "w", encoding="utf-8").write(imap_import_fix(fs) if imapm else fs)
    if imapm:
        s = imap_import_fix(s)
    open(os.path.join(dst, "Video.tsx"), "w", encoding="utf-8").write(s)
    root = open(os.path.join(proj, "film-remotion", "src", "Root.tsx"), encoding="utf-8").read()
    open(os.path.join(dst, "Root.tsx"), "w", encoding="utf-8").write(re.sub(rf"\b{name}\b", name + "EN", root))
    print(f"komposisi {name}EN · {s.count('<Bg>')} lapisan Bg")
    if imapm:
        if "<Bg>" not in s and "scaleX(-1) scale(1.05)" not in s.replace(BG, ""):
            miss.append("sidik digital: belum ada lapisan latar dibalik (bungkus latar dengan <Bg> lewat EDITS)")
        # kode yang memakai indeks kata secara tidak langsung: indeks EN (caption) atau literal di luar fungsi waktu
        acc_names = list(set(acc_names) | {m.group(2) for f in glob.glob(os.path.join(proj, "film-remotion", "src", "*.ts*")) if not f.endswith("timing.ts") for m in ACC_TS.finditer(open(f, encoding="utf-8").read())})
        for fn in ["Video.tsx"] + list(fed):
            txt = open(os.path.join(dst, fn), encoding="utf-8").read()
            for i, line in enumerate(txt.split("\n"), 1):
                if "imap" in line or line.strip().startswith("//"):
                    continue
                dyn = [m.group(0) for n in set(acc_names) for m in re.finditer(rf"(?<![\w.]){n}\((?!\d+\))[^()]*(?:\([^()]*\))?[^()]*\)", line)]
                lit = re.findall(r"\bWD?\[\d+\]|\bi [<>]=? \d+|\.slice\(\d+", line)
                if dyn or lit:
                    print(f"CEK {fn}:{i}: {', '.join(dyn + lit)[:120]}")
    for x in miss:
        print("TIDAK KENA", x)
    for i, line in enumerate(s.split("\n"), 1):
        if line.strip().startswith("//") or "import" in line:
            continue
        frags = [a or b for a, b in re.findall(r'>([^<>{}]+)<|"([^"]{3,})"', line)]
        bare = line.strip()
        if bare and not bare.startswith(("<", "{", "}", ")", "//")) and "=" not in bare and "(" not in bare and not re.search(r"\w+: [\d.]+", bare):
            frags.append(re.sub(r"<[^>]*>", " ", bare))
        for t in frags:
            t = t.replace("_", " ")
            if re.search(ID_WORDS, t, re.I):
                print(f"SISA? {i}: {t.strip()[:100]}")


def tsx_timing(proj, en, K, TEDITS, miss):
    """en timing.ts = Indonesian timing.ts with the K block rebuilt from en/edits.py K (same keys) + TEDITS."""
    s = open(os.path.join(proj, "film-remotion", "src", "timing.ts"), encoding="utf-8").read()
    a = s.index("  const K = {")
    b = s.index("\n  };", a)
    old = list(dict.fromkeys(re.findall(r"(?<![\w.])(\w+): ", s[a + len("  const K = {"):b])))  # semua kunci (kw(...) maupun nilai lain, mis. g1)
    vid = open(os.path.join(proj, "film-remotion", "src", "Video.tsx"), encoding="utf-8").read()
    used = lambda k: re.search(rf"\bK\.{k}\b", s[:a] + s[b:] + vid)
    lost, extra = [k for k in old if k not in K], [k for k in K if k not in old]
    K = dict(K)
    for k in [k for k in lost if not used(k)]:  # kunci yang tidak dipakai di mana pun cukup diisi 0
        K[k] = 0
    lost = [k for k in lost if used(k)]
    if lost:
        miss.append(f"K timing.ts: kunci ID yang DIPAKAI tidak ada di edits.py K: {lost}")
    if extra:
        print(f"catatan: kunci baru (tidak ada di ID): {extra}")
    body = "\n".join("    " + ", ".join(f"{k}: {v}" for k, v in list(K.items())[i:i + 6]) + "," for i in range(0, len(K), 6))
    s = s[:a] + "  // VERSI EN: K dari kata Inggris (en/edits.py), nama kunci sama dengan versi ID\n  const K = {\n" + body + s[b:]
    for e in TEDITS:
        c, want = s.count(e[0]), (e[2] if len(e) > 2 else 1)
        if c != want:
            miss.append(f"TEDITS {c}x (mau {want}): {e[0][:90]}")
            continue
        s = s.replace(e[0], e[1])
    open(os.path.join(en, "film-remotion", "src", "timing.ts"), "w", encoding="utf-8").write(s)
    print(f"timing.ts: {len(K)} kunci K (ID {len(old)})")


def sfx(proj):
    """Kamera-virtual projects: en/shots/k.txt from the EN timing.ts, then the Indonesian film/make_timeline.py run in en/
    (its SFX follow the English event times), plus the EN music bed. Optional en/edits.py DROPS = [(ev_or_sec, ev_or_sec), ...]."""
    proj = os.path.abspath(proj)
    en = os.path.join(proj, "en")
    os.makedirs(os.path.join(en, "shots"), exist_ok=True)
    mt = os.path.join(en, "film", "make_timeline.py")
    cfg = {}
    exec(open(os.path.join(en, "edits.py"), encoding="utf-8").read(), cfg)
    ev = {}
    if "IMAP" in cfg:
        # format indeks kata: make_timeline.py ID dibangun ulang tiap kali (lambda waktu -> _t IMAP) + PYEDITS
        if not os.path.exists(os.path.join(en, "film", "imap.json")):
            sys.exit("film/imap.json belum ada: jalankan `tsx` dulu")
        p = open(os.path.join(proj, "film", "make_timeline.py"), encoding="utf-8").read()
        lines, done = p.split("\n"), False
        for k, line in enumerate(lines):
            if ACC_PY.search(line):
                lines[k] = ACC_PY.sub(lambda m: f"{m.group(1)}=lambda i:_t(i,'{m.group(2)}')", line)
                if not done:
                    lines[k] += IMAP_PY
                    done = True
        p = "\n".join(lines)
        if not done:
            sys.exit("make_timeline.py ID tidak punya `X=lambda i:W[i]['s']`")
        for e in cfg.get("PYEDITS", []):
            c, want = p.count(e[0]), (e[2] if len(e) > 2 else 1)
            if c != want:
                print(f"TIDAK KENA PYEDITS {c}x (mau {want}): {e[0][:80]}")
                continue
            p = p.replace(e[0], e[1])
        for m in re.finditer(r"\bW\[\d+\]", p):
            print("CEK make_timeline.py: indeks langsung", m.group(0))
        open(mt, "w", encoding="utf-8").write(p)
        A = json.load(open(os.path.join(en, "film", "imap.json")))
        WE = [{"s": w["s"], "e": w["e"]} for w in json.load(open(os.path.join(en, "film-remotion", "public", "cues.json"), encoding="utf-8"))["words"]]
    elif not os.path.exists(mt):
        shutil.copy(os.path.join(proj, "film", "make_timeline.py"), mt)
    if "IMAP" not in cfg:
        r = sh("node", "--experimental-strip-types", "--no-warnings", os.path.join(ROOT, "skills", "kamera-virtual", "scripts", "k.mts"), en)
        if r.returncode:
            sys.exit(r.stderr)
    r = sh("/usr/bin/python3", "-I", "film/make_timeline.py", cwd=en)
    if r.returncode:
        sys.exit(r.stderr)
    if "IMAP" not in cfg:
        ev = {l.split(":")[0]: float(l.split(":")[1]) for l in open(os.path.join(en, "shots", "k.txt")) if ":" in l}

    def val(x):  # DROPS: detik, nama event (k.txt), atau "s120"/"e159" = awal/akhir kata ID 120/159 lewat IMAP
        if isinstance(x, str) and re.fullmatch(r"[se]\d+", x) and "IMAP" in cfg:
            return imap_t(A, WE, int(x[1:]), x[0])
        return ev[x] if isinstance(x, str) else float(x)
    p = os.path.join(en, "film", "timeline.json")
    T = json.load(open(p))
    T["bed"] = dict(EN_BED, drops=[[round(val(a) - 0.1, 2), round(val(b) + 0.2, 2)] for a, b in cfg.get("DROPS", [])])
    json.dump(T, open(p, "w"), indent=1)
    print(f"{len(ev)} event, {len(T['sfx'])} SFX, durasi {T['duration']}, drop musik {T['bed']['drops']}\n"
          f"Berikutnya: /usr/bin/python3 -I tools/mix.py --project {en} && tools/en_project.py loudnorm {proj}")


def autosfx(proj):
    """Add accent SFX to en/film/timeline.json from the EN Video.tsx: whoosh on every Title onset, thunk on cards/pills,
    riser -> impact + clink at each verse start. Skips spots that already have a similar SFX (run after remap)."""
    en = os.path.join(proj, "en")
    src = open(os.path.join(en, "film-remotion", "src", "Video.tsx"), encoding="utf-8").read()
    K = kmap(os.path.join(en, "film-remotion", "src", "Video.tsx"))
    cues = json.load(open(os.path.join(en, "film-remotion", "public", "cues.json"), encoding="utf-8"))
    S, ay = cues["scenes"], cues.get("ayat", [])

    def ev(expr):
        e = re.sub(r"K\.(\w+)", lambda m: str(K[m.group(1)]), expr)
        e = re.sub(r"S\[(\d+)\]\.(start|end)", lambda m: str(S[int(m.group(1))][m.group(2)]), e)
        e = re.sub(r"\bA(\d)\.(s|e)\b", lambda m: str(ay[int(m.group(1)) - 1][m.group(2)]) if len(ay) >= int(m.group(1)) else "x", e)
        e = e.replace("END", str(S[-1]["start"]))
        try:
            return round(float(eval(e, {"__builtins__": {}})), 3)
        except Exception:
            return None

    p = os.path.join(en, "film", "timeline.json")
    T = json.load(open(p))
    have = T["sfx"]

    def near(t, kinds, d):
        return any(abs(x["t"] - t) < d and x["kind"] in kinds for x in have)

    add = []
    for expr in re.findall(r"<Title t=\{t\} at=\{([^}]+)\}", src):
        t = ev(expr)
        if t is not None and t > 0.5 and not near(t, ("whoosh",), 0.35):
            add.append(dict(t=max(0, t), kind="whoosh", gain=0.06, dur=0.5))
    for comp, g in (("DateCard", 0.06), ("AyahCard", 0.06), ("Pill", 0.04)):
        for expr in re.findall(rf"<{comp} t=\{{t\}} at=\{{([^}}]+)\}}", src):
            t = ev(expr)
            if t is not None and t > 0.5 and not near(t, ("thunk", "klik", "pop"), 0.3):
                add.append(dict(t=t + 0.15, kind="thunk", gain=g))
    for a in ay:
        if not near(a["s"], ("riser",), 1.0):
            add.append(dict(t=round(a["s"] - 1.1, 3), kind="riser", gain=0.04, until=round(a["s"] - 0.05, 3)))
        add += [dict(t=a["s"], kind="impact", gain=0.06), dict(t=a["s"] + 0.01, kind="clink", gain=0.04, pitch=1.6)]
    for x in add:  # no duplicates among the new ones either
        if not any(abs(y["t"] - x["t"]) < 0.2 and y["kind"] == x["kind"] for y in have):
            have.append(x)
    have.sort(key=lambda x: x["t"])
    json.dump(T, open(p, "w"), indent=1)
    print(f"{len(have)} SFX (ditambah otomatis). Tambahkan manual: riser->impact di kata hook, riser sebelum refrein, SFX tema.")


def lufs(path):
    out = sh("ffmpeg", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-").stderr
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", out)
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", out)
    return (float(i[-1]) if i else None), (float(p[-1]) if p else None)


def loudnorm(proj):
    en = os.path.join(proj, "en")
    src, dst = os.path.join(en, "film", "audio.wav"), os.path.join(en, "film-remotion", "public", "narasi.wav")
    out = sh("ffmpeg", "-i", src, "-af", "loudnorm=I=-14:TP=-1.0:LRA=11:print_format=json", "-f", "null", "-").stderr
    j = json.loads(out[out.rindex("{"):out.rindex("}") + 1])
    af = (f"loudnorm=I=-14:TP=-1.0:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
          f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    r = sh("ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", af, "-ar", "48000", dst)
    if r.returncode:
        sys.exit(r.stderr)
    i, p = lufs(dst)
    music = os.path.join(en, "film", "music-only.wav")
    sh("ffmpeg", "-y", "-loglevel", "error", "-i", src, "-i", os.path.join(en, "film", "audio-nomusic.wav"),
       "-filter_complex", "[1]volume=-1[n];[0][n]amix=inputs=2:normalize=0", music)
    mi, _ = lufs(music)
    os.remove(music)
    print(f"{dst}: {i} LUFS, peak {p} dBFS · musik saja {mi} LUFS (target sekitar -24, yaitu ±10 dB di bawah total)")


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == "status":
        status()
    elif a[0] in ("init", "words", "remap", "loudnorm", "tsx", "autosfx", "sfx", "imaphint") and len(a) == 2:
        {"init": init, "words": words, "remap": remap, "loudnorm": loudnorm, "tsx": tsx, "autosfx": autosfx, "sfx": sfx,
         "imaphint": imaphint}[a[0]](a[1].rstrip("/"))
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
