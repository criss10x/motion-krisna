"""Ganti SATU kalimat di narasi TTS tanpa merekam ulang seluruh narasi (pola #67 dan #68, Nov 2026).

Kapan dipakai: user mengubah satu kalimat, atau TTS salah ucap di satu kalimat (#68: "menyedihkan" terbaca "menyakiti").
1. Buat 3-4 take kalimat itu saja (voice sama, STYLE sama + catatan "lanjutan, bukan pembuka"), lalu transkrip (JSON words).
2. Pilih take yang pitch/warna suaranya paling dekat dengan narasi di sekitarnya (dengar + median pitch).
   Samakan sample rate patch dengan narasi dulu (ffmpeg -ar).
3. Sambung:
   /usr/bin/python3 -I splice.py BASE.wav BASE.json PATCH.wav PATCH.json I0 I1 OUT
   I0..I1 = indeks kata (0-based, inklusif) kalimat lama di BASE.json.
   Hasil: OUT.wav + OUT.json. Jeda sebelum/sesudah kalimat dipertahankan, crossfade 25 ms di tengah jeda,
   dan timestamp kata sesudahnya ikut bergeser.
4. Transkrip ulang daerah sambungan. Geser indeks kata/cue sesudahnya kalau jumlah kata berubah,
   lalu remix SFX (−14 LUFS) dan render ulang.
"""
import json, sys, wave
import numpy as np


def load(p):
    with wave.open(p) as w:
        assert w.getnchannels() == 1 and w.getsampwidth() == 2, "WAV harus mono 16-bit"
        return w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64)


def main(base_wav, base_json, patch_wav, patch_json, i0, i1, out):
    i0, i1 = int(i0), int(i1)
    sr, a = load(base_wav); W = json.load(open(base_json, encoding="utf-8"))["words"]
    sr2, b = load(patch_wav); J = json.load(open(patch_json, encoding="utf-8"))["words"]
    assert sr == sr2, f"sample rate beda: {sr} vs {sr2} (ffmpeg -ar {sr})"
    assert 0 < i0 <= i1 < len(W) - 1, "kalimat yang diganti tidak boleh kata pertama/terakhir narasi"
    m1 = (W[i0 - 1]["end"] + W[i0]["start"]) / 2      # tengah jeda sebelum kalimat lama
    m2 = (W[i1]["end"] + W[i1 + 1]["start"]) / 2      # tengah jeda sesudahnya
    pre, post = W[i0]["start"] - m1, m2 - W[i1]["end"]
    p0, p1 = J[0]["start"] - pre, J[-1]["end"] + post
    seg = b[max(0, int(p0 * sr)):int(p1 * sr)]
    if p0 < 0:
        seg = np.concatenate([np.zeros(int(-p0 * sr)), seg])
    n = int((p1 - p0) * sr)
    seg = np.concatenate([seg, np.zeros(max(0, n - len(seg)))])[:n]
    F = int(0.025 * sr); r = np.linspace(0, 1, F)
    head, tail = a[:int(m1 * sr)], a[int(m2 * sr):]
    y = np.concatenate([head[:-F], head[-F:] * (1 - r) + seg[:F] * r, seg[F:-F],
                        seg[-F:] * (1 - r) + tail[:F] * r, tail[F:]])
    with wave.open(out + ".wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes())
    off, delta = m1 - p0, (p1 - p0) - (m2 - m1)
    sh = lambda w, d: {**w, "start": round(w["start"] + d, 3), "end": round(w["end"] + d, 3)}
    new = W[:i0] + [sh(w, off) for w in J] + [sh(w, delta) for w in W[i1 + 1:]]
    json.dump({"text": " ".join(w["word"] for w in new), "words": new},
              open(out + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"sambung {m1:.2f}s..{m2:.2f}s, geser {delta:+.3f}s, durasi {len(y)/sr:.2f}s, "
          f"kata {len(W)} -> {len(new)} (indeks >= {i1 + 1} bergeser {len(J) - (i1 - i0 + 1):+d})")


if __name__ == "__main__":
    if len(sys.argv) != 8:
        sys.exit(__doc__)
    main(*sys.argv[1:])
