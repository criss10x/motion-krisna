# Edit tertarget, pelan dan berurutan, dengan jeda acak. Pakai: /usr/bin/python3 -I edit_nb.py edits.json
# edits.json = {"seg02/07-musyawarah.png": "instruksi...", ...}. Hasil: <nama>-t.png di sebelah aslinya.
import base64, json, os, random, subprocess, sys, time
MODEL = os.environ.get("MODEL", "gemini-nano-banana-2.1"); FALLBACK = "gemini-3.1-flash-lite-image"
P = subprocess.run(["gcloud", "config", "get-value", "project"], capture_output=True, text=True).stdout.strip()
tok = lambda: subprocess.run(["gcloud", "auth", "print-access-token"], capture_output=True, text=True).stdout.strip()
url = lambda m: f"https://aiplatform.googleapis.com/v1/projects/{P}/locations/global/publishers/google/models/{m}:generateContent"
J = json.load(open(sys.argv[1]))
def ed(f, model, size):
    mime = "image/png" if f.endswith(".png") else "image/jpeg"
    body = {"contents": [{"role": "user", "parts": [{"inlineData": {"mimeType": mime, "data": base64.b64encode(open(f, "rb").read()).decode()}},
            {"text": "Edit this image. " + J[f] + " Keep everything else exactly the same: same composition, style, colours and all other characters. Every head stays a plain blank round circle with no facial features."}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "16:9", "imageSize": size}}}
    for a in range(3):
        r = subprocess.run(["curl", "-s", "--max-time", "600", "-X", "POST", "-H", f"Authorization: Bearer {tok()}", "-H", "Content-Type: application/json", url(model), "-d", "@-"],
                           input=json.dumps(body), capture_output=True, text=True).stdout
        try: d = json.loads(r)
        except Exception: d = {}
        img = [p for p in (d.get("candidates") or [{}])[0].get("content", {}).get("parts", []) if "inlineData" in p]
        if img:
            ext = ".jpg" if "jpeg" in img[0]["inlineData"].get("mimeType", "") else ".png"
            out = os.path.splitext(f)[0] + "-t" + ext
            open(out, "wb").write(base64.b64decode(img[0]["inlineData"]["data"])); return f"{f} -> {out} [{model}]"
        code = d.get("error", {}).get("code"); w = random.uniform(60, 150) if code == 429 else random.uniform(20, 60)
        print(f"{f} [{model}] gagal ({code}), tunggu {w:.0f}s", flush=True); time.sleep(w)
    return None
ks = list(J)
for i, f in enumerate(ks):
    print(ed(f, MODEL, "2K") or ed(f, FALLBACK, "1K") or f + " FAIL", flush=True)
    if i < len(ks) - 1:
        g = random.uniform(45, 110); print(f"  jeda {g:.0f}s", flush=True); time.sleep(g)
print("SELESAI", flush=True)
