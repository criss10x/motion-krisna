# Generator gambar Vertex, pelan dan berurutan, dengan jeda acak antar-panggilan.
# Pakai (dari folder img/): /usr/bin/python3 -I gen_nb.py prompts/seg02.py seg02 [kunci...]
# Env: MODEL (default gemini-nano-banana-2.1), SIZE (default 2K), GAP="45,110" (jeda acak dtk)
# Cadangan: kalau 2.1 gagal 3x, gambar itu dibuat dengan Lite (1K) dan dicatat di <out>/model-log.json.
# Gambar berikutnya kembali ke 2.1. REDO_LITE=1 membuat ulang semua gambar yang tercatat Lite dengan 2.1.
import base64, json, os, random, runpy, subprocess, sys, time
HERE = os.path.dirname(os.path.abspath(__file__))
MODEL = os.environ.get("MODEL", "gemini-nano-banana-2.1")
SIZE = os.environ.get("SIZE", "2K")
GAP = [float(x) for x in os.environ.get("GAP", "45,110").split(",")]
mod = runpy.run_path(sys.argv[1])
OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
S, STYLE, WORLD = mod["S"], mod["STYLE"], mod["WORLD"]
REF_PATH = os.path.join(HERE, mod.get("REF", "style/gaya-h.jpg"))
REF = base64.b64encode(open(REF_PATH, "rb").read()).decode()
REF_MIME = "image/png" if REF_PATH.endswith(".png") else "image/jpeg"
P = subprocess.run(["gcloud", "config", "get-value", "project"], capture_output=True, text=True).stdout.strip()
FALLBACK = os.environ.get("FALLBACK", "gemini-3.1-flash-lite-image")
url = lambda m: f"https://aiplatform.googleapis.com/v1/projects/{P}/locations/global/publishers/google/models/{m}:generateContent"
LOG = os.path.join(OUT, "model-log.json")
log = json.load(open(LOG)) if os.path.exists(LOG) else {}
tok = [None, 0.0]
def token():
    if time.time() - tok[1] > 900:
        tok[0] = subprocess.run(["gcloud", "auth", "print-access-token"], capture_output=True, text=True).stdout.strip(); tok[1] = time.time()
    return tok[0]
def exists(k):
    return any(os.path.exists(os.path.join(OUT, k + e)) for e in (".png", ".jpg"))
def call(k, model, size, tries):
    body = {"contents": [{"role": "user", "parts": [{"inlineData": {"mimeType": REF_MIME, "data": REF}}, {"text": STYLE + S[k] + " " + WORLD}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "16:9", "imageSize": size}}}
    for a in range(tries):
        t0 = time.time()
        r = subprocess.run(["curl", "-s", "--max-time", "600", "-X", "POST", "-H", f"Authorization: Bearer {token()}", "-H", "Content-Type: application/json", url(model), "-d", "@-"],
                           input=json.dumps(body), capture_output=True, text=True).stdout
        try: d = json.loads(r)
        except Exception: d = {}
        parts = (d.get("candidates") or [{}])[0].get("content", {}).get("parts", [])
        img = [p for p in parts if "inlineData" in p]
        if img:
            ext = ".jpg" if "jpeg" in img[0]["inlineData"].get("mimeType", "") else ".png"
            for e in (".png", ".jpg"):
                if os.path.exists(os.path.join(OUT, k + e)): os.remove(os.path.join(OUT, k + e))
            open(os.path.join(OUT, k + ext), "wb").write(base64.b64decode(img[0]["inlineData"]["data"]))
            return f"ok {time.time() - t0:.0f}s (coba {a + 1})"
        code = d.get("error", {}).get("code")
        if code == 401: tok[1] = 0.0  # token kedaluwarsa: ambil token baru di percobaan berikutnya
        wait = random.uniform(60, 150) * (1 + a * 0.5) if code == 429 else random.uniform(20, 60)
        print(f"{k} [{model}] gagal ({code or 'timeout/kosong'}), tunggu {wait:.0f}s", flush=True)
        time.sleep(wait)
    return None
def gen(k):
    res = call(k, MODEL, SIZE, 3)
    if res:
        log[k] = MODEL
    else:
        print(f"{k}: 2.1 gagal, pakai cadangan {FALLBACK}", flush=True)
        res = call(k, FALLBACK, "1K", 3)
        if res: log[k] = FALLBACK
    json.dump(log, open(LOG, "w"), indent=1)
    return f"{k} {log.get(k, '?')} {res or 'FAIL'}"
if os.environ.get("REDO_LITE"):
    keys = [k for k, m in log.items() if m != MODEL and k in S]
else:
    keys = [k for k in (sys.argv[3:] or list(S)) if not exists(k)]
for i, k in enumerate(keys):
    print(gen(k), flush=True)
    if i < len(keys) - 1:
        g = random.uniform(*GAP); print(f"  jeda {g:.0f}s", flush=True); time.sleep(g)
print("SELESAI", flush=True)
