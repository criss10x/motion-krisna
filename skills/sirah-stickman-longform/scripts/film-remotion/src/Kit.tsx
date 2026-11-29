// Kerangka bersama untuk semua segmen longform: kamera, adegan + crossfade, stempel, kartu dalil, label bab, bingkai segmen.
// Semua waktu dalam detik relatif terhadap awal segmen (aman di dalam <Series>/<Sequence>).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { BANGERS, READEX, C, Grain, H, W, Watermark, useT } from "./Fx";

export const AMIRI = loadAmiri("normal", { weights: ["400", "700"] }).fontFamily;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.45, 0, 0.55, 1);
const BACK = Easing.out(Easing.back(1.7));
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Cues = { duration: number; scenes: { id: number; start: number; end: number }[]; words: { w: string; s: number; e: number }[] };
// Key = [detik, zoom, fokusX, fokusY]; fokus = titik gambar 0..1 yang dibawa ke tengah
export type Key = [number, number, number, number];
export type Scene = { img: string; cam: Key[]; cut?: "hard" | "whip"; fx?: React.ReactNode; nur?: React.ReactNode; shake?: number[] };

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9'À-ɏ-]/g, "").replace(/^'+|'+$/g, "");
// pencari waktu kata: k("parit") = awal kata "parit" pertama; k("parit", 2) = kemunculan ke-2; k("parit", 1, 30) = pertama setelah dtk 30
export const words = (c: Cues) => {
  const W = c.words;
  const kw = (i: number) => W[i].s;
  const k = (txt: string, nth = 1, after = 0) => {
    const parts = txt.split(" ").map(clean);
    let n = 0;
    for (let i = 0; i + parts.length <= W.length; i++) {
      if (W[i].s < after) continue;
      if (parts.every((p, j) => clean(W[i + j].w) === p) && ++n === nth) return W[i].s;
    }
    throw new Error(`kata tidak ketemu: ${txt} (${nth})`);
  };
  const ke = (txt: string, nth = 1, after = 0) => {
    const s = k(txt, nth, after);
    const i = W.findIndex((w) => w.s === s);
    return W[i + txt.split(" ").length - 1].e;
  };
  return { kw, k, ke };
};

const camAt = (cam: Key[], t: number) => {
  const ts = cam.map((k) => k[0]);
  const pick = (j: number) => (cam.length === 1 ? cam[0][j] : interpolate(t, ts, cam.map((k) => k[j]), { ...clamp, easing: INOUT }));
  return { s: pick(1), fx: pick(2), fy: pick(3) };
};

// gerak kamera standar dari awal ke akhir adegan: push (masuk), pull (keluar), pan kiri/kanan, tilt
export const move = (a: number, b: number, kind: "push" | "pull" | "panL" | "panR" | "up" | "down", fx = 0.5, fy = 0.5, z = 1.22): Key[] => {
  switch (kind) {
    case "push": return [[a, 1.02, 0.5, 0.5], [b, z, fx, fy]];
    case "pull": return [[a, z, fx, fy], [b, 1.02, 0.5, 0.5]];
    case "panL": return [[a, z, 0.62, fy], [b, z, 0.38, fy]];
    case "panR": return [[a, z, 0.38, fy], [b, z, 0.62, fy]];
    case "up": return [[a, z, fx, 0.62], [b, z, fx, 0.38]];
    case "down": return [[a, z, fx, 0.38], [b, z, fx, 0.62]];
  }
};

export const Shot: React.FC<{ src: string; cam: Key[]; shake: number; children?: React.ReactNode }> = ({ src, cam, shake, children }) => {
  const t = useT();
  const { s, fx, fy } = camAt(cam, t);
  const zoom = s * (1 + 0.006 * Math.sin(t * 1.3));
  const maxX = ((1 - 1 / zoom) / 2) * W;
  const maxY = ((1 - 1 / zoom) / 2) * H;
  const tx = Math.max(-maxX, Math.min(maxX, (0.5 - fx) * W));
  const ty = Math.max(-maxY, Math.min(maxY, (0.5 - fy) * H));
  const sx = shake * 14 * Math.sin(t * 93);
  const sy = shake * 10 * Math.cos(t * 71);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", width: W, height: H, transform: `scale(${zoom}) translate(${tx + sx}px, ${ty + sy}px)`, transformOrigin: "50% 50%" }}>
        <Img src={staticFile(src)} style={{ position: "absolute", width: W, height: H, objectFit: "cover" }} />
        {children}
      </div>
    </AbsoluteFill>
  );
};

