// Efek tambahan di atas gambar: burung, partikel, cahaya, anotasi, peta, petir, watermark.
// Semua komponen membaca waktu absolut (detik) lewat useT(), jadi aman dipasang di mana pun.
import React from "react";
import { Easing, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadBangers } from "@remotion/google-fonts/Bangers";
import { loadFont as loadReadex } from "@remotion/google-fonts/ReadexPro";
import { loadFont as loadKufi } from "@remotion/google-fonts/ReemKufi";

export const BANGERS = loadBangers("normal", { weights: ["400"] }).fontFamily;
export const READEX = loadReadex("normal", { weights: ["500", "700"] }).fontFamily;
const KUFI = loadKufi("normal", { weights: ["700"] }).fontFamily;

export const W = 1920;
export const H = 1080;
export const C = { gold: "#FFD54A", crimson: "#B3122E", ivory: "#FFF6E0", ink: "#14100C", indigo: "#3B4BA8", sand: "#E8C9A0" };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const IN = Easing.bezier(0.55, 0, 0.9, 0.4);
const BACK = Easing.out(Easing.back(1.7));

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
// amplop 0→1→0 di jendela [a, b]
export const win = (t: number, a: number, b: number, fi = 0.4, fo = 0.4) =>
  interpolate(t, [a, a + fi, Math.max(a + fi + 0.001, b - fo), Math.max(a + fi + 0.002, b)], [0, 1, 1, 0], clamp);
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, pointerEvents: "none" };

// ---------- Burung (siluet sayap mengepak) ----------
const birdPath = (s: number, flap: number) => {
  const tip = -s * 0.55 * flap;
  return `M ${-s} ${tip} Q ${-s * 0.45} ${tip * 0.2 - s * 0.28} 0 ${s * 0.12} Q ${s * 0.45} ${tip * 0.2 - s * 0.28} ${s} ${tip}`;
};
export const Birds: React.FC<{
  t0: number; t1: number; from: [number, number]; to: [number, number]; n: number; size: number; seed: string;
  spread?: number; color?: string; flapRate?: number;
}> = ({ t0, t1, from, to, n, size, seed, spread = 220, color = "#1b1410", flapRate = 9 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const p = (t - t0) / (t1 - t0);
  const op = win(t, t0, t1, 0.25, 0.25);
  return (
    <svg width={W} height={H} style={{ ...full, opacity: op }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const lag = r("l") * 0.18;
        const pp = Math.max(0, Math.min(1.2, p * 1.15 - lag));
        const x = from[0] + (to[0] - from[0]) * pp + (r("x") - 0.5) * spread;
        const y = from[1] + (to[1] - from[1]) * pp + (r("y") - 0.5) * spread * 0.45 + Math.sin(t * 2.2 + i) * 7;
        const s = size * (0.65 + 0.7 * r("s"));
        const flap = Math.sin(t * (flapRate + r("f") * 4) + i * 1.7);
        return (
          <path key={i} d={birdPath(s, flap)} transform={`translate(${x} ${y})`} fill="none" stroke={color}
            strokeWidth={Math.max(2.5, s * 0.2)} strokeLinecap="round" strokeLinejoin="round" />
        );
      })}
    </svg>
  );
};

// Burung pemakan bangkai berputar pelan (pertanda buruk)
export const Circlers: React.FC<{ t0: number; t1: number; cx: number; cy: number; rx: number; ry: number; n: number; size: number }> = ({
  t0, t1, cx, cy, rx, ry, n, size,
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  return (
    <svg width={W} height={H} style={{ ...full, opacity: win(t, t0, t1, 0.6, 0.5) }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = t * 0.55 + (i / n) * Math.PI * 2;
        const x = cx + Math.cos(a) * rx * (0.8 + 0.2 * i / n);
        const y = cy + Math.sin(a) * ry;
        const s = size * (0.8 + 0.4 * random(`c${i}`));
        const flap = 0.25 + 0.2 * Math.sin(t * 3 + i);
        return <path key={i} d={birdPath(s, flap)} transform={`translate(${x} ${y})`} fill="none" stroke="#120d0a"
          strokeWidth={s * 0.2} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// ---------- Partikel ----------
// debu melayang (lembut, terbawa angin)
export const Dust: React.FC<{ t0: number; t1: number; n: number; seed: string; vx: number; vy: number; size: [number, number];
  color?: string; opacity?: number; y0?: number; y1?: number }> = ({ t0, t1, n, seed, vx, vy, size, color = "232,201,160", opacity = 0.5, y0 = 0, y1 = H }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.5, 0.5);
  return (
    <div style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const s = size[0] + (size[1] - size[0]) * r("s");
        const sp = 0.6 + 0.8 * r("v");
        const span = W + 300;
        const x = ((((r("x") * span + vx * sp * t) % span) + span) % span) - 150;
        const hy = y1 - y0 + 200;
        const y = y0 - 100 + ((((r("y") * hy + vy * sp * t + Math.sin(t * 1.3 + i) * 12) % hy) + hy) % hy);
        const o = opacity * (0.4 + 0.6 * r("o")) * (0.75 + 0.25 * Math.sin(t * 2 + i));
        return (
          <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", opacity: o,
            background: `radial-gradient(circle, rgba(${color},0.9) 0%, rgba(${color},0) 70%)` }} />
        );
      })}
    </div>
  );
};

