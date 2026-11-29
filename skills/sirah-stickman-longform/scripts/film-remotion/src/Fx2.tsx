// Efek tambahan Ep 6 (permintaan user: tiap gambar lebih hidup). Semua di ruang gambar (ikut kamera) kecuali disebut lain.
import React from "react";
import { interpolate, random } from "remotion";
import { H, W, useT, win } from "./Fx";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: W, height: H, pointerEvents: "none" };

// kilau ombak: garis-garis cahaya pendek bergerak pelan di area laut [y0..y1]
export const Waves: React.FC<{ t0: number; t1: number; y0: number; y1: number; n?: number; seed: string; color?: string; x0?: number; x1?: number }> = ({
  t0, t1, y0, y1, n = 40, seed, color = "255,255,255", x0 = 0, x1 = W,
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.5, 0.5);
  return (
    <div style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const y = y0 + (y1 - y0) * r("y");
        const depth = (y - y0) / Math.max(1, y1 - y0);
        const len = 30 + 90 * depth * r("l");
        const x = x0 + (((r("x") * (x1 - x0) + t * (12 + 20 * r("v"))) % (x1 - x0)) + (x1 - x0)) % (x1 - x0);
        const o = (0.25 + 0.55 * r("o")) * Math.max(0, Math.sin(t * (1.2 + r("f")) + i * 2.1));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: len, height: 2 + 3 * depth, borderRadius: 3, opacity: o, background: `rgba(${color},0.9)` }} />;
      })}
    </div>
  );
};

// tetes air mata/air jatuh dari (x, y0) ke y1 berulang, dengan percikan kecil
export const Drops: React.FC<{ t0: number; t1: number; x: number; y0: number; y1: number; n?: number; spread?: number; seed: string; size?: number; color?: string }> = ({
  t0, t1, x, y0, y1, n = 6, spread = 60, seed, size = 16, color = "150,210,255",
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.3, 0.3);
  return (
    <div style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const per = 1.1 + 0.9 * r("p");
        const ph = (((t - t0) / per + r("o")) % 1 + 1) % 1;
        const xx = x + (r("x") - 0.5) * spread;
        const fall = Math.min(1, ph / 0.75);
        const yy = y0 + (y1 - y0) * fall * fall;
        const splash = ph > 0.75 ? (ph - 0.75) / 0.25 : 0;
        const s = size * (0.7 + 0.5 * r("s"));
        return (
          <React.Fragment key={i}>
            {splash === 0 ? (
              <div style={{ position: "absolute", left: xx - s / 2, top: yy - s, width: s, height: s * 1.4, background: `rgba(${color},0.85)`,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", border: "2px solid rgba(20,16,12,0.8)" }} />
            ) : (
              <div style={{ position: "absolute", left: xx - s * 2 * splash, top: y1 - s * 0.4, width: s * 4 * splash, height: s * 0.8, borderRadius: "50%",
                border: `3px solid rgba(${color},${0.9 * (1 - splash)})` }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// gelombang suara keemasan: busur/lingkaran mengembang dari (cx, cy) ke arah dir (derajat, 0 = kanan)
export const SoundRings: React.FC<{ t0: number; t1: number; cx: number; cy: number; dir?: number; spread?: number; max?: number; every?: number; color?: string }> = ({
  t0, t1, cx, cy, dir = 0, spread = 70, max = 700, every = 0.7, color = "255,213,74",
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.3, 0.4);
  const rings = Array.from({ length: 5 }).map((_, i) => ((((t - t0) / every + i / 5) % 1) + 1) % 1);
  const a0 = ((dir - spread / 2) * Math.PI) / 180;
  const a1 = ((dir + spread / 2) * Math.PI) / 180;
  return (
    <svg width={W} height={H} style={{ ...full, opacity: env }}>
      {rings.map((p, i) => {
        const r = 40 + p * max;
        const d = `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
        return <path key={i} d={d} fill="none" stroke={`rgba(${color},${0.85 * (1 - p)})`} strokeWidth={10 - 6 * p} strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px rgba(${color},0.7))` }} />;
      })}
    </svg>
  );
};

// cahaya lampu minyak berkedip (radial hangat)
export const LampFlicker: React.FC<{ t0: number; t1: number; x: number; y: number; r: number; strength?: number; seed?: string }> = ({ t0, t1, x, y, r, strength = 0.5, seed = "lf" }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.4, 0.4);
  const fl = 0.75 + 0.15 * Math.sin(t * 11 + random(seed) * 9) + 0.1 * Math.sin(t * 23.7);
  return (
    <div style={{ ...full, opacity: env * strength * fl, mixBlendMode: "screen",
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,190,90,0.95) 0%, rgba(255,140,40,0.45) ${r * 0.35}px, rgba(0,0,0,0) ${r}px)` }} />
  );
};

// kilau bintang kecil (emas, harta, gembira) di sekitar (cx, cy)
export const Sparkle: React.FC<{ t0: number; t1: number; cx: number; cy: number; rx: number; ry: number; n?: number; seed: string; size?: number; color?: string }> = ({
  t0, t1, cx, cy, rx, ry, n = 10, seed, size = 34, color = "#FFE58A",
}) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.3, 0.3);
  return (
    <div style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const ph = ((t * (0.7 + 0.8 * r("v")) + r("p")) % 1);
        const s = size * (0.5 + r("s")) * Math.sin(ph * Math.PI);
        const x = cx + (r("x") - 0.5) * 2 * rx;
        const y = cy + (r("y") - 0.5) * 2 * ry;
        return (
          <svg key={i} width={s * 2} height={s * 2} style={{ position: "absolute", left: x - s, top: y - s, transform: `rotate(${ph * 90}deg)` }} viewBox="-10 -10 20 20">
            <path d="M0 -10 L2 -2 L10 0 L2 2 L0 10 L-2 2 L-10 0 L-2 -2 Z" fill={color} stroke="#14100C" strokeWidth={0.8} />
          </svg>
        );
      })}
    </div>
  );
};

// garis tegang komik (radial pendek) di sekitar titik, berdenyut
export const TenseLines: React.FC<{ t0: number; t1: number; cx: number; cy: number; r: number; n?: number; color?: string }> = ({ t0, t1, cx, cy, r, n = 14, color = "#14100C" }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const env = win(t, t0, t1, 0.2, 0.3);
  const pulse = 1 + 0.08 * Math.sin(t * 12);
  return (
    <svg width={W} height={H} style={{ ...full, opacity: env }}>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.2;
        const r0 = r * pulse, r1 = r * 1.25 * pulse;
        return <line key={i} x1={cx + r0 * Math.cos(a)} y1={cy + r0 * Math.sin(a)} x2={cx + r1 * Math.cos(a)} y2={cy + r1 * Math.sin(a)} stroke={color} strokeWidth={7} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// layar: vignette sinematik gelap yang masuk perlahan (momen tegang/sedih)
export const Vignette: React.FC<{ t0: number; t1: number; strength?: number }> = ({ t0, t1, strength = 0.55 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const m1 = Math.min(t0 + 0.8, (t0 + t1) / 2), m2 = Math.max(m1 + 0.001, t1 - 0.5);
  const o = interpolate(t, [t0, m1, m2, Math.max(m2 + 0.001, t1)], [0, strength, strength, 0], clamp);
  return <div style={{ ...full, opacity: o, background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(0,0,0,0.95) 100%)" }} />;
};