// semua adegan satu segmen dengan crossfade XF (atau potong keras bila cut: "hard")
export const SceneTrack: React.FC<{ dir: string; scenes: Scene[]; cues: Cues; xf?: number }> = ({ dir, scenes, cues, xf = 0.4 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  const S = cues.scenes;
  const END = cues.duration;
  return (
    <>
      {scenes.map((sc, i) => {
        const st = S[i].start;
        const en = i === scenes.length - 1 ? END : S[i + 1].start + (scenes[i + 1].cut ? 0 : xf);
        const from = Math.max(0, Math.round((sc.cut || i === 0 ? st : st - xf) * fps));
        const dur = Math.max(1, Math.round(en * fps) - from);
        const opacity = sc.cut || i === 0 ? 1 : interpolate(frame, [from, from + xf * fps], [0, 1], clamp);
        const shake = (sc.shake || []).reduce((m, at) => Math.max(m, interpolate(t, [at, at + 0.05, at + 0.6], [0, 1, 0], clamp)), 0);
        // whip-pan (diadaptasi dari ReachMora 2D Long-Form): adegan lama melesat ke kiri 6 frame terakhir, adegan baru masuk dari kanan 4 frame pertama, dengan blur gerak
        let wx = 0, sig = 0;
        const endF = from + dur;
        if (scenes[i + 1]?.cut === "whip" && endF - frame <= 6) { const d = 6 - (endF - frame); wx = -(d * d) * 34; sig = d * 5; }
        if (sc.cut === "whip" && i > 0 && frame - from < 4) { const d = 4 - (frame - from); wx = d * d * 52; sig = d * 6; }
        return (
          <Sequence key={sc.img} from={from} durationInFrames={dur} layout="none">
            <AbsoluteFill style={{ opacity, transform: wx ? `translateX(${wx}px)` : undefined, filter: sig ? `blur(${sig}px)` : undefined }}>
              <Sequence from={-from} layout="none">
                <Shot src={`img/${dir}/${sc.img}.jpg`} cam={sc.cam} shake={shake}>{sc.fx}{sc.nur}</Shot>
              </Sequence>
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

// ---------- Teks stempel komik ----------
export const Stamp: React.FC<{ text: string; at: number; until: number; x: number; y: number; size: number; rot?: number; color?: string; sub?: string; count?: number }> = ({
  text, at, until, x, y, size, rot = -4, color = C.ivory, sub, count,
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const pop = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: BACK });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  const subIn = interpolate(t, [at + 0.5, at + 0.85], [0, 1], { ...clamp, easing: OUT });
  const n = count ? Math.round(count * interpolate(t, [at, at + 0.9], [0, 1], { ...clamp, easing: OUT })) : 0;
  const label = count ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + text : text;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${0.4 + 0.6 * pop})`, opacity: Math.min(pop * 1.5, 1) * fade, textAlign: "center" }}>
      <div style={{ fontFamily: `${BANGERS}, ${AMIRI}`, fontSize: size, letterSpacing: size * 0.04, color, WebkitTextStroke: `${Math.round(size / 18)}px ${C.ink}`, paintOrder: "stroke fill",
        textShadow: `${size / 14}px ${size / 14}px 0 ${C.crimson}, 0 0 ${size / 3}px rgba(0,0,0,0.55)`, whiteSpace: "nowrap", lineHeight: 1 }}>{label}</div>
      {sub ? (
        <div style={{ marginTop: size * 0.12, fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: Math.max(26, size * 0.3), color: C.gold, letterSpacing: 6,
          textShadow: "0 3px 0 #000, 0 0 14px rgba(0,0,0,0.8)", opacity: subIn, transform: `translateY(${(1 - subIn) * 14}px)`, whiteSpace: "nowrap" }}>{sub}</div>
      ) : null}
    </div>
  );
};

// ---------- Kutipan (ucapan tokoh / doa), kotak komik di bawah ----------
export const Quote: React.FC<{ text: string; at: number; until: number; who?: string; y?: number; width?: number; tone?: "ivory" | "dark" }> = ({
  text, at, until, who, y = 860, width = 1300, tone = "ivory",
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = interpolate(t, [at, at + 0.4], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  const dark = tone === "dark";
  return (
    <div style={{ position: "absolute", left: W / 2, top: y, width, transform: `translate(-50%, -50%) translateY(${(1 - p) * 30}px) rotate(-0.6deg)`, opacity: p * fade }}>
      <div style={{ background: dark ? "rgba(20,16,12,0.86)" : "rgba(255,246,224,0.95)", border: `5px solid ${C.ink}`, borderRadius: 18, padding: "22px 40px",
        boxShadow: `8px 8px 0 ${C.crimson}`, fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: dark ? C.ivory : C.ink, textAlign: "center" }}>
        “{text}”
      </div>
      {who ? (
        <div style={{ marginTop: 10, textAlign: "right", fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 26, color: C.gold, letterSpacing: 3, textShadow: "0 2px 0 #000, 0 0 10px rgba(0,0,0,0.9)" }}>{who}</div>
      ) : null}
    </div>
  );
};

// ---------- Kartu dalil: ayat Arab + rujukan ----------
export const DalilCard: React.FC<{ at: number; until: number; ar: string[]; refText: string; y?: number; size?: number }> = ({ at, until, ar, refText, y = 300, size = 54 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.5) return null;
  const p = interpolate(t, [at, at + 0.7], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.45], [1, 0], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, background: "radial-gradient(ellipse at 50% 35%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 60%, rgba(0,0,0,0) 100%)", opacity: p * fade }} />
      <div style={{ position: "absolute", left: W / 2, top: y, width: 1500, transform: `translate(-50%, -50%) scale(${0.96 + 0.04 * p})`, opacity: p * fade, textAlign: "center" }}>
        <div style={{ height: 3, width: 520 * p, margin: "0 auto 22px", background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
        {ar.map((line, i) => (
          <div key={i} dir="rtl" style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: size, lineHeight: 1.75, color: C.ivory,
            textShadow: "0 3px 0 #000, 0 0 18px rgba(0,0,0,0.95), 0 0 40px rgba(255,213,74,0.25)" }}>{line}</div>
        ))}
        <div style={{ height: 3, width: 520 * p, margin: "18px auto 14px", background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
        <div style={{ fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.gold, textShadow: "0 2px 0 #000, 0 0 10px rgba(0,0,0,0.9)" }}>{refText}</div>
      </div>
    </>
  );
};

// ---------- Rujukan kecil (hadits/sirah), kiri bawah ----------
export const RefTag: React.FC<{ at: number; until: number; text: string }> = ({ at, until, text }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = interpolate(t, [at, at + 0.4], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 60, bottom: 54, opacity: p * fade, transform: `translateX(${(1 - p) * -40}px)`, display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ width: 8, height: 40, background: C.gold }} />
      <div style={{ fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 26, color: C.ivory, letterSpacing: 2, background: "rgba(20,16,12,0.72)", padding: "6px 16px", borderRadius: 6 }}>{text}</div>
    </div>
  );
};

// ---------- Label bab (awal segmen) ----------
export const ChapterTag: React.FC<{ num: number; title: string; at?: number; until?: number }> = ({ num, title, at = 0.35, until = 3.6 }) => {
  const t = useT();
  if (t > until + 0.5) return null;
  const p = interpolate(t, [at, at + 0.5], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 70, top: 56, opacity: p * fade, transform: `translateY(${(1 - p) * -20}px)` }}>
      <div style={{ fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 24, letterSpacing: 8, color: C.gold, textShadow: "0 2px 0 #000, 0 0 10px rgba(0,0,0,0.9)" }}>BAGIAN {num}</div>
      <div style={{ fontFamily: BANGERS, fontSize: 64, letterSpacing: 2, color: C.ivory, WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill", textShadow: `4px 4px 0 ${C.crimson}`, lineHeight: 1.05 }}>{title}</div>
      <div style={{ width: 260 * p, height: 4, background: C.gold, marginTop: 6 }} />
    </div>
  );
};

// ---------- Bingkai segmen: adegan, efek layar, vignette, grain, HUD, watermark, flash, fade, audio ----------
export const SegmentFrame: React.FC<{
  cues: Cues; dir: string; scenes: Scene[]; audio: string; screen?: React.ReactNode; hud?: React.ReactNode;
  flashes?: [number, number][]; fadeIn?: number; fadeOut?: number; grade?: string;
}> = ({ cues, dir, scenes, audio, screen, hud, flashes = [], fadeIn = 0.5, fadeOut = 0.6, grade }) => {
  const t = useT();
  const END = cues.duration;
  const flash = flashes.reduce((m, [at, a]) => Math.max(m, interpolate(t, [at, at + 0.04, at + 0.3], [0, a, 0], clamp)), 0);
  const black = Math.max(fadeIn ? interpolate(t, [0, fadeIn], [1, 0], clamp) : 0, interpolate(t, [END - fadeOut, END], [0, 1], clamp));
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <SceneTrack dir={dir} scenes={scenes} cues={cues} />
      {screen}
      {grade ? <AbsoluteFill style={{ background: grade, mixBlendMode: "multiply", pointerEvents: "none" }} /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
      <Grain />
      {hud}
      <Watermark from={0.6} to={END} />
      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash, pointerEvents: "none" }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: black, pointerEvents: "none" }} />
      <Audio src={staticFile(audio)} />
    </AbsoluteFill>
  );
};

// ---------- Hujan panah: garis berujung panah melintas diagonal (dari kanan atas ke kiri bawah, atau sebaliknya) ----------
export const ArrowRain: React.FC<{ t0: number; t1: number; n: number; seed: string; from?: "right" | "left"; speed?: number; size?: number }> = ({
  t0, t1, n, seed, from = "right", speed = 1700, size = 70,
}) => {
  const t = useT();
  if (t < t0 || t > t1 + 1.5) return null;
  const dir = from === "right" ? -1 : 1;
  const ang = Math.atan2(0.55, dir);
  const items = [];
  for (let i = 0; i < n; i++) {
    const r1 = random(`${seed}a${i}`), r2 = random(`${seed}b${i}`), r3 = random(`${seed}c${i}`);
    const life = 1.1 + r3 * 0.5;
    const start = t0 + ((i + r1 * 0.9) / n) * Math.max(0.1, t1 - t0);
    const dt = t - start;
    if (dt < 0 || dt > life) continue;
    const x0 = from === "right" ? W * (0.6 + r2 * 0.6) : W * (-0.2 + r2 * 0.6);
    const y0 = -60 + r3 * 260;
    const x = x0 + dir * speed * dt;
    const y = y0 + 0.55 * speed * dt;
    items.push(
      <g key={i} transform={`translate(${x} ${y}) rotate(${(ang * 180) / Math.PI})`} opacity={Math.min(1, (life - dt) * 4)}>
        <line x1={-size} y1={0} x2={0} y2={0} stroke="#1a120c" strokeWidth={4} />
        <polygon points={`0,0 -16,-7 -16,7`} fill="#1a120c" />
        <polygon points={`${-size},0 ${-size - 14},-7 ${-size - 8},0 ${-size - 14},7`} fill="#E8E0D0" stroke="#1a120c" strokeWidth={1.5} />
      </g>,
    );
  }
  return <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>{items}</svg>;
};
