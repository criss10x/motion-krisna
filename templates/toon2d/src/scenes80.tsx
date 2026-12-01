// Properti #80 bahagia: balon emas BAHAGIA (objek utama), bukit, kerumunan, gerbang cahaya, pohon hidup baik, papan arah.
// ADAB: bean tanpa wajah; surga = gerbang cahaya/taman abstrak tanpa sosok; tanpa salib/tanda tambah/silang; tanpa lingkaran cahaya di belakang kepala.
import React from "react";
import { random } from "remotion";
import { AMIRI, FREDOKA } from "./ill";
import { Bean, INK } from "./toon";
import { ramp, BACK, cl, pulse } from "./util";

export const F: React.CSSProperties = { fontFamily: FREDOKA };
export const GOLD = "#FFD23A", GOLDHI = "#FFE7A3", CREAM = "#FFF6E0", GREEN = "#5BE08A", RED = "#FF7A6A", TEAL = "#4FD1C5";

export const SV: React.FC<{ o?: number; children: React.ReactNode }> = ({ o = 1, children }) => o <= 0.01 ? null : (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>{children}</svg>
);
export const T: React.FC<{ x: number; y: number; s: number; c?: string; o?: number; children: React.ReactNode; ar?: boolean }> = ({ x, y, s, c = "#fff", o = 1, children, ar }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={ar ? AMIRI : FREDOKA} fontWeight={700} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.16} paintOrder="stroke" strokeLinejoin="round" opacity={o} direction={ar ? "rtl" : "ltr"}>{children}</text>
);
/** balon: x,y = pusat badan; tali menjuntai sampai tx,ty bila diberikan */
export const Balon: React.FC<{ x: number; y: number; s: number; t: number; text?: string; o?: number; tx?: number; ty?: number; dim?: number; glow?: number }> = ({ x, y, s, t, text = "BAHAGIA", o = 1, tx, ty, dim = 0, glow = 1 }) => {
  if (o <= 0.01) return null;
  const sw = Math.sin(t * 2.1) * 10, by = y + 152 * s;
  const ex = tx ?? x + sw * 2 * s, ey = ty ?? by + 130 * s;
  return (
    <g opacity={o}>
      <defs><radialGradient id="bg80" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff6c8" /><stop offset="0.45" stopColor={GOLD} /><stop offset="1" stopColor="#d98a1a" /></radialGradient>
        <radialGradient id="bh80"><stop offset="0" stopColor={GOLD} stopOpacity={0.55} /><stop offset="1" stopColor={GOLD} stopOpacity={0} /></radialGradient></defs>
      <path d={`M${x},${by} Q${x - 24 * s + sw},${(by + ey) / 2} ${ex},${ey}`} stroke="#fff0c8" strokeWidth={5 * s} fill="none" strokeLinecap="round" />
      <circle cx={x} cy={y} r={290 * s} fill="url(#bh80)" opacity={glow * (1 - dim)} />
      <g transform={`translate(${x} ${y}) rotate(${sw * 0.3}) scale(${s})`}>
        <path d="M0,150 L-18,174 L18,174 Z" fill="#d98a1a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M0,-150 C92,-150 142,-84 142,-12 C142,66 70,130 0,152 C-70,130 -142,66 -142,-12 C-142,-84 -92,-150 0,-150 Z" fill="url(#bg80)" stroke={INK} strokeWidth={8} />
        <path d="M-88,-62 C-78,-96 -54,-112 -30,-118" stroke="#fffbe8" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.85} />
        {dim > 0 && <path d="M0,-150 C92,-150 142,-84 142,-12 C142,66 70,130 0,152 C-70,130 -142,66 -142,-12 C-142,-84 -92,-150 0,-150 Z" fill="#14122a" opacity={dim * 0.65} />}
        <T x={0} y={18} s={text.length > 4 ? 52 : 120}>{text}</T>
      </g>
    </g>
  );
};
/** bukit berjalan (paralaks) */
export const Hills: React.FC<{ scroll: number; y: number; c: string; amp: number; seed: number }> = ({ scroll, y, c, amp, seed }) => {
  const f = (x: number) => y + amp * Math.sin((x + scroll) / 170 + seed) + amp * 0.5 * Math.sin((x + scroll) / 71 + seed * 2);
  let d = `M-20,1940 L-20,${f(-20)}`;
  for (let x = 0; x <= 1120; x += 20) d += ` L${x},${f(x)}`;
  return <path d={d + " L1120,1940 Z"} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
};
export const Ground: React.FC<{ y: number; c: string; scroll?: number }> = ({ y, c, scroll = 0 }) => (
  <g>
    <rect x={-20} y={y} width={1120} height={800} fill={c} /><line x1={-20} x2={1100} y1={y} y2={y} stroke={INK} strokeWidth={7} />
    {new Array(9).fill(0).map((_, i) => { const x = ((i * 150 - scroll) % 1350 + 1350) % 1350 - 120; return <path key={i} d={`M${x},${y + 46 + (i % 3) * 40} h70`} stroke="rgba(0,0,0,0.22)" strokeWidth={9} strokeLinecap="round" />; })}
  </g>
);
/** 114 titik surah, satu menyala */
export const Dots114: React.FC<{ t: number; at: number; hit: number; y: number }> = ({ t, at, hit, y }) => (
  <g>
    {new Array(114).fill(0).map((_, i) => {
      const c = i % 19, r = Math.floor(i / 19), on = i === 10, k = ramp(t, at + i * 0.011, at + i * 0.011 + 0.2, BACK), h = on ? ramp(t, hit, hit + 0.35, BACK) : 0;
      return <circle key={i} cx={162 + c * 42} cy={y + r * 54} r={13 * k + 11 * h} fill={on && t > hit ? GOLD : "#6a6aa0"} stroke={INK} strokeWidth={4} opacity={on && t > hit ? 1 : 0.35 + 0.35 * k * (1 - ramp(t, hit, hit + 0.4))} />;
    })}
  </g>
);
/** kerumunan terbagi: split 0 = satu barisan, 1 = kiri & kanan */
export const Crowd: React.FC<{ t: number; split: number; y: number; still?: boolean; red?: number; gold?: number }> = ({ t, split, y, red = 0, gold = 0 }) => (
  <g>
    <g opacity={red}><ellipse cx={265} cy={y - 90} rx={270} ry={230} fill="#ff5a4a" opacity={0.22} /></g>
    <g opacity={gold}><ellipse cx={815} cy={y - 90} rx={270} ry={230} fill={GOLD} opacity={0.26} /></g>
    {new Array(16).fill(0).map((_, i) => {
      const row = i < 8 ? 0 : 1, j = i % 8, side = j < 4 ? -1 : 1;
      const x = 540 + (j - 3.5) * 108 + (row ? 24 : -24) + side * 52 * split;
      return <Bean key={i} x={x} y={y - 60 + row * 60} s={0.5} L="night" t={t} seed={i + 1} pose="stand" still hat={i % 3 === 1 ? "peci" : "none"} robe={["#cfcfe0", "#b8bcd8", "#d8d0c0"][i % 3]} />;
    })}
  </g>
);
/** gerbang cahaya (akhirat), tanpa sosok */
export const Gate: React.FC<{ x: number; y: number; s: number; open: number; o?: number }> = ({ x, y, s, open, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <defs><linearGradient id="gt80" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" /><stop offset="1" stopColor="#ffd56a" /></linearGradient></defs>
    <ellipse cx={0} cy={-190} rx={360} ry={330} fill={GOLD} opacity={0.16 * open} />
    <path d="M-170,0 L-170,-240 A170,170 0 0 1 170,-240 L170,0 Z" fill="#e9c27a" stroke={INK} strokeWidth={8} />
    <path d="M-120,0 L-120,-240 A120,120 0 0 1 120,-240 L120,0 Z" fill="url(#gt80)" stroke={INK} strokeWidth={6} />
    <path d="M-120,0 L-240,150 L240,150 L120,0 Z" fill="#ffe9a0" opacity={0.4 * open} />
    <path d="M-120,0 L-120,-240 A120,120 0 0 1 120,-240 L120,0 Z" fill="#a8703a" stroke={INK} strokeWidth={6} opacity={1 - open} />
    <line x1={0} x2={0} y1={0} y2={-358} stroke={INK} strokeWidth={6} opacity={1 - open} />
  </g>
);
/** pita cahaya tak terputus */
export const Ribbon: React.FC<{ p: number; t: number; y: number }> = ({ p, t, y }) => {
  let d = "";
  for (let i = 0; i <= 110 * p; i++) { const x = -20 + i * 10; d += `${i ? "L" : "M"}${x},${y + 34 * Math.sin(x / 120 + t * 1.6)} `; }
  return d ? <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={32} /><path d={d} stroke={GOLD} strokeWidth={21} /><path d={d} stroke="#fff6c8" strokeWidth={6} /></g> : null;
};
export const Tree: React.FC<{ x: number; y: number; g: number; t: number; fruit?: [number, string][] }> = ({ x, y, g, t, fruit = [] }) => {
  const sw = Math.sin(t * 1.5) * 1.2, spots: [number, number][] = [[-165, -330], [165, -345], [0, -490]];
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d="M-90,0 Q0,-46 90,0 Z" fill="#6a4430" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${sw}) scale(${0.12 + 0.88 * g})`} opacity={cl(g * 8)}>
        <path d="M-32,0 C-22,-90 -26,-160 -16,-250 L16,-250 C26,-160 22,-90 32,0 Z" fill="#8a5a34" stroke={INK} strokeWidth={7} />
        {[[-150, -330, 130], [150, -340, 130], [0, -460, 150], [0, -320, 150]].map(([a, b, r], i) => <circle key={`o${i}`} cx={a} cy={b} r={r + 7} fill={INK} />)}
        {[[-150, -330, 130], [150, -340, 130], [0, -460, 150], [0, -320, 150]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={["#4fb36a", "#46a561", "#63c47a", "#55b870"][i]} />)}
        {fruit.map(([k, l], i) => k > 0.01 && (
          <g key={i} transform={`translate(${spots[i][0]} ${spots[i][1]}) scale(${k})`}>
            <circle r={88} fill={GOLD} stroke={INK} strokeWidth={7} /><path d="M0,-88 q6,-22 24,-28" stroke={INK} strokeWidth={8} fill="none" />
            {l.split("|").map((w, j, a) => <T key={j} x={0} y={12 + (j - (a.length - 1) / 2) * 40} s={36}>{w}</T>)}
          </g>
        ))}
      </g>
    </g>
  );
};
export const RainC: React.FC<{ x: number; y: number; t: number; o: number }> = ({ x, y, t, o }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    {new Array(16).fill(0).map((_, i) => { const p = (t * 1.5 + random(`r${i}`)) % 1; return <line key={i} x1={-130 + i * 17} x2={-138 + i * 17} y1={40 + p * 330} y2={70 + p * 330} stroke="#9fd0ff" strokeWidth={6} strokeLinecap="round" opacity={1 - p} />; })}
    {[[-100, 0, 66], [100, 0, 66], [0, -30, 92], [0, 18, 70]].map(([a, b, r], i) => <circle key={`o${i}`} cx={a} cy={b} r={r + 6} fill={INK} />)}
    {[[-100, 0, 66], [100, 0, 66], [0, -30, 92], [0, 18, 70]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#7a86b8" />)}
  </g>
);
export const Pill: React.FC<{ x: number; y: number; text: string; k: number; c?: string; size?: number; strike?: number }> = ({ x, y, text, k, c = CREAM, size = 42, strike = 0 }) => {
  if (k <= 0.01) return null;
  const w = text.length * size * 0.56 + 60, h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y={-h / 2 + 6} width={w} height={h} rx={h / 2} fill={INK} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={size} fill={INK}>{text}</text>
      {strike > 0 && <line x1={-w / 2 + 16} x2={-w / 2 + 16 + (w - 32) * strike} y1={2} y2={2} stroke="#e03a2a" strokeWidth={11} strokeLinecap="round" />}
    </g>
  );
};
export const Mushaf: React.FC<{ x: number; y: number; s: number; t: number; o?: number }> = ({ x, y, s, t, o = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2) * 8}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={300} ry={190} fill={GOLD} opacity={0.16} />
    <path d="M0,74 L-214,50 L-214,-92 L0,-60 L214,-92 L214,50 Z" fill="#1c6a4a" stroke={INK} strokeWidth={8} />
    <path d="M0,56 C-60,24 -140,20 -198,32 L-198,-112 C-140,-124 -60,-112 0,-78 Z" fill="#fff6e0" stroke={INK} strokeWidth={6} />
    <path d="M0,56 C60,24 140,20 198,32 L198,-112 C140,-124 60,-112 0,-78 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <g key={i} stroke="#b89a6a" strokeWidth={6} strokeLinecap="round"><path d={`M-170,${-82 + i * 28} Q-100,${-90 + i * 28} -34,${-56 + i * 26}`} fill="none" /><path d={`M170,${-82 + i * 28} Q100,${-90 + i * 28} 34,${-56 + i * 26}`} fill="none" /></g>)}
  </g>
);
export const Sign: React.FC<{ x: number; y: number; text: string; k: number; on: number; c: string }> = ({ x, y, text, k, on, c }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={0.35 + 0.65 * on} strokeLinejoin="round">
    <ellipse cx={0} cy={-230} rx={220} ry={140} fill={c} opacity={0.2 * on} />
    <rect x={-13} y={-170} width={26} height={170} fill="#8a5a34" stroke={INK} strokeWidth={6} />
    <rect x={-180} y={-300} width={360} height={136} rx={26} fill={c} stroke={INK} strokeWidth={8} /><text x={0} y={-210} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={72} fill={INK}>{text}</text>
  </g>
);
export const _p = pulse;