// bara api naik dari area [x0..x1] × [y0..y1]
export const Embers: React.FC<{ t0: number; t1: number; n: number; seed: string; x0: number; x1: number; y0: number; y1: number; rise: number;
  size?: number; opacity?: number }> = ({ t0, t1, n, seed, x0, x1, y0, y1, rise, size = 7, opacity = 0.9 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.4, 0.4);
  return (
    <div style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const ph = (t * (0.35 + 0.4 * r("v")) + r("p")) % 1;
        const x = x0 + (x1 - x0) * r("x") + Math.sin(t * 2.5 + i * 3) * 18 * ph;
        const y = y0 + (y1 - y0) * r("y") - ph * rise;
        const s = size * (0.5 + r("s"));
        const o = opacity * Math.sin(ph * Math.PI) * (0.6 + 0.4 * Math.sin(t * 17 + i * 5));
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: "50%", opacity: Math.max(0, o),
            background: "#FFC15A", boxShadow: `0 0 ${s * 2}px ${s * 0.8}px rgba(255,120,30,0.75)` }} />
        );
      })}
    </div>
  );
};

// semburan partikel dari satu titik (debu/percikan) saat impact
export const Burst: React.FC<{ at: number; cx: number; cy: number; n: number; seed: string; speed: [number, number]; life: number;
  size: [number, number]; color: string; glow?: boolean; up?: number }> = ({ at, cx, cy, n, seed, speed, life, size, color, glow, up = 0 }) => {
  const t = useT();
  const dt = t - at;
  if (dt < 0 || dt > life) return null;
  return (
    <div style={full}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const a = r("a") * Math.PI * 2 - up * Math.PI * 0.5 * r("u");
        const v = speed[0] + (speed[1] - speed[0]) * r("v");
        const k = 3.2;
        const d = (v * (1 - Math.exp(-k * dt))) / k;
        const x = cx + Math.cos(a) * d;
        const y = cy + Math.sin(a) * d * 0.75 + 140 * dt * dt;
        const s = size[0] + (size[1] - size[0]) * r("s");
        const o = 1 - dt / life;
        return (
          <div key={i} style={{ position: "absolute", left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: "50%", opacity: o,
            background: glow ? color : `radial-gradient(circle, ${color} 0%, rgba(0,0,0,0) 70%)`,
            boxShadow: glow ? `0 0 ${s * 1.5}px ${s * 0.6}px ${color}` : undefined }} />
        );
      })}
    </div>
  );
};

// angin dingin: garis putih tipis melintas
export const Wind: React.FC<{ t0: number; t1: number; n: number; seed: string }> = ({ t0, t1, n, seed }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  return (
    <div style={{ ...full, opacity: win(t, t0, t1, 0.4, 0.4) }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const ph = (t * (0.5 + 0.5 * r("v")) + r("p")) % 1;
        const len = 160 + 260 * r("l");
        const x = -len + ph * (W + len * 2);
        const y = 80 + r("y") * (H - 160) + Math.sin(ph * 6 + i) * 14;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: len, height: 2 + 2 * r("h"), borderRadius: 2,
            opacity: 0.35 * Math.sin(ph * Math.PI),
            background: "linear-gradient(90deg, rgba(235,245,255,0) 0%, rgba(235,245,255,0.95) 50%, rgba(235,245,255,0) 100%)" }} />
        );
      })}
    </div>
  );
};

