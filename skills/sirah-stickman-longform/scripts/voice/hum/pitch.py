import sys, subprocess, numpy as np
def load(p, sr=16000):
    raw = subprocess.run(["ffmpeg","-v","error","-i",p,"-ar",str(sr),"-ac","1","-f","f32le","-"],capture_output=True,check=True).stdout
    return np.frombuffer(raw, np.float32), sr
for p in sys.argv[1:]:
    x, sr = load(p)
    hop, win = 160, 640
    f0 = []
    for i in range(0, len(x) - win, hop):
        fr = x[i:i+win] * np.hanning(win)
        e = np.sqrt(np.mean(fr**2))
        if e < 0.01: f0.append(0); continue
        ac = np.correlate(fr, fr, "full")[win-1:]
        lo, hi = sr // 400, sr // 70
        k = lo + np.argmax(ac[lo:hi])
        f0.append(sr / k if ac[k] > 0.45 * ac[0] else 0)
    f0 = np.array(f0)
    v = f0 > 0
    segs, cur = [], 0
    for b in v:
        if b: cur += 1
        elif cur: segs.append(cur * hop / sr); cur = 0
    if cur: segs.append(cur * hop / sr)
    segs = np.array(segs)
    vf = f0[v]
    print(f"{p}: dur {len(x)/sr:.1f}s voiced {v.mean()*100:.0f}% segs {len(segs)} mean {segs.mean():.2f}s max {segs.max():.2f}s >1s:{(segs>1).sum()} f0 {np.median(vf):.0f}Hz range {np.percentile(vf,5):.0f}-{np.percentile(vf,95):.0f}")