// ---------- Cahaya ----------
export const GodRays: React.FC<{ t0: number; t1: number; ox: number; oy: number; color: string; strength: number; reach?: number }> = ({
  t0, t1, ox, oy, color, strength, reach = 75,
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const rot = t * 3;
  const mask = `radial-gradient(circle at ${ox}px ${oy}px, black 0%, rgba(0,0,0,0.55) 30%, transparent ${reach}%)`;
  const layer = (period: number, wdt: number, r0: number, o: number) => (
    <div style={{ ...full, opacity: o, mixBlendMode: "screen",
      background: `repeating-conic-gradient(from ${r0}deg at ${ox}px ${oy}px, transparent 0deg, ${color} ${wdt / 2}deg, transparent ${wdt}deg, transparent ${period}deg)`,
      WebkitMaskImage: mask, maskImage: mask }} />
  );
  return (
    <div style={{ ...full, opacity: win(t, t0, t1, 0.6, 0.6) * strength * (0.85 + 0.15 * Math.sin(t * 1.7)) }}>
      {layer(13, 5, rot, 1)}
      {layer(21, 7, -rot * 0.7 + 40, 0.7)}
      <div style={{ ...full, mixBlendMode: "screen", background: `radial-gradient(circle at ${ox}px ${oy}px, ${color} 0%, transparent 28%)` }} />
    </div>
  );
};

// cahaya api berkedip (dipasang di ruang gambar)
export const FireGlow: React.FC<{ t0: number; t1: number; x: number; y: number; r: number; strength?: number }> = ({ t0, t1, x, y, r, strength = 0.55 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const flick = 0.75 + 0.12 * Math.sin(t * 13) + 0.08 * Math.sin(t * 29 + 1) + 0.05 * Math.sin(t * 47 + 2);
  return (
    <div style={{ ...full, mixBlendMode: "screen", opacity: strength * flick * win(t, t0, t1, 0.3, 0.3),
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,150,50,0.75) 0%, rgba(255,110,30,0.25) ${r * 0.45}px, rgba(0,0,0,0) ${r}px)` }} />
  );
};

// bintang berkelip (ruang gambar)
export const Stars: React.FC<{ t0: number; t1: number; pts: [number, number][] }> = ({ t0, t1, pts }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  return (
    <svg width={W} height={H} style={{ ...full, opacity: win(t, t0, t1, 0.4, 0.4) }}>
      {pts.map(([x, y], i) => {
        const tw = Math.max(0, Math.sin(t * (1.6 + (i % 3) * 0.7) + i * 2.1));
        const s = 7 + 9 * tw;
        return (
          <path key={i} transform={`translate(${x} ${y})`} opacity={0.35 + 0.65 * tw} fill="#FFF3C4"
            d={`M0 ${-s} Q${s * 0.15} ${-s * 0.15} ${s} 0 Q${s * 0.15} ${s * 0.15} 0 ${s} Q${-s * 0.15} ${s * 0.15} ${-s} 0 Q${-s * 0.15} ${-s * 0.15} 0 ${-s}Z`}
            style={{ filter: "drop-shadow(0 0 6px rgba(255,240,180,0.9))" }} />
        );
      })}
    </svg>
  );
};

// ---------- Komik ----------
// garis aksi radial ala manga
export const SpeedLines: React.FC<{ at: number; dur: number; cx: number; cy: number; n?: number }> = ({ at, dur, cx, cy, n = 70 }) => {
  const t = useT();
  const f = useCurrentFrame();
  if (t < at || t > at + dur) return null;
  const op = interpolate(t, [at, at + 0.05, at + dur], [0, 0.85, 0], clamp);
  const seed = Math.floor(f / 2);
  return (
    <svg width={W} height={H} style={{ ...full, opacity: op }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`sl-${seed}-${i}-${k}`);
        const a = (i / n) * Math.PI * 2 + r("a") * 0.08;
        const da = 0.004 + 0.012 * r("w");
        const r0 = 380 + 260 * r("r");
        const R = 1700;
        const p = (rr: number, aa: number) => `${cx + Math.cos(aa) * rr},${cy + Math.sin(aa) * rr}`;
        return <polygon key={i} points={`${p(r0, a)} ${p(R, a - da)} ${p(R, a + da)}`} fill={C.ink} />;
      })}
    </svg>
  );
};

// tanda tanya / label komik kecil yang muncul dengan pop dan bergoyang
export const Pop: React.FC<{ text: string; at: number; until: number; x: number; y: number; size: number; rot?: number; color?: string; wobble?: number }> = ({
  text, at, until, x, y, size, rot = 0, color = C.ivory, wobble = 6,
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.35) return null;
  const pop = interpolate(t, [at, at + 0.3], [0, 1], { ...clamp, easing: BACK });
  const fade = interpolate(t, [until, until + 0.3], [1, 0], clamp);
  const wob = Math.sin((t - at) * 7) * wobble;
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: Math.min(1, pop * 1.5) * fade,
      transform: `translate(-50%, -50%) rotate(${rot + wob}deg) scale(${0.3 + 0.7 * pop})`,
      fontFamily: BANGERS, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap", letterSpacing: size * 0.03,
      WebkitTextStroke: `${Math.round(size / 14)}px ${C.ink}`, paintOrder: "stroke fill",
      textShadow: `${size / 16}px ${size / 16}px 0 ${C.crimson}` }}>
      {text}
    </div>
  );
};

// panah ukur bergaris putus (anotasi di ruang gambar)
export const Measure: React.FC<{ at: number; until: number; a: [number, number]; b: [number, number]; label: string; lx: number; ly: number; lrot?: number; color?: string }> = ({
  at, until, a, b, label, lx, ly, lrot = 0, color = C.gold,
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = interpolate(t, [at, at + 0.45], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const ax = mx + (a[0] - mx) * p, ay = my + (a[1] - my) * p;
  const bx = mx + (b[0] - mx) * p, by = my + (b[1] - my) * p;
  const head = (x: number, y: number, fx: number, fy: number) => {
    const ang = Math.atan2(y - fy, x - fx);
    const L = 30, Wd = 17;
    const p1 = `${x - Math.cos(ang) * L - Math.sin(ang) * Wd},${y - Math.sin(ang) * L + Math.cos(ang) * Wd}`;
    const p2 = `${x - Math.cos(ang) * L + Math.sin(ang) * Wd},${y - Math.sin(ang) * L - Math.cos(ang) * Wd}`;
    return <polygon points={`${x},${y} ${p1} ${p2}`} fill={color} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />;
  };
  return (
    <>
      <svg width={W} height={H} style={{ ...full, opacity: fade, overflow: "visible" }}>
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.ink} strokeWidth={15} strokeLinecap="round" />
        <line x1={ax} y1={ay} x2={bx} y2={by} stroke={color} strokeWidth={7} strokeDasharray="22 13" strokeLinecap="round" />
        {p > 0.6 ? head(ax, ay, bx, by) : null}
        {p > 0.6 ? head(bx, by, ax, ay) : null}
      </svg>
      <Pop text={label} at={at + 0.2} until={until} x={lx} y={ly} size={66} rot={lrot} color={color === C.gold ? C.gold : C.ivory} wobble={0} />
    </>
  );
};

// jam pasir: pasir habis cepat = "hitungan jam"
export const Hourglass: React.FC<{ at: number; until: number; x: number; y: number; label: string }> = ({ at, until, x, y, label }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.35) return null;
  const pop = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: BACK });
  const fade = interpolate(t, [until, until + 0.3], [1, 0], clamp);
  const flip = interpolate(t, [at, at + 0.45], [180, 0], { ...clamp, easing: OUT });
  const s = interpolate(t, [at + 0.45, until], [0, 1], clamp); // pasir turun
  const topH = 62 * (1 - s), botH = 62 * s;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * pop})`, opacity: Math.min(1, pop * 1.5) * fade, textAlign: "center" }}>
      <svg width={150} height={210} viewBox="-75 -105 150 210" style={{ transform: `rotate(${flip}deg)`, overflow: "visible", filter: "drop-shadow(5px 5px 0 #B3122E)" }}>
        <defs>
          <clipPath id="hgTop"><path d="M-46 -82 L46 -82 L6 -6 L-6 -6 Z" /></clipPath>
          <clipPath id="hgBot"><path d="M-6 6 L6 6 L46 82 L-46 82 Z" /></clipPath>
        </defs>
        <path d="M-46 -82 L46 -82 L6 -6 L6 6 L46 82 L-46 82 L-6 6 L-6 -6 Z" fill="rgba(255,246,224,0.35)" />
        <rect x={-60} y={-82 + (62 - topH) + 14} width={120} height={topH} fill={C.gold} clipPath="url(#hgTop)" />
        <rect x={-60} y={82 - botH} width={120} height={botH} fill={C.gold} clipPath="url(#hgBot)" />
        {s > 0 && s < 1 ? <line x1={0} y1={-6} x2={0} y2={82 - botH} stroke={C.gold} strokeWidth={4} /> : null}
        <path d="M-46 -82 L46 -82 L6 -6 L6 6 L46 82 L-46 82 L-6 6 L-6 -6 Z" fill="none" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-62} y={-98} width={124} height={16} rx={4} fill="#7A4A26" stroke={C.ink} strokeWidth={6} />
        <rect x={-62} y={82} width={124} height={16} rx={4} fill="#7A4A26" stroke={C.ink} strokeWidth={6} />
      </svg>
      <div style={{ marginTop: 8, fontFamily: BANGERS, fontSize: 50, color: C.ivory, letterSpacing: 2, wordSpacing: 14, whiteSpace: "nowrap",
        WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill", textShadow: `3px 3px 0 ${C.crimson}` }}>{label}</div>
    </div>
  );
};

// kartu lokasi ala dokumenter
export const LocationCard: React.FC<{ at: number; until: number; title: string; sub: string }> = ({ at, until, title, sub }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const line = interpolate(t, [at, at + 0.5], [0, 1], { ...clamp, easing: OUT });
  const txt = interpolate(t, [at + 0.2, at + 0.7], [0, 1], { ...clamp, easing: OUT });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 90, bottom: 110, opacity: fade }}>
      <div style={{ width: 300 * line, height: 5, background: C.gold, boxShadow: "0 2px 6px rgba(0,0,0,0.6)" }} />
      <div style={{ overflow: "hidden" }}>
        <div style={{ transform: `translateY(${(1 - txt) * 100}%)`, fontFamily: BANGERS, fontSize: 96, lineHeight: 1.05, color: C.ivory, letterSpacing: 4,
          WebkitTextStroke: `5px ${C.ink}`, paintOrder: "stroke fill", textShadow: `5px 5px 0 ${C.crimson}` }}>{title}</div>
      </div>
      <div style={{ opacity: txt, fontFamily: READEX, fontWeight: 700, fontSize: 30, color: C.gold, letterSpacing: 8, textShadow: "0 3px 0 #000, 0 0 12px rgba(0,0,0,0.8)" }}>{sub}</div>
    </div>
  );
};

// ---------- Peta rute Bani Nadhir ----------
// proyeksi: bujur 36.8–42.6, lintang 20.8–27.0 → kotak 520×560
const mp = (lon: number, lat: number): [number, number] => [(lon - 36.8) * 89.7, (27 - lat) * 90.3];
const P = {
  madinah: mp(39.61, 24.47), khaibar: mp(39.29, 25.7), makkah: mp(39.83, 21.42),
  ghathafan: mp(41.0, 25.3), sulaim: mp(40.6, 23.2), asad: mp(41.9, 26.3),
};
const COAST = [mp(36.8, 26.0), mp(37.27, 25.02), mp(38.06, 24.09), mp(38.6, 23.0), mp(39.17, 21.5), mp(39.5, 20.8)];

const Reveal: React.FC<{ id: string; d: string; p: number; children: React.ReactNode }> = ({ id, d, p, children }) => (
  <>
    <defs>
      <mask id={id} maskUnits="userSpaceOnUse" x={-50} y={-50} width={700} height={700}>
        <path d={d} pathLength={1} fill="none" stroke="white" strokeWidth={30} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      </mask>
    </defs>
    <g mask={`url(#${id})`}>{children}</g>
  </>
);

export const RouteMap: React.FC<{ at: number; until: number; k: { quraisy: number; ghathafan: number; kabilah: number; bersatu: number } }> = ({ at, until, k }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const pop = interpolate(t, [at, at + 0.4], [0, 1], { ...clamp, easing: BACK });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  const r1 = interpolate(t, [at + 0.3, k.quraisy], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const r2 = interpolate(t, [k.quraisy + 0.05, k.ghathafan], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const cv = interpolate(t, [k.bersatu, k.bersatu + 0.9], [0, 1], { ...clamp, easing: IN });
  const dotIn = (when: number) => interpolate(t, [when, when + 0.3], [0, 1], { ...clamp, easing: BACK });
  const pulse = t > k.bersatu + 0.9 ? ((t - k.bersatu - 0.9) % 0.8) / 0.8 : -1;
  const [mx, my] = P.madinah;
  const d1 = `M${P.khaibar[0]} ${P.khaibar[1]} Q 140 330 ${P.makkah[0]} ${P.makkah[1]}`;
  const d2 = `M${P.makkah[0]} ${P.makkah[1]} Q 480 390 ${P.ghathafan[0]} ${P.ghathafan[1]}`;
  const lbl = (x: number, y: number, s: string, size: number, fill: string, anchor: "start" | "middle" | "end" = "start", o = 1) => (
    <text x={x} y={y} textAnchor={anchor} fontFamily={BANGERS} fontSize={size} fill={fill} stroke={C.ink === fill ? "none" : C.ink}
      strokeWidth={fill === C.ink ? 0 : 4} paintOrder="stroke" letterSpacing={1.5} opacity={o}>{s}</text>
  );
  const dot = (pt: [number, number], fill: string, s: number, r = 11) => (
    <circle cx={pt[0]} cy={pt[1]} r={r * s} fill={fill} stroke={C.ink} strokeWidth={4} />
  );
  const arrowTo = (from: [number, number], i: number) => {
    const ang = Math.atan2(my - from[1], mx - from[0]);
    const ex = mx - Math.cos(ang) * 24, ey = my - Math.sin(ang) * 24;
    const sx = from[0] + Math.cos(ang) * 14, sy = from[1] + Math.sin(ang) * 14;
    const cx = sx + (ex - sx) * cv, cy = sy + (ey - sy) * cv;
    const hl = 22, hw = 13;
    return (
      <g key={i} opacity={cv > 0 ? 1 : 0}>
        <line x1={sx} y1={sy} x2={cx} y2={cy} stroke={C.ink} strokeWidth={13} strokeLinecap="round" />
        <line x1={sx} y1={sy} x2={cx} y2={cy} stroke={C.crimson} strokeWidth={7} strokeLinecap="round" />
        {cv > 0.85 ? (
          <polygon fill={C.crimson} stroke={C.ink} strokeWidth={4} strokeLinejoin="round"
            points={`${ex},${ey} ${ex - Math.cos(ang) * hl - Math.sin(ang) * hw},${ey - Math.sin(ang) * hl + Math.cos(ang) * hw} ${ex - Math.cos(ang) * hl + Math.sin(ang) * hw},${ey - Math.sin(ang) * hl - Math.cos(ang) * hw}`} />
        ) : null}
      </g>
    );
  };
  return (
    <div style={{ position: "absolute", left: 1290, top: 170, width: 560, transform: `rotate(-2deg) scale(${0.5 + 0.5 * pop})`, transformOrigin: "50% 0%",
      opacity: Math.min(1, pop * 1.4) * fade, background: "#EAD9B2", border: `6px solid ${C.ink}`, borderRadius: 10,
      boxShadow: `10px 10px 0 ${C.crimson}, 0 0 40px rgba(0,0,0,0.6)` }}>
      <div style={{ background: C.ink, color: C.gold, fontFamily: BANGERS, fontSize: 40, letterSpacing: 3, textAlign: "center", padding: "6px 0 2px" }}>
        RUTE BANI NADHIR
      </div>
      <svg width={548} height={580} viewBox="-14 -10 548 580" style={{ display: "block" }}>
        <polygon points={`${COAST.map((p) => p.join(",")).join(" ")} 0,560 -14,560 -14,90`} fill="#9DB3B5" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <text x={40} y={420} transform="rotate(-62 40 420)" fontFamily={READEX} fontWeight={700} fontSize={20} letterSpacing={6} fill="#4E6668">LAUT MERAH</text>
        {/* rute 1: Khaibar → Makkah */}
        <Reveal id="rm1" d={d1} p={r1}>
          <path d={d1} fill="none" stroke={C.indigo} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />
        </Reveal>
        {/* rute 2: Makkah → Najd */}
        <Reveal id="rm2" d={d2} p={r2}>
          <path d={d2} fill="none" stroke={C.indigo} strokeWidth={6} strokeDasharray="14 10" strokeLinecap="round" />
        </Reveal>
        {[P.makkah, P.ghathafan, P.sulaim, P.asad].map(arrowTo)}
        {/* titik */}
        {pulse >= 0 ? <circle cx={mx} cy={my} r={16 + 40 * pulse} fill="none" stroke={C.crimson} strokeWidth={5} opacity={1 - pulse} /> : null}
        {dot(P.madinah, C.ivory, 1, 14)}
        {lbl(mx + 22, my + 10, "MADINAH", 34, C.ink)}
        {dot(P.khaibar, C.indigo, 1)}
        {lbl(P.khaibar[0] - 18, P.khaibar[1] + 2, "KHAIBAR", 28, C.ink, "end")}
        {lbl(P.khaibar[0] - 18, P.khaibar[1] + 28, "BANI NADHIR", 22, "#9FB4FF", "end")}
        <g transform={`translate(${P.makkah[0]} ${P.makkah[1]}) scale(${dotIn(k.quraisy - 0.1)}) translate(${-P.makkah[0]} ${-P.makkah[1]})`}>
          {dot(P.makkah, C.crimson, 1)}
          {lbl(P.makkah[0] + 18, P.makkah[1] + 2, "MAKKAH", 28, C.ink)}
          {lbl(P.makkah[0] + 18, P.makkah[1] + 30, "QURAISY", 26, "#FF6B6B")}
        </g>
        <g transform={`translate(${P.ghathafan[0]} ${P.ghathafan[1]}) scale(${dotIn(k.ghathafan - 0.1)}) translate(${-P.ghathafan[0]} ${-P.ghathafan[1]})`}>
          {dot(P.ghathafan, C.crimson, 1)}
          {lbl(P.ghathafan[0], P.ghathafan[1] + 38, "GHATHAFAN", 26, "#FF6B6B", "middle")}
          {lbl(P.ghathafan[0] + 18, P.ghathafan[1] - 12, "NAJD", 24, C.ink)}
        </g>
        <g transform={`translate(${P.sulaim[0]} ${P.sulaim[1]}) scale(${dotIn(k.kabilah)}) translate(${-P.sulaim[0]} ${-P.sulaim[1]})`}>
          {dot(P.sulaim, C.crimson, 1, 9)}
          {lbl(P.sulaim[0] + 16, P.sulaim[1] + 8, "BANI SULAIM", 24, "#FF6B6B")}
        </g>
        <g transform={`translate(${P.asad[0]} ${P.asad[1]}) scale(${dotIn(k.kabilah + 0.3)}) translate(${-P.asad[0]} ${-P.asad[1]})`}>
          {dot(P.asad, C.crimson, 1, 9)}
          {lbl(P.asad[0], P.asad[1] + 34, "BANI ASAD", 24, "#FF6B6B", "middle")}
        </g>
        {/* kompas */}
        <g transform="translate(482 516)">
          <polygon points="0,-30 9,0 0,-6 -9,0" fill={C.ink} />
          <text x={0} y={-36} textAnchor="middle" fontFamily={BANGERS} fontSize={22} fill={C.ink}>U</text>
        </g>
      </svg>
    </div>
  );
};

// ---------- Label kabilah yang berkumpul ke tengah ----------
export const Converge: React.FC<{ items: { text: string; from: [number, number]; at: number }[]; to: [number, number]; arrive: number }> = ({ items, to, arrive }) => {
  const t = useT();
  if (t > arrive + 0.05) return null;
  return (
    <>
      {items.map((it, i) => {
        if (t < it.at - 0.05) return null;
        const pop = interpolate(t, [it.at, it.at + 0.3], [0, 1], { ...clamp, easing: BACK });
        const fly = interpolate(t, [it.at + 0.35, arrive], [0, 1], { ...clamp, easing: IN });
        const x = it.from[0] + (to[0] - it.from[0]) * fly;
        const y = it.from[1] + (to[1] - it.from[1]) * fly;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${(i % 2 ? 1 : -1) * 4}deg) scale(${(0.3 + 0.7 * pop) * (1 - 0.45 * fly)})`,
            opacity: Math.min(1, pop * 1.5), fontFamily: BANGERS, fontSize: 78, color: "#FF5A5A", whiteSpace: "nowrap", letterSpacing: 3,
            WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke fill", textShadow: `5px 5px 0 ${C.ink}` }}>{it.text}</div>
        );
      })}
    </>
  );
};

// ---------- Petir ----------
const boltPath = (seed: string, x0: number, y1: number) => {
  let x = x0, y = -10;
  const pts: string[] = [`${x},${y}`];
  let i = 0;
  while (y < y1) {
    x += (random(`${seed}-x${i}`) - 0.5) * 70;
    y += 30 + random(`${seed}-y${i}`) * 40;
    pts.push(`${x},${y}`);
    i++;
  }
  return pts.join(" ");
};
export const Lightning: React.FC<{ at: number; x: number; y1: number; seed: string }> = ({ at, x, y1, seed }) => {
  const t = useT();
  const dt = t - at;
  if (dt < 0 || dt > 0.45) return null;
  const on = (dt < 0.07 || (dt > 0.13 && dt < 0.2)) ? 1 : 0;
  const sky = interpolate(dt, [0, 0.03, 0.2, 0.45], [0, 0.45, 0.25, 0], clamp);
  const main = boltPath(seed, x, y1);
  const branch = boltPath(seed + "b", x + 40, y1 * 0.6);
  return (
    <>
      <div style={{ ...full, mixBlendMode: "screen", opacity: sky, background: "linear-gradient(180deg, rgba(210,220,255,0.9) 0%, rgba(210,220,255,0) 45%)" }} />
      <svg width={W} height={H} style={{ ...full, opacity: on, filter: "drop-shadow(0 0 14px rgba(200,215,255,1))" }}>
        <polyline points={main} fill="none" stroke="#F4F7FF" strokeWidth={6} strokeLinejoin="round" />
        <polyline points={branch} fill="none" stroke="#F4F7FF" strokeWidth={3} strokeLinejoin="round" />
      </svg>
    </>
  );
};

// ---------- Grain + watermark ----------
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => {
  const f = useCurrentFrame();
  const ox = Math.floor(random(`gx${f}`) * 256), oy = Math.floor(random(`gy${f}`) * 256);
  return (
    <div style={{ ...full, opacity, mixBlendMode: "overlay", backgroundImage: `url(${staticFile("grain.png")})`, backgroundRepeat: "repeat",
      backgroundPosition: `${ox}px ${oy}px` }} />
  );
};

export const Watermark: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const t = useT();
  const o = interpolate(t, [from, from + 0.6, to - 0.4, to], [0, 0.88, 0.88, 0], clamp);
  return (
    <div style={{ position: "absolute", right: 46, top: 36, display: "flex", alignItems: "center", gap: 12, opacity: o,
      filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.85))" }}>
      <Img src={staticFile("logo.png")} style={{ width: 62, height: 62 }} />
      <div style={{ fontFamily: KUFI, fontWeight: 700, fontSize: 30, color: C.ivory, letterSpacing: 0.5 }}>Muslim Leveling</div>
    </div>
  );
};

// ---------- Nur: cahaya lembut di atas jejak Nabi ﷺ (sandal, tapak kaki, tongkat, alas kosong) ----------
// Penanda kehadiran tanpa sosok: kolam cahaya di tanah + berkas cahaya dari atas + butir cahaya naik pelan.
// Dipasang di ruang gambar (fx). x,y = titik benda; r = kira-kira lebar benda/2. shaft=false untuk titik kecil.
export const Nur: React.FC<{ t0: number; t1: number; x: number; y: number; r?: number; shaft?: boolean; strength?: number; seed?: string; motes?: number }> = ({
  t0, t1, x, y, r = 80, shaft = true, strength = 1, seed = "nur", motes = 8,
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.9, 0.5) * strength;
  const pulse = 0.82 + 0.18 * Math.sin(t * 2.1 + x * 0.01);
  const sh = r * 5.2;
  return (
    <div style={{ ...full, opacity: env }}>
      {shaft && (
        <div style={{ position: "absolute", left: x - r * 1.5, top: y - sh, width: r * 3, height: sh + r * 0.5, mixBlendMode: "screen",
          background: `linear-gradient(to bottom, rgba(255,240,190,0) 0%, rgba(255,238,180,${0.28 * pulse}) 45%, rgba(255,246,215,${0.55 * pulse}) 100%)`,
          clipPath: "polygon(36% 0%, 64% 0%, 100% 100%, 0% 100%)", filter: `blur(${Math.round(r * 0.22)}px)` }} />
      )}
      <div style={{ ...full, mixBlendMode: "screen",
        background: `radial-gradient(ellipse ${r * 2.2}px ${r * 1.3}px at ${x}px ${y}px, rgba(255,250,228,${0.85 * pulse}) 0%, rgba(255,222,140,${0.42 * pulse}) 40%, rgba(255,200,90,0) 100%)` }} />
      <div style={{ ...full, mixBlendMode: "soft-light",
        background: `radial-gradient(ellipse ${r * 1.4}px ${r * 0.9}px at ${x}px ${y}px, rgba(255,255,255,${0.7 * pulse}) 0%, rgba(255,255,255,0) 100%)` }} />
      <svg width={W} height={H} style={{ ...full }}>
        {Array.from({ length: motes }).map((_, i) => {
          const rr = (k: string) => random(`${seed}-${i}-${k}`);
          const per = 2.6 + 1.6 * rr("p");
          const ph = ((t + rr("o") * per) % per) / per;
          const mx = x + (rr("x") - 0.5) * r * 1.8 + Math.sin(t * 1.3 + i) * r * 0.12;
          const my = y - r * 0.1 - ph * r * (shaft ? 3.6 : 2.2);
          const o = Math.sin(ph * Math.PI) * (0.55 + 0.45 * rr("a"));
          const s = (2.5 + 3.5 * rr("s")) * Math.max(0.6, r / 80);
          return <circle key={i} cx={mx} cy={my} r={s} fill="#FFF8DC" opacity={o} style={{ filter: "drop-shadow(0 0 6px rgba(255,236,170,0.95))" }} />;
        })}
      </svg>
    </div>
  );
};
// beberapa titik Nur sekaligus: pts = [x, y, r, shaft(1/0)?]
export const NurAt: React.FC<{ t0: number; t1: number; pts: number[][]; seed?: string }> = ({ t0, t1, pts, seed = "n" }) => (
  <>{pts.map(([x, y, r, sh = 1], j) => <Nur key={j} t0={t0 + j * 0.25} t1={t1} x={x} y={y} r={r} shaft={!!sh} seed={`${seed}${j}`} motes={sh ? 8 : 4} strength={sh ? 1 : 0.85} />)}</>
);
