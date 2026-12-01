// Dunia ilustrasi #80 v2 (standar #71 + sinematik: tiap adegan ≥5 lapis, gambar memimpin).
// ADAB: bean tanpa wajah; Kiamat = alam (langit terbelah, matahari digulung, bintang jatuh, gunung seperti bulu) + padang putih; tanpa siksa;
// surga = taman + sungai + gerbang cahaya tanpa sosok; tanpa salib/plus/silang; tanpa lingkaran tepat di belakang kepala; bintang = lingkaran.
import React from "react";
import { random } from "remotion";
import { Bean, INK, mixH, Palm } from "./toon";
import { ramp, cl, lerp, pulse, BACK, EASE } from "./util";
import { AMIRI, FREDOKA } from "./ill";
import { GOLD, GOLDHI, T, Balon } from "./scenes80";

const W = 1080, H = 1920;
const R = (s: string) => random(s);
export const World: React.FC<{ o?: number; z?: number; fx?: number; fy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ o = 1, z = 1, fx = 540, fy = 1000, dx = 0, dy = 0, children }) => o <= 0.01 ? null : (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: o, overflow: "hidden" }}><g transform={`translate(${fx + dx} ${fy + dy}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g></svg>
);
export const Sky: React.FC<{ id: string; c: string[] }> = ({ id, c }) => <><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient></defs><rect x={-400} y={-300} width={1900} height={2500} fill={`url(#${id})`} /></>;
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c?: string; o?: number; ry?: number }> = ({ id, x, y, r, c = "#ffe08a", o = 1, ry }) => o <= 0.01 ? null : <g opacity={o}><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.95} /><stop offset="0.4" stopColor={c} stopOpacity={0.4} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} /></g>;
export const ridge = (y: number, a: number, seed: number, sc = 0, step = 24) => { let d = ""; for (let x = -200; x <= 1280; x += step) { const u = x + sc; d += ` L${x},${(y - a * (0.6 * Math.sin(u / 210 + seed) + 0.28 * Math.sin(u / 83 + seed * 2.3) + 0.14 * Math.sin(u / 37 + seed * 4))).toFixed(1)}`; } return `M-200,2100${d} L1280,2100 Z`; };
export const Ridge: React.FC<{ id: string; y: number; a: number; s: number; c: string; c2: string; sc?: number; ink?: number; o?: number }> = ({ id, y, a, s, c, c2, sc = 0, ink = 5, o = 1 }) => <g opacity={o}><defs><linearGradient id={id} x1="0" y1={y - a} x2="0" y2={y + 420} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={c2} /></linearGradient></defs><path d={ridge(y, a, s, sc)} fill={`url(#${id})`} stroke={INK} strokeWidth={ink} strokeLinejoin="round" /></g>;
export const peaks = (y: number, a: number, seed: string, n = 7) => { const g = (x: number) => { let v = 0; for (let i = 0; i <= n; i++) { const cx = -120 + (1320 / n) * i + 60 * (R(seed + "x" + i) - 0.5), h = 0.45 + 0.55 * R(seed + i), w = (1320 / n) * (0.75 + 0.5 * R(seed + "w" + i)); v = Math.max(v, h * Math.max(0, 1 - (Math.abs(x - cx) / w) ** 1.25)); } return v; }; let d = `M-200,2100`; for (let x = -200; x <= 1280; x += 22) d += ` L${x},${(y - a * g(x) - a * 0.07 * (R(seed + "j" + x) - 0.5) - 12 * Math.sin(x / 31)).toFixed(1)}`; return d + " L1280,2100 Z"; };
export const Puffs: React.FC<{ x: number; y: number; s: number; c: string; sh: string; seed: string; o?: number }> = ({ x, y, s, c, sh, seed, o = 1 }) => { const b = new Array(7).fill(0).map((_, i) => [(i - 3) * 62, -46 * Math.cos((i - 3) / 2.4) - 24 * R(seed + i), 54 + 30 * R(seed + "r" + i)]); return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{b.map((k, i) => <circle key={"o" + i} cx={k[0]} cy={k[1]} r={k[2] + 5} fill={INK} />)}{b.map((k, i) => <circle key={"s" + i} cx={k[0]} cy={k[1]} r={k[2]} fill={sh} />)}{b.map((k, i) => <circle key={i} cx={k[0] - 8} cy={k[1] - 14} r={k[2] * 0.8} fill={c} />)}</g>; };
export const Grass: React.FC<{ y: number; c: string; n?: number; sc?: number; seed: string; t: number; h?: number }> = ({ y, c, n = 46, sc = 0, seed, t, h = 60 }) => <g>{new Array(n).fill(0).map((_, i) => { const x = (((i * 1240) / n - sc) % 1240 + 1240) % 1240 - 80, k = h * (0.6 + 0.8 * R(seed + i)), sw = 10 * Math.sin(t * 2 + i); return <path key={i} d={`M${x - 8},${y} Q${x + sw * 0.4},${y - k * 0.6} ${x + sw},${y - k} Q${x + 8 + sw * 0.3},${y - k * 0.5} ${x + 10},${y} Z`} fill={c} stroke={INK} strokeWidth={3} />; })}</g>;
export const Flowers: React.FC<{ y: number; n: number; seed: string; k?: number; h?: number }> = ({ y, n, seed, k = 1, h = 60 }) => <g>{new Array(n).fill(0).map((_, i) => { const x = -20 + (1120 / n) * i + 30 * R(seed + i), q = cl(k * 1.6 - i / n * 0.6), yy = y + 110 * R(seed + "y" + i); return q > 0.01 && <g key={i} transform={`translate(${x} ${yy}) scale(${q})`}><path d={`M0,0 Q4,${-h / 2} 0,${-h}`} stroke="#1f6a3a" strokeWidth={7} fill="none" />{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={13 * Math.cos(p * 1.257)} cy={-h + 13 * Math.sin(p * 1.257)} r={12} fill={["#ff9ab8", "#fff0b0", "#c8a0ff", "#ff8a7a"][i % 4]} stroke={INK} strokeWidth={3} />)}<circle cx={0} cy={-h} r={8} fill={GOLD} /></g>; })}</g>;
export const Stars: React.FC<{ t: number; o: number; n?: number; y1?: number; seed?: string }> = ({ t, o, n = 130, y1 = 1150, seed = "st" }) => <g opacity={o}>{new Array(n).fill(0).map((_, i) => <circle key={i} cx={R(seed + i) * W} cy={60 + R(seed + "y" + i) * y1} r={1.2 + 3 * R(seed + "r" + i) ** 3} fill={i % 6 ? "#fff6e0" : "#bcd4ff"} opacity={0.45 + 0.55 * Math.sin(t * (1 + 2 * R(seed + "t" + i)) + i) ** 2} />)}</g>;
export const TreeS: React.FC<{ x: number; y: number; s: number; c: string; c2: string; t: number; seed?: number }> = ({ x, y, s, c, c2, t, seed = 1 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.3 + seed) * 1.2})`} strokeLinejoin="round"><path d="M-14,0 C-8,-60 -10,-100 -7,-150 L7,-150 C10,-100 8,-60 14,0 Z" fill="#7a4e30" stroke={INK} strokeWidth={5} />{[[0, -215, 86], [-62, -165, 66], [62, -168, 68], [0, -145, 70]].map((k, i) => <circle key={"o" + i} cx={k[0]} cy={k[1]} r={k[2] + 5} fill={INK} />)}{[[0, -215, 86], [-62, -165, 66], [62, -168, 68], [0, -145, 70]].map((k, i) => <circle key={i} cx={k[0]} cy={k[1]} r={k[2]} fill={c2} />)}{[[-12, -228, 66], [-70, -176, 46], [50, -182, 48]].map((k, i) => <circle key={"h" + i} cx={k[0]} cy={k[1]} r={k[2]} fill={c} />)}</g>;
export const Town: React.FC<{ y: number; c: string; lit: string; seed: string; n?: number; h?: number; sink?: number }> = ({ y, c, lit, seed, n = 11, h = 150, sink = 0 }) => <g>{new Array(n).fill(0).map((_, i) => { const w = 92 + 50 * R(seed + "w" + i), hh = h * (0.5 + 0.9 * R(seed + i)), x = -40 + i * (1160 / n), tilt = sink * (R(seed + "t" + i) - 0.5) * 34; return <g key={i} transform={`translate(${x + w / 2} ${y + sink * 130 * R(seed + "s" + i)}) rotate(${tilt})`}><rect x={-w / 2} y={-hh} width={w} height={hh + 60} fill={mixH(c, "#000000", 0.18 * R(seed + "c" + i))} stroke={INK} strokeWidth={5} /><rect x={-w / 2 - 5} y={-hh - 12} width={w + 10} height={16} fill={c} stroke={INK} strokeWidth={4} />{[0.28, 0.6].map((q, j) => [-0.28, 0, 0.28].map((p, m) => R(seed + i + j + m) > 0.35 && <rect key={`${j}${m}`} x={p * w - 8} y={-hh + q * hh - 8} width={16} height={22} rx={7} fill={R(seed + "l" + i + j + m) > 0.4 ? lit : "#1a1430"} stroke={INK} strokeWidth={3} />))}</g>; })}</g>;

/** pengejar balon jauh */
const Runner: React.FC<{ x: number; y: number; s: number; t: number; seed: number; robe: string; hat?: "peci" | "none" | "turban" }> = ({ x, y, s, t, seed, robe, hat = "none" }) => <><Balon x={x + 170 * s} y={y - 330 * s + 12 * Math.sin(t * 3 + seed)} s={0.62 * s} t={t + seed} glow={0.6} /><Bean x={x} y={y} s={s} L="golden" t={t * 1.9 + seed} seed={seed} pose="walk" lean={12} hat={hat} robe={robe} /></>;

// ========== 0. HOOK: semua orang mengejar ==========
export const WHook: React.FC<{ t: number; o: number; lunge: number }> = ({ t, o, lunge }) => { const sc = t * 420; return (
  <World o={o} z={1 + 0.012 * t}>
    <Sky id="k0" c={["#241653", "#6a2f7a", "#d4556a", "#ff9a52", "#ffd07a", "#ffd07a"]} />
    <Glow id="k0g" x={860} y={1130} r={520} c="#fff0b0" />
    <circle cx={860} cy={1130} r={110} fill="#fff3c4" />
    <Puffs x={180 - t * 10} y={760} s={0.9} c="#ffb48a" sh="#d86a7a" seed="a" o={0.85} /><Puffs x={880 - t * 14} y={700} s={0.7} c="#ffa07a" sh="#b8507a" seed="b" o={0.7} />
    <path d={peaks(1120, 190, "mh", 6)} fill="#7a3f7e" stroke={INK} strokeWidth={4} transform={`translate(${-((sc * 0.03) % 60)} 0)`} /><path d={peaks(1150, 120, "mi", 9)} fill="#5f3474" stroke={INK} strokeWidth={4} />
    <Town y={1190} c="#4a2a66" lit="#ffc46a" seed="tw" n={10} h={110} />
    <Ridge id="k0a" y={1195} a={26} s={1} c="#5a2f6a" c2="#33204e" sc={sc * 0.25} />
    <Runner x={120 + 10 * Math.sin(t)} y={1200} s={0.36} t={t} seed={3} robe="#c0583a" /><Runner x={930} y={1204} s={0.4} t={t} seed={5} robe="#8a9a4a" hat="turban" /><Runner x={520} y={1196} s={0.32} t={t} seed={8} robe="#d6b47a" hat="peci" />
    <Ridge id="k0b" y={1290} a={20} s={3} c="#6a3560" c2="#2a1838" sc={sc * 0.6} />
    <path d="M-200,1390 C200,1350 800,1350 1280,1390 L1280,2100 L-200,2100 Z" fill="#8a4a52" stroke={INK} strokeWidth={6} />
    <path d="M-200,1440 C200,1404 800,1404 1280,1440 L1280,2100 L-200,2100 Z" fill="#6d3a4a" />
    {new Array(10).fill(0).map((_, i) => { const x = ((i * 190 - sc) % 1900 + 1900) % 1900 - 300; return <ellipse key={i} cx={x} cy={1420 + (i % 3) * 60} rx={46} ry={9} fill="#4a2538" />; })}
    {new Array(6).fill(0).map((_, i) => { const q = ((t * 2.2 + i / 6) % 1); return <circle key={i} cx={250 - q * 190} cy={1372 - q * 60 * R("d" + i)} r={14 + 34 * q} fill="#ffd9b0" opacity={0.55 * (1 - q)} />; })}
    <Bean x={330 + 55 * lunge} y={1392} s={1.32} L="golden" t={t * 1.9} seed={1} pose="walk" lean={13} hat="peci" robe="#2f8f9f" />
    {[0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} transform={`translate(${300 - q * 70} ${960 - q * 40 + i * 14}) scale(${1 - q * 0.4})`} d="M0,-22 C9,-8 14,0 14,7 C14,16 7,21 0,21 C-7,21 -14,16 -14,7 C-14,0 -9,-8 0,-22 Z" fill="#bfe8ff" stroke={INK} strokeWidth={4} opacity={1 - q} />; })}
    <Balon x={770 + 60 * lunge + 18 * Math.sin(t * 2)} y={900 - 50 * lunge + 14 * Math.sin(t * 3)} s={1.12} t={t} />
    <Grass y={1960} c="#2a1430" seed="g0" t={t} sc={sc * 1.4} n={30} h={300} />
  </World>); };

// ========== 1–2. mushaf raksasa di perpustakaan langit ==========
export const Rehal: React.FC<{ x: number; y: number; s: number; t: number; glow: number; turn: number }> = ({ x, y, s, t, glow, turn }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
  <Glow id="rhg" x={0} y={-120} r={460} ry={330} c="#ffe9a8" o={glow} />
  <path d="M-250,10 L250,10 L210,86 L-210,86 Z" fill="#a86a34" stroke={INK} strokeWidth={8} /><path d="M-190,86 L190,86 L230,230 L-230,230 Z" fill="#8a5428" stroke={INK} strokeWidth={8} /><path d="M-120,230 L-120,170 A120,60 0 0 1 120,170 L120,230 Z" fill="#4a2a18" stroke={INK} strokeWidth={6} />
  <path d="M0,40 L-330,-30 L-330,-210 L0,-120 L330,-210 L330,-30 Z" fill="#14694a" stroke={INK} strokeWidth={9} />
  <path d="M0,22 C-100,-34 -220,-48 -308,-44 L-308,-226 C-220,-236 -100,-206 0,-140 Z" fill="#fff4d6" stroke={INK} strokeWidth={6} /><path d="M0,22 C100,-34 220,-48 308,-44 L308,-226 C220,-236 100,-206 0,-140 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} />
  <path d="M-290,-206 C-210,-214 -110,-188 -22,-132 L-22,-14 C-110,-58 -210,-72 -290,-66 Z M290,-206 C210,-214 110,-188 22,-132 L22,-14 C110,-58 210,-72 290,-66 Z" fill="none" stroke="#d8b25a" strokeWidth={5} />
  {[0, 1, 2, 3, 4].map((i) => <g key={i} stroke="#6a5436" strokeWidth={5} strokeLinecap="round" fill="none"><path d={`M-262,${-182 + i * 24} Q-150,${-188 + i * 24} -48,${-128 + i * 23}`} strokeDasharray="38 12 64 14" /><path d={`M262,${-182 + i * 24} Q150,${-188 + i * 24} 48,${-128 + i * 23}`} strokeDasharray="52 12 30 14" /></g>)}
  {turn > 0 && [0, 1, 2].map((i) => { const q = (turn * 1.4 + i / 3) % 1, a = Math.cos(q * Math.PI); return <path key={i} d={`M0,-140 C${100 * a},${-206 - 60 * Math.sin(q * Math.PI)} ${220 * a},${-236 - 90 * Math.sin(q * Math.PI)} ${308 * a},${-226 - 60 * Math.sin(q * Math.PI)} L${308 * a},${-44 - 60 * Math.sin(q * Math.PI)} C${220 * a},${-48 - 40 * Math.sin(q * Math.PI)} ${100 * a},${-34} 0,22 Z`} fill="#fff8e4" stroke={INK} strokeWidth={4} opacity={0.9} />; })}
</g>;
export const WLibrary: React.FC<{ t: number; o: number; turn: number; z: number; warm: number; fly: number }> = ({ t, o, turn, z, warm, fly }) => (
  <World o={o} z={z} fy={1100}>
    <Sky id="k1" c={[mixH("#060a2a", "#0a2620", warm), mixH("#16225e", "#1a5244", warm), mixH("#2a2f78", "#2f7a5a", warm), mixH("#241c4e", "#3a4a2a", warm)]} />
    <Stars t={t} o={0.8} n={70} y1={1000} />
    {[-40, 900].map((x, k) => <g key={k}><rect x={x} y={300} width={220} height={1300} fill={mixH("#3a2440", "#4a3420", warm)} stroke={INK} strokeWidth={7} />{[0, 1, 2, 3, 4, 5].map((r) => <g key={r}><rect x={x + 14} y={470 + r * 160} width={192} height={16} fill="#6a3f2a" stroke={INK} strokeWidth={4} />{[0, 1, 2, 3, 4].map((b) => { const h = 90 + 30 * R(`bk${k}${r}${b}`); return <rect key={b} x={x + 20 + b * 37} y={470 + r * 160 - h} width={31} height={h} rx={4} fill={["#2f7a5a", "#8a3a4a", "#3a5a9a", "#b8823a", "#6a4a8a"][(b + r * 2 + k) % 5]} stroke={INK} strokeWidth={4} />; })}</g>)}</g>)}
    {[300, 780].map((x, i) => <g key={i} transform={`translate(${x} 250) rotate(${2 * Math.sin(t * 1.4 + i)})`}><line x1={0} x2={0} y1={-300} y2={360} stroke={INK} strokeWidth={6} /><Glow id={"lm" + i} x={0} y={430} r={170} c="#ffc46a" /><path d="M-40,360 L40,360 L54,440 L34,500 L-34,500 L-54,440 Z" fill="#ffd98a" stroke={INK} strokeWidth={6} /><path d="M-46,360 L46,360 L0,320 Z" fill="#b8823a" stroke={INK} strokeWidth={6} /></g>)}
    <path d="M-200,1440 L1280,1440 L1280,2100 L-200,2100 Z" fill={mixH("#2c1a36", "#3c2a1a", warm)} stroke={INK} strokeWidth={7} />
    <ellipse cx={540} cy={1500} rx={520} ry={120} fill="#8a2f3f" stroke={INK} strokeWidth={6} /><ellipse cx={540} cy={1500} rx={460} ry={98} fill="none" stroke="#e0b050" strokeWidth={8} /><ellipse cx={540} cy={1500} rx={400} ry={80} fill="none" stroke="#e0b050" strokeWidth={4} strokeDasharray="18 14" />
    <Rehal x={540} y={1270} s={1.12} t={t} glow={0.9} turn={turn} />
    {new Array(26).fill(0).map((_, i) => { const q = ((t * 0.35 + R("f" + i)) % 1); return <text key={i} x={540 + (R("fx" + i) - 0.5) * 700 * q + 20 * Math.sin(t * 2 + i)} y={1130 - q * 620} fontFamily={AMIRI} fontWeight={700} fontSize={34 + 30 * R("fs" + i)} fill={i % 3 ? GOLDHI : GOLD} opacity={fly * Math.sin(q * Math.PI) * 0.85}>{["ب", "س", "ع", "د", "ق", "ن", "ر", "ح"][i % 8]}</text>; })}
  </World>);

// ========== 3a. Kiamat: alam runtuh ==========
export const WKiamat: React.FC<{ t: number; a: number; o: number; sun: number; split: number; fall: number; crumble: number; quake: number }> = ({ t, a, o, sun, split, fall, crumble, quake }) => { const u = t - a; return (
  <World o={o} z={1.03 + 0.035 * u} fy={1000} dx={quake * 13 * Math.sin(t * 47)} dy={quake * 10 * Math.sin(t * 61)}>
    <Sky id="k3" c={[mixH("#3a1228", "#12040c", sun), mixH("#8a2430", "#3a0a18", sun), mixH("#e0562e", "#7a1a1a", sun), mixH("#ffb04a", "#c23a1a", sun), "#5a1a1a"]} />
    <Stars t={t} o={0.7 * sun} n={80} y1={900} />
    {/* langit terbelah */}
    {split > 0.01 && (() => { const pts = [[640, -40], [560, 130], [650, 270], [540, 420], [620, 560], [520, 700], [585, 830]]; const w = 70 * split; const L = pts.map(([x, y], i) => `${x - w * (1 - i / 7)},${y}`).join(" L"), Rr = [...pts].reverse().map(([x, y], i) => `${x + w * (1 - (6 - i) / 7)},${y}`).join(" L"); return <g><path d={`M${L} L${Rr} Z`} fill="#fff0b8" stroke="#ff7a2a" strokeWidth={14} strokeLinejoin="round" /><path d={`M${L} L${Rr} Z`} fill="#fffbe8" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M560,130 L420,210 L440,290 L330,360 M540,420 L720,500 L705,580 L820,640 M520,700 L400,770" stroke="#ffd27a" strokeWidth={10 * split} fill="none" strokeLinecap="round" opacity={split} /></g>; })()}
    {/* matahari digulung: cakram menggelap dilipat selubung */}
    <g transform={`translate(815 ${560 + 30 * sun})`}><Glow id="k3s" x={0} y={0} r={420} c="#ffd27a" o={1 - 0.75 * sun} /><circle r={130} fill={mixH("#fff0b0", "#4a1a14", sun)} stroke={INK} strokeWidth={7} /><defs><clipPath id="sunc"><circle r={127} /></clipPath></defs><g clipPath="url(#sunc)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-140,${-150 + 300 * cl(sun * 1.5 - i * 0.12)} q70,${30 - i * 4} 140,0 t140,0 V-220 H-140 Z`} fill={["#180810", "#2a0c14", "#3c121a", "#541a1c", "#6e241e"][4 - i]} stroke={INK} strokeWidth={3} />)}</g><path d={`M-128,${-140 + 285 * sun} q64,26 128,0 t128,0`} stroke="#ff9a4a" strokeWidth={9} fill="none" opacity={sun < 0.98 ? 1 : 0} clipPath="url(#sunc)" /></g>
    {/* bintang berjatuhan */}
    {fall > 0 && new Array(34).fill(0).map((_, i) => { const q = cl((fall * 2.6 - R("sf" + i) * 1.7)), x = R("sx" + i) * 1350 - 60 - q * 260, y = 120 + R("sy" + i) * 300 + q * 1150; return q > 0 && q < 1 && <g key={i}><line x1={x + 60} y1={y - 265} x2={x} y2={y} stroke="#ffd98a" strokeWidth={5 + 5 * R("sw" + i)} strokeLinecap="round" opacity={0.45} /><line x1={x + 24} y1={y - 110} x2={x} y2={y} stroke="#fff6d8" strokeWidth={7} strokeLinecap="round" opacity={0.85} /><circle cx={x} cy={y} r={9 + 9 * R("sr" + i)} fill="#fffbe0" stroke="#ff9a3a" strokeWidth={4} /></g>; })}
    <Puffs x={150 - u * 22} y={420} s={1.2} c="#6a1a26" sh="#2c0a16" seed="kc" /><Puffs x={990 + u * 18} y={330} s={1} c="#5a1622" sh="#260812" seed="kd" /><Puffs x={380 - u * 26} y={300} s={0.9} c="#7a222a" sh="#340c18" seed="ke" o={0.9} />
    {/* gunung → bulu dihamburkan */}
    <g transform={`translate(0 ${crumble * 190})`}><path d={peaks(1180, 560, "mk", 4)} fill="#5a1e2c" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d={peaks(1230, 360, "ml", 6)} fill="#42141f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${150 + i * 270},${760 + 60 * R("cr" + i)} l34,90 l-28,60 l46,120 l-20,90`} stroke="#ff8a3a" strokeWidth={10 * crumble} fill="none" strokeLinejoin="round" opacity={crumble} />)}</g>
    {new Array(60).fill(0).map((_, i) => { const q = cl(crumble * 1.7 - R("w" + i) * 0.7); if (q <= 0.01) return null; const bx = R("wx" + i) * 1180 - 50, by = 720 + R("wy" + i) * 430, x = bx + (R("wd" + i) - 0.5) * 420 * q + 22 * Math.sin(t * 2 + i), y = by - 260 * q * (0.4 + R("wu" + i)); const r = 16 + 34 * R("wr" + i); return <g key={i} opacity={Math.min(1, q * 3) * (1 - 0.35 * q)} transform={`translate(${x} ${y}) rotate(${q * 120 * (i % 2 ? 1 : -1)})`}>{[[-0.8, 0.1, 0.6], [0.75, 0.15, 0.62], [-0.3, -0.5, 0.66], [0.4, -0.45, 0.6], [0, 0.35, 0.7]].map((k, j) => <circle key={"a" + j} cx={k[0] * r} cy={k[1] * r} r={k[2] * r + 3} fill="#3a0f16" />)}{[[-0.8, 0.1, 0.6], [0.75, 0.15, 0.62], [-0.3, -0.5, 0.66], [0.4, -0.45, 0.6], [0, 0.35, 0.7]].map((k, j) => <circle key={j} cx={k[0] * r} cy={k[1] * r} r={k[2] * r} fill={["#c98a6a", "#a85a4a", "#d8b08a", "#8a3a3a", "#e8d2ac"][(i + (j > 2 ? 1 : 0)) % 5]} />)}<path d={`M${r},${r * 0.2} q${r * 0.9},${-r * 0.3} ${r * 1.6},${r * 0.2} M${r * 0.8},${-r * 0.3} q${r * 0.7},${-r * 0.4} ${r * 1.3},${-r * 0.1}`} stroke="#e8d2ac" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g>; })}
    <Town y={1330} c="#34121c" lit="#ff9a4a" seed="kt" n={9} h={210} sink={ramp(u, 0.6, 3.2, (x) => x)} />
    <path d="M-200,1380 L120,1362 L420,1392 L700,1360 L980,1388 L1280,1368 L1280,2100 L-200,2100 Z" fill="#2a0c14" stroke={INK} strokeWidth={8} />
    {/* bumi retak, cahaya bara */}
    {[[540, 1385, "l-70,90 l60,80 l-120,120 l50,110 l-90,160"], [760, 1376, "l60,110 l-40,90 l110,130 l-30,150"], [270, 1378, "l-60,100 l40,80 l-110,140 l20,140"]].map(([x, y, d], i) => <g key={i} strokeLinejoin="round" fill="none" opacity={cl(quake * 1.4 + ramp(u, 0.3, 1))}><path d={`M${x},${y} ${d}`} stroke={INK} strokeWidth={46} /><path d={`M${x},${y} ${d}`} stroke="#ff5a1a" strokeWidth={30} /><path d={`M${x},${y} ${d}`} stroke="#ffd27a" strokeWidth={11} /></g>)}
    {new Array(30).fill(0).map((_, i) => { const q = (t * (0.25 + 0.3 * R("e" + i)) + R("eo" + i)) % 1; return <circle key={i} cx={R("ex" + i) * W + 30 * Math.sin(t * 2 + i)} cy={1700 - q * 1500} r={3 + 6 * R("er" + i)} fill={i % 2 ? "#ffb04a" : "#ff6a2a"} opacity={Math.sin(q * 3.14)} />; })}
  </World>); };

// ========== 3b–4. Padang Mahsyar: tanah putih, lautan manusia ==========
const Blob: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-9,0 C-10,-14 -7,-24 -5,-27 C-11,-30 -11,-43 0,-44 C11,-43 11,-30 5,-27 C7,-24 10,-14 9,0 Z" fill={c} />;
export const WMahsyar: React.FC<{ t: number; a: number; o: number; hush: number; izin: number; split: number; red: number; gold: number; z: number; fx: number }> = ({ t, a, o, hush, izin, split, red, gold, z, fx }) => {
  const rows = 17, HY = 900;
  return (
  <World o={o} z={z} fx={fx} fy={1180}>
    <Sky id="k4" c={["#2a1a24", "#6a3430", "#c8703a", "#f2b060", "#f6d9a8", "#f6d9a8"]} />
    {/* sisi celaka & sisi bahagia */}
    <defs><linearGradient id="mr" x1="0" x2="1"><stop offset="0" stopColor="#24040c" stopOpacity={0.96} /><stop offset="0.8" stopColor="#5a0c14" stopOpacity={0.8} /><stop offset="1" stopColor="#5a0c14" stopOpacity={0} /></linearGradient><linearGradient id="mg" x1="1" x2="0"><stop offset="0" stopColor="#fff3b8" stopOpacity={0.95} /><stop offset="0.8" stopColor="#ffd878" stopOpacity={0.6} /><stop offset="1" stopColor="#ffd878" stopOpacity={0} /></linearGradient></defs>
    {/* matahari dekat */}
    <Glow id="k4s" x={540} y={430} r={760} c="#ffcf6a" o={0.95 - 0.5 * split} /><g opacity={1 - 0.6 * split}><circle cx={540} cy={330} r={250} fill="#ffe8a0" stroke="#ff9a3a" strokeWidth={14} /><circle cx={540} cy={330} r={210} fill="#fff5cc" /></g>
    {new Array(7).fill(0).map((_, i) => <path key={i} d={`M-100,${640 + i * 36} q150,${14 * Math.sin(t * 2 + i)} 300,0 t300,0 t300,0 t300,0`} stroke="#fff0c8" strokeWidth={5} fill="none" opacity={0.22} />)}
    {/* langit terbuka: cahaya izin */}
    {izin > 0.01 && <g opacity={izin}><defs><linearGradient id="iz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="1" stopColor="#fff6cc" stopOpacity={0.15} /></linearGradient></defs><path d={`M${540 - 250 * izin},-60 L${540 + 250 * izin},-60 L${540 + 460 * izin},1420 L${540 - 460 * izin},1420 Z`} fill="url(#iz)" /><path d="M400,-60 L680,-60 L800,1420 L280,1420 Z" fill="#ffffff" opacity={0.25 + 0.1 * Math.sin(t * 4)} /></g>}
    <Puffs x={100 - 90 * izin} y={170} s={1.5} c="#8a4a3a" sh="#4a2028" seed="pa" /><Puffs x={980 + 90 * izin} y={150} s={1.5} c="#8a4a3a" sh="#4a2028" seed="pb" /><Puffs x={330 - 190 * izin} y={60} s={1.4} c="#9a5440" sh="#5a262c" seed="pc" /><Puffs x={760 + 190 * izin} y={60} s={1.4} c="#9a5440" sh="#5a262c" seed="pd" />
    {/* tanah putih kemerahan, rata tanpa tanda */}
    <defs><linearGradient id="ld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8e2c6" /><stop offset="0.5" stopColor="#efcdb0" /><stop offset="1" stopColor="#b98a7a" /></linearGradient></defs>
    <rect x={-400} y={HY} width={1900} height={1300} fill="url(#ld)" />
    <rect x={-400} y={HY - 4} width={1900} height={8} fill="#fff3dc" opacity={0.8} />
    {split > 0.01 && <><rect x={-400} y={-200} width={940} height={2400} fill="url(#mr)" opacity={red * 0.9 * split} /><rect x={540} y={-200} width={960} height={2400} fill="url(#mg)" opacity={gold * 0.85 * split} /></>}
    {/* lautan manusia: makin dekat makin besar */}
    {new Array(rows).fill(0).map((_, r) => {
      const k = r / (rows - 1), y = HY + 12 + 560 * k ** 1.9, s = 0.34 + 2.1 * k ** 1.5, gap = 15 + 74 * k ** 1.5, n = Math.ceil(1500 / gap);
      if (k > 0.72) return null;
      return <g key={r}>{new Array(n).fill(0).map((_, i) => { const x0 = 540 + (i - n / 2 + (r % 2) * 0.5) * gap + gap * 0.3 * (R(`j${r}${i}`) - 0.5), left = x0 < 540, x = x0 + (left ? -1 : 1) * split * (40 + 120 * k); const base = mixH("#e8cfb8", "#6a4a4a", 0.25 + 0.6 * k - 0.3 * R(`c${r}${i}`)); const c = left ? mixH(base, "#1c060c", 0.85 * red) : mixH(base, "#c89a4a", 0.55 * gold); return <Blob key={i} x={x} y={y + 1.5 * Math.sin(t * 1.6 + i + r)} s={s} c={c} />; })}</g>; })}
    {/* jurang pemisah */}
    {split > 0.01 && <g opacity={cl(split * 2)}><path d={`M540,${HY} L${540 + 150 * split},2100 L${540 - 150 * split},2100 Z`} fill="#fff9e0" stroke={GOLD} strokeWidth={10} strokeLinejoin="round" /><path d={`M540,${HY} L${540 + 60 * split},2100 L${540 - 60 * split},2100 Z`} fill="#ffffff" /></g>}
    {/* barisan depan: bean besar menunduk */}
    {[[-10, 1290, 0.56, 3], [115, 1270, 0.54, 1], [240, 1295, 0.57, 4], [365, 1270, 0.54, 11], [470, 1292, 0.56, 12], [610, 1292, 0.56, 2], [715, 1270, 0.54, 5], [840, 1295, 0.57, 6], [965, 1270, 0.54, 13], [1090, 1290, 0.56, 14], [30, 1850, 1.15, 7], [300, 1880, 1.2, 8], [780, 1880, 1.2, 9], [1050, 1850, 1.15, 10]].map(([x, y, s, sd], i) => { const left = x < 540; return <Bean key={i} x={x + (left ? -1 : 1) * 70 * split} y={y + 40} s={s} L={left && red > 0.5 ? "night" : "golden"} t={t} seed={sd} still pose={i % 3 === 1 ? "chest" : "stand"} hat="none" robe={left ? mixH("#e6d8c8", "#5a3a40", red) : mixH("#e6d8c8", "#fff6d8", gold)} lean={(left ? 3 : -3) * (1 - gold * (left ? 0 : 1))} />; })}
    {/* hening: gelembung bicara menguap */}
    {hush > 0.01 && [[180, 1120, 0], [420, 1180, 0.35], [700, 1150, 0.7], [900, 1200, 1.05]].map(([x, y, d], i) => { const q = cl((t - a - d) / 1.5); return q > 0 && q < 1 && <g key={i} transform={`translate(${x} ${y - 90 * q}) scale(${0.6 + 0.5 * Math.min(1, q * 4)})`} opacity={hush * (1 - q)}><path d="M-80,-50 Q-80,-74 -56,-74 L56,-74 Q80,-74 80,-50 L80,10 Q80,34 56,34 L-6,34 L-34,62 L-30,34 L-56,34 Q-80,34 -80,10 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} strokeDasharray={q > 0.35 ? "22 18" : "none"} />{[-34, 0, 34].map((dx, j) => <circle key={j} cx={dx} cy={-20} r={9} fill={INK} opacity={cl(1 - q * 2.2)} />)}</g>; })}
    {red > 0.01 && new Array(22).fill(0).map((_, i) => { const q = (t * 0.3 + R("me" + i)) % 1; return <circle key={i} cx={R("mx" + i) * 470} cy={1800 - q * 1300} r={3 + 5 * R("mr" + i)} fill="#ff7a3a" opacity={red * split * Math.sin(q * 3.14) * 0.9} />; })}
    {gold > 0.01 && new Array(22).fill(0).map((_, i) => { const q = (t * 0.25 + R("ge" + i)) % 1; return <circle key={i} cx={610 + R("gx" + i) * 470} cy={1800 - q * 1300} r={3 + 6 * R("gr" + i)} fill="#fffbe0" opacity={gold * split * Math.sin(q * 3.14)} />; })}
  </World>); };

// ========== 5. langit 114 bintang, satu menyala ==========
export const WSky114: React.FC<{ t: number; o: number; show: number; hit: number }> = ({ t, o, show, hit }) => { const P = new Array(114).fill(0).map((_, i) => { const a = i * 2.39996, r = 34 * Math.sqrt(i + 1.4); return [540 + r * Math.cos(a) * 1.2, 800 + r * Math.sin(a) * 0.7]; }); const [hx, hy] = [540, 720]; return (
  <World o={o} z={1 + 0.06 * ramp(t, hit, hit + 2)} fy={900}>
    <Sky id="k5" c={["#04061e", "#0c1448", "#24307e", "#5a4a8a", "#b86a7a"]} />
    <Glow id="k5m" x={540} y={800} r={620} ry={430} c="#6a7ae0" o={0.55} />
    <Stars t={t} o={0.6} n={110} y1={1200} seed="s5" />
    {P.map(([x, y], i) => { if (i === 10) return null; const k = ramp(show, i * 0.011, i * 0.011 + 0.25, BACK); return <circle key={i} cx={x} cy={y} r={8 * k} fill="#cfd8ff" opacity={lerp(0.85, 0.28, ramp(t, hit, hit + 0.4))} stroke="#0a0c2a" strokeWidth={2} />; })}
    {(() => { const k = ramp(t, hit, hit + 0.5, BACK), [px, py] = P[10], x = lerp(px, hx, ramp(t, hit + 0.1, hit + 0.8, EASE)), y = lerp(py, hy + 60, ramp(t, hit + 0.1, hit + 0.8, EASE)); return <g><path d={`M${x - 26},${y} L${x + 26},${y} L720,1345 L360,1345 Z`} fill="#ffe9a8" opacity={0.3 * k} /><Glow id="k5h" x={x} y={y} r={250 * (0.3 + 0.7 * k)} c="#ffd97a" o={k} /><circle cx={x} cy={y} r={9 + 34 * k} fill={k > 0.1 ? GOLD : "#cfd8ff"} stroke={INK} strokeWidth={5} /></g>; })()}
    <path d={peaks(1150, 190, "m5", 7)} fill="#2c2458" stroke={INK} strokeWidth={5} /><Ridge id="k5a" y={1200} a={34} s={2} c="#4a3564" c2="#1c1434" /><Ridge id="k5b" y={1290} a={26} s={5} c="#5f4266" c2="#1a1028" />
    <Palm x={110} y={1300} s={1.0} L="night" t={t} seed={1} lean={0} /><Palm x={985} y={1290} s={0.85} L="night" t={t} seed={3} lean={0} />
    <Bean x={540} y={1345} s={0.8} L="night" t={t} seed={1} pose={t > hit ? "up" : "stand"} hat="peci" robe="#2f8f9f" />
    <Ridge id="k5c" y={1470} a={30} s={8} c="#2c1c3c" c2="#0c0818" />
  </World>); };

// ========== 6. taman, sungai mengalir, gerbang cahaya ==========
export const GateR: React.FC<{ x: number; y: number; s: number; open: number; o?: number }> = ({ x, y, s, open, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round"><Glow id={"gr" + Math.round(x)} x={0} y={-210} r={620} c="#fff0b0" o={0.3 + 0.7 * open} />{open > 0.05 && new Array(9).fill(0).map((_, i) => { const a = -Math.PI + (Math.PI / 8) * i; return <path key={i} d={`M0,-220 L${760 * Math.cos(a - 0.05)},${-220 + 760 * Math.sin(a - 0.05)} L${760 * Math.cos(a + 0.05)},${-220 + 760 * Math.sin(a + 0.05)} Z`} fill="#fff6c8" opacity={0.22 * open} />; })}<rect x={-236} y={-470} width={472} height={470} rx={18} fill="#e8c98a" stroke={INK} strokeWidth={9} /><rect x={-212} y={-446} width={424} height={446} fill="none" stroke="#b8863a" strokeWidth={6} strokeDasharray="20 12" /><path d="M-150,0 L-150,-240 A150,150 0 0 1 150,-240 L150,0 Z" fill="#fffbe6" stroke={INK} strokeWidth={8} /><path d="M-150,0 L-150,-240 A150,150 0 0 1 0,-390 L0,0 Z" fill="#9a6a34" stroke={INK} strokeWidth={6} transform={`translate(-150 0) scale(${1 - 0.85 * open} 1) translate(150 0)`} /><path d="M150,0 L150,-240 A150,150 0 0 0 0,-390 L0,0 Z" fill="#8a5c2c" stroke={INK} strokeWidth={6} transform={`translate(150 0) scale(${1 - 0.85 * open} 1) translate(-150 0)`} /></g>;
export const WGarden: React.FC<{ t: number; a: number; o: number; open: number; bloom: number; flow: number; z: number }> = ({ t, o, open, bloom, flow, z }) => (
  <World o={o} z={z} fy={1080}>
    <Sky id="k6" c={["#3a5aa8", "#7aa0d8", "#f0c8a8", "#ffe6b0", "#ffe6b0"]} />
    <Puffs x={150 + 20 * Math.sin(t * 0.2)} y={820} s={0.9} c="#fff6e8" sh="#f0c8b8" seed="ga" /><Puffs x={930} y={860} s={0.8} c="#fff6e8" sh="#f0c8b8" seed="gb" />
    <path d={peaks(1080, 190, "mg", 6)} fill="#7aa0b8" stroke={INK} strokeWidth={4} opacity={0.9} /><Ridge id="k6a" y={1090} a={36} s={2} c="#6ab48a" c2="#3a7a5a" /><Ridge id="k6b" y={1150} a={22} s={6} c="#5fb86a" c2="#2f7a4a" />
    {[60, 190, 330, 760, 890, 1030].map((x, i) => <TreeS key={i} x={x} y={1170 + (i % 2) * 24} s={0.72 * bloom + 0.02} c="#7ad47a" c2="#46a561" t={t} seed={i} />)}
    <GateR x={540} y={1190} s={0.72} open={open} />
    <Ridge id="k6c" y={1230} a={16} s={4} c="#6cc86a" c2="#2a7a42" />
    {/* sungai */}
    <path d="M500,1196 C560,1290 420,1370 520,1470 C620,1570 300,1680 360,2100 L980,2100 C860,1740 820,1600 720,1480 C640,1380 660,1290 580,1196 Z" fill="#4ab8e0" stroke={INK} strokeWidth={7} />
    {new Array(16).fill(0).map((_, i) => { const q = ((t * 0.28 + i / 16) % 1), y = 1210 + q * 800, x = 540 + 60 * Math.sin(q * 5) + (i % 3 - 1) * 60 * q + 80 * q; return <path key={i} d={`M${x - 40 * (0.3 + q)},${y} q${20 * (0.3 + q)},-12 ${40 * (0.3 + q)},0 t${40 * (0.3 + q)},0`} stroke={flow > 0.3 ? "#fffbe0" : "#d8f4ff"} strokeWidth={4 + 7 * q} fill="none" strokeLinecap="round" opacity={0.85} />; })}
    <path d="M500,1196 C560,1290 420,1370 520,1470 C620,1570 300,1680 360,2100 L980,2100 C860,1740 820,1600 720,1480 C640,1380 660,1290 580,1196 Z" fill="#ffd45a" opacity={0.85 * flow} />
    <Flowers y={1330} n={12} seed="fa" k={bloom} h={56} /><Flowers y={1540} n={9} seed="fb" k={bloom} h={90} />
    {new Array(16).fill(0).map((_, i) => { const q = (t * 0.2 + R("pt" + i)) % 1; return <ellipse key={i} cx={R("px" + i) * W + 60 * Math.sin(t + i)} cy={700 + q * 1100} rx={11} ry={6} transform={`rotate(${t * 60 + i * 40} ${R("px" + i) * W} ${700 + q * 1100})`} fill={i % 2 ? "#ffc8d8" : "#fff0c0"} opacity={bloom * Math.sin(q * 3.14)} />; })}
    <g transform={`translate(${120 + t * 12 % 300} 700)`}>{[0, 1, 2].map((i) => <path key={i} d={`M${i * 70},${i * 22} q16,${-18 - 8 * Math.sin(t * 8 + i)} 32,0 q16,${-18 - 8 * Math.sin(t * 8 + i)} 32,0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
    <Puffs x={60} y={1900} s={2} c="#3f9a52" sh="#226a38" seed="bu" /><Puffs x={1060} y={1900} s={1.9} c="#3f9a52" sh="#226a38" seed="bv" />
  </World>);

// ========== 7. jembatan dunia → akhirat ==========
export const WBridge: React.FC<{ t: number; o: number; p: number; pan: number }> = ({ t, o, p, pan }) => (
  <World o={o} dx={-60 * pan} z={1.05}>
    <defs><linearGradient id="k7" x1="0" x2="1"><stop offset="0" stopColor="#4a5a7a" /><stop offset="0.45" stopColor="#8a7a9a" /><stop offset="1" stopColor="#ffdc9a" /></linearGradient></defs><rect x={-300} y={-200} width={1800} height={2400} fill="url(#k7)" />
    <Puffs x={180} y={760} s={1} c="#8a94ac" sh="#5a6484" seed="ba" /><Puffs x={380} y={860} s={0.7} c="#9aa2b8" sh="#6a7494" seed="bb" />
    <Glow id="k7g" x={900} y={960} r={640} c="#fff3c0" o={0.4 + 0.6 * p} />
    <defs><clipPath id="tc"><rect x={-300} y={0} width={700} height={2100} /></clipPath></defs><g clipPath="url(#tc)"><Town y={1250} c="#5a6a8a" lit="#cfd8ea" seed="dn" n={12} h={300} /></g><path d={peaks(1250, 190, "bm", 7)} fill="#8ab0a0" opacity={0.55} transform="translate(560 0)" />
    <path d="M-200,1250 L360,1250 L440,1330 L400,1500 L460,2100 L-200,2100 Z" fill="#46506a" stroke={INK} strokeWidth={7} /><path d="M1300,1250 L740,1250 L670,1330 L700,1500 L640,2100 L1300,2100 Z" fill="#6ab05a" stroke={INK} strokeWidth={7} />
    <path d="M440,2100 L400,1500 L440,1330 L670,1330 L700,1500 L640,2100 Z" fill="#2a2a4a" /><g opacity={0.5}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={550 + 30 * Math.sin(t + i)} cy={1560 + i * 110} rx={104} ry={30} fill="#8a90b8" />)}</g>
    <path d="M350,1262 C460,1180 640,1180 750,1262 L750,1300 C640,1222 460,1222 350,1300 Z" fill="#c99a5a" stroke={INK} strokeWidth={7} />{new Array(9).fill(0).map((_, i) => { const x = 375 + i * 44, y = 1262 - 62 * Math.sin((i + 0.5) / 9 * Math.PI); return <rect key={i} x={x} y={y - 46} width={13} height={60} fill="#a8742e" stroke={INK} strokeWidth={4} />; })}<path d="M350,1216 C460,1134 640,1134 750,1216" stroke="#a8742e" strokeWidth={14} fill="none" />
    <GateR x={900} y={1256} s={0.6} open={p} /><Flowers y={1340} n={1} seed="q" k={0} /><TreeS x={760} y={1268} s={0.5} c="#7ad47a" c2="#46a561" t={t} /><TreeS x={1070} y={1268} s={0.7} c="#7ad47a" c2="#46a561" t={t} seed={2} />
    <g transform="translate(180 1256)"><Bean x={0} y={6} s={0.72} L="day" t={t} seed={1} pose={p > 0.2 ? "point" : "stand"} hat="peci" robe="#2f8f9f" /></g>
    <Balon x={lerp(240, 860, p)} y={lerp(900, 700, p) - 90 * Math.sin(Math.PI * p)} s={0.7} t={t} />
    {p > 0.05 && p < 0.98 && new Array(10).fill(0).map((_, i) => { const q = Math.max(0, p - i * 0.035); return <circle key={i} cx={lerp(240, 860, q)} cy={lerp(1000, 800, q) - 90 * Math.sin(Math.PI * q)} r={11 - i} fill="#fff3b0" opacity={0.8 - i * 0.07} />; })}
  </World>);

// ========== 8–10. kebun hidup baik ==========
export const BigTree: React.FC<{ x: number; y: number; g: number; t: number; fruit: [number, string][]; wind?: number }> = ({ x, y, g, t, fruit, wind = 0 }) => { const sw = Math.sin(t * (1.4 + 4 * wind)) * (1 + 3 * wind), C = [[-220, -430, 150], [220, -440, 150], [-120, -570, 160], [130, -580, 165], [0, -660, 150], [0, -440, 180]], spots = [[-215, -440], [0, -610], [215, -450]]; return <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><ellipse cx={0} cy={10} rx={300 * g} ry={34 * g} fill="rgba(10,40,30,.35)" /><g transform={`rotate(${sw}) scale(${0.1 + 0.9 * g})`}><path d="M-60,10 C-34,-90 -44,-190 -34,-330 L-120,-420 L-96,-440 L-10,-360 L0,-480 L20,-480 L22,-360 L104,-440 L126,-420 L40,-330 C46,-190 38,-90 64,10 C30,-6 -30,-6 -60,10 Z" fill="#8a5a34" stroke={INK} strokeWidth={9} /><path d="M-10,-30 q-10,-100 0,-210 M18,-60 q8,-80 -2,-160" stroke="#5a3820" strokeWidth={7} fill="none" strokeLinecap="round" />{C.map((k, i) => <circle key={"o" + i} cx={k[0]} cy={k[1]} r={k[2] + 8} fill={INK} />)}{C.map((k, i) => <circle key={i} cx={k[0]} cy={k[1]} r={k[2]} fill="#2f8a4a" />)}{C.map((k, i) => <circle key={"h" + i} cx={k[0] - 16} cy={k[1] - 24} r={k[2] * 0.76} fill="#4fb864" />)}{new Array(22).fill(0).map((_, i) => <path key={i} d={`M${-320 + R("lf" + i) * 640},${-700 + R("ly" + i) * 340} q12,-16 28,-6`} stroke="#86dc8a" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />)}{fruit.map(([k, l], i) => k > 0.01 && <g key={i} transform={`translate(${spots[i][0]} ${spots[i][1]}) scale(${k})`}><Glow id={"fg" + i} x={0} y={0} r={170} c="#ffe08a" /><path d="M0,-92 C70,-108 110,-50 102,10 C96,70 44,104 0,92 C-44,104 -96,70 -102,10 C-110,-50 -70,-108 0,-92 Z" fill="#ffb02e" stroke={INK} strokeWidth={8} /><path d="M0,-92 q4,-26 26,-36" stroke="#5a3820" strokeWidth={10} fill="none" /><path d="M14,-108 q44,-26 72,4 q-40,22 -72,-4" fill="#6ad06a" stroke={INK} strokeWidth={5} />{l.split("|").map((w, j) => <T key={j} x={0} y={2 + j * 44} s={42}>{w}</T>)}</g>)}</g></g>; };
export const WOrchard: React.FC<{ t: number; o: number; g: number; seedP: number; waterP: number; storm: number; sunny: number; fruit: [number, string][]; sit: number; signs: [number, number, number]; z: number; fy: number }> = ({ t, o, g, seedP, waterP, storm, sunny, fruit, sit, signs, z, fy }) => (
  <World o={o} z={z} fy={fy} dy={-120}>
    <Sky id="k8" c={[mixH("#2a78b8", "#2a3550", storm), mixH("#6ab4d8", "#4a5a74", storm), mixH("#c8e8d0", "#7a8a94", storm), mixH("#fff0c0", "#8a949a", storm)]} />
    <g opacity={1 - storm}><Glow id="k8s" x={910} y={470} r={360} c="#fff3b0" /><circle cx={930} cy={470} r={78} fill="#fff0a8" stroke="#ffc84a" strokeWidth={8} /></g>
    <Puffs x={170 + t * 4 % 200} y={560} s={0.75} c={mixH("#ffffff", "#6a7488", storm)} sh={mixH("#cfe4f0", "#3f4860", storm)} seed="oa" /><Puffs x={780} y={660} s={0.6} c={mixH("#ffffff", "#6a7488", storm)} sh={mixH("#cfe4f0", "#3f4860", storm)} seed="ob" />
    <path d={peaks(1060, 210, "mo", 6)} fill={mixH("#6aa0b0", "#3f5464", storm)} stroke={INK} strokeWidth={4} /><Ridge id="k8a" y={1080} a={40} s={1} c={mixH("#7ac48a", "#45665a", storm)} c2="#3a7a5a" /><Ridge id="k8b" y={1150} a={24} s={5} c={mixH("#8ad07a", "#4a6e54", storm)} c2="#2f7a4a" />
    {/* rumah kecil */}
    <g transform="translate(860 1170)" strokeLinejoin="round"><rect x={-110} y={-120} width={230} height={130} fill="#f6e0b8" stroke={INK} strokeWidth={6} /><path d="M-136,-114 L-60,-200 L80,-200 L146,-114 Z" fill="#c0583a" stroke={INK} strokeWidth={6} /><rect x={-30} y={-84} width={54} height={94} fill="#8a5428" stroke={INK} strokeWidth={5} /><rect x={50} y={-84} width={46} height={42} fill="#ffd98a" stroke={INK} strokeWidth={5} /><path d={`M70,-200 q${10 * Math.sin(t)},-40 -10,-70 q-10,-30 14,-56`} stroke="#ffffff" strokeWidth={14} fill="none" opacity={0.5} strokeLinecap="round" /></g>
    <TreeS x={90} y={1180} s={0.62} c="#8ad88a" c2="#4aa864" t={t} /><TreeS x={210} y={1170} s={0.5} c="#8ad88a" c2="#4aa864" t={t} seed={3} /><TreeS x={1030} y={1190} s={0.6} c="#8ad88a" c2="#4aa864" t={t} seed={5} />
    {new Array(17).fill(0).map((_, i) => <g key={i}><rect x={-20 + i * 70} y={1200} width={14} height={62} fill="#d8a868" stroke={INK} strokeWidth={4} /></g>)}<rect x={-60} y={1216} width={1240} height={12} fill="#d8a868" stroke={INK} strokeWidth={4} />
    <Ridge id="k8c" y={1290} a={18} s={3} c={mixH("#78c85f", "#4a7050", storm)} c2="#1f6a3a" />
    <path d="M700,1300 C800,1400 640,1500 760,1640 C840,1760 700,1900 740,2100 L1100,2100 C1040,1880 1080,1740 1000,1620 C920,1500 980,1400 830,1300 Z" fill="#5ac0e0" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => { const q = (t * 0.3 + i / 5) % 1; return <path key={i} d={`M${770 + 90 * q},${1330 + q * 560} q24,-12 48,0 t48,0`} stroke="#dff6ff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />; })}
    <path d="M300,1392 Q440,1340 580,1392 Q440,1420 300,1392 Z" fill="#6a4228" stroke={INK} strokeWidth={6} />
    <BigTree x={440} y={1390} g={g * 0.86} t={t} fruit={fruit} wind={storm} />
    {/* petani: menanam & menyiram, lalu duduk teduh */}
    {sit < 0.5 ? <g><Bean x={170} y={1440} s={0.82} L="day" t={t} seed={1} pose={waterP > 0.02 || seedP > 0.02 ? "point" : "stand"} hat="peci" robe="#2f8f9f" lean={6 * waterP} />{waterP > 0.02 && waterP < 1 && <g transform={`translate(290 ${1240}) rotate(${24 * waterP})`}><path d="M-46,-30 L46,-30 L38,50 L-38,50 Z" fill="#4a8ad0" stroke={INK} strokeWidth={6} /><path d="M42,20 L104,-24" stroke={INK} strokeWidth={22} /><path d="M42,20 L104,-24" stroke="#4a8ad0" strokeWidth={12} /></g>}{waterP > 0.1 && waterP < 1 && new Array(9).fill(0).map((_, i) => { const q = (t * 1.8 + i / 9) % 1; return <circle key={i} cx={392 + i * 8 + 20 * q} cy={1262 + q * 110} r={8 - 4 * q} fill="#9fdcff" stroke={INK} strokeWidth={2} opacity={1 - q} />; })}{seedP > 0.02 && seedP < 1 && <ellipse cx={lerp(250, 440, seedP)} cy={lerp(1270, 1380, seedP) - 130 * Math.sin(Math.PI * seedP)} rx={16} ry={22} fill={GOLD} stroke={INK} strokeWidth={5} />}</g>
      : <Bean x={640} y={1470} s={0.9} L="day" t={t} seed={1} pose="chest" hat="peci" robe="#2f8f9f" />}
    {/* papan kata */}
    {([[270, 1, "طَيِّبَةً", "thayyibah", "= baik", "#b8f0b0"], [810, 0, "حَيَاةً", "hayah", "= hidup", "#b0e8f0"]] as [number, number, string, string, string, string][]).map(([x, k, ar, la, id, c]) => signs[k] > 0.01 && <g key={la} transform={`translate(${x} 480) rotate(${3 * Math.sin(t * 2 + x)}) translate(0 ${-500 * (1 - signs[k])})`}><path d="M-120,-700 V0 M120,-700 V0" stroke="#7a5230" strokeWidth={12} /><rect x={-206} y={0} width={412} height={430} rx={30} fill="#a8703a" stroke={INK} strokeWidth={9} /><rect x={-178} y={28} width={356} height={374} rx={18} fill={c} stroke={INK} strokeWidth={5} /><text x={0} y={180} textAnchor="middle" fontFamily={AMIRI} fontWeight={700} fontSize={136} fill="#3a2010" direction="rtl">{ar}</text><text x={0} y={285} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={62} fill="#3a2010">{la}</text><text x={0} y={368} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={66} fill="#0f6a3a" opacity={signs[2] > k ? 1 : 0}>{id}</text></g>)}
    {storm > 0.02 && <g opacity={storm}><Puffs x={330} y={520} s={1.4} c="#5a6480" sh="#2c344c" seed="sa" /><Puffs x={800} y={480} s={1.3} c="#525c78" sh="#283048" seed="sb" />{new Array(70).fill(0).map((_, i) => { const q = (t * 1.7 + R("rn" + i)) % 1, x = R("rx" + i) * 1240 - 60; return <line key={i} x1={x - q * 90} x2={x - 22 - q * 90} y1={520 + q * 1100} y2={590 + q * 1100} stroke="#cfe6ff" strokeWidth={5} strokeLinecap="round" opacity={0.65} />; })}</g>}
    <g opacity={sunny}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M930,470 L${160 + i * 190},1900 L${250 + i * 190},1900 Z`} fill="#fff6c0" opacity={0.13} />)}</g>
    <Flowers y={1480} n={8} seed="of" k={0.4 + 0.6 * g} h={64} /><Grass y={1960} c="#1f5a34" seed="og" t={t} n={34} h={240} />
  </World>);

// ========== 11. hidup habis mengejar: siang-malam berputar, jam pasir ==========
export const WTime: React.FC<{ t: number; o: number; a: number; chase: number; used: number }> = ({ t, o, a, chase, used }) => { const u = Math.max(0, t - a), cyc = chase * u * 0.95, n = 0.5 - 0.5 * Math.cos(cyc * 6.283), sc = u * 430 * chase, ang = cyc * 6.283; return (
  <World o={o} dy={-100}>
    <Sky id="k11" c={[mixH("#3a78c0", "#080c2c", n), mixH("#8ac0e0", "#1c2258", n), mixH("#ffe0a8", "#3c3470", n), mixH("#ffd08a", "#4a3a6a", n)]} />
    <Stars t={t} o={n} n={80} y1={900} />
    {[0, Math.PI].map((ph, i) => { const x = 540 + 480 * Math.sin(ang + ph), y = 1080 - 440 * Math.cos(ang + ph); return <g key={i}><Glow id={"sn" + i} x={x} y={y} r={200} c={i ? "#dfe6ff" : "#fff0a8"} /><circle cx={x} cy={y} r={64} fill={i ? "#eef0ff" : "#ffe27a"} stroke={INK} strokeWidth={5} /></g>; })}
    <path d={peaks(1110, 230, "mt", 6)} fill={mixH("#7a8ab0", "#22244e", n)} stroke={INK} strokeWidth={5} /><Town y={1190} c={mixH("#b88a7a", "#2c2450", n)} lit={n > 0.4 ? "#ffd27a" : "#5a6a8a"} seed="tt" n={11} h={150} />
    <Ridge id="k11a" y={1210} a={24} s={2} c={mixH("#8ab06a", "#2c3a4a", n)} c2="#2a4a3a" sc={sc * 0.4} />
    {[0, 1, 2, 3].map((i) => { const x = ((i * 380 - sc * 0.7) % 1520 + 1520) % 1520 - 220, f = (cyc * 0.5 + i * 0.25) % 1; return <TreeS key={i} x={x} y={1290} s={0.8} c={f < 0.35 ? "#8ad06a" : f < 0.7 ? "#f0a040" : "#c86a3a"} c2={f < 0.35 ? "#4aa05a" : f < 0.7 ? "#c8702a" : "#8a4428"} t={t} seed={i} />; })}
    <path d="M-200,1370 C300,1340 800,1340 1280,1370 L1280,2100 L-200,2100 Z" fill={mixH("#c89a6a", "#3c3048", n)} stroke={INK} strokeWidth={7} />{new Array(9).fill(0).map((_, i) => <rect key={i} x={((i * 200 - sc) % 1800 + 1800) % 1800 - 300} y={1440} width={100} height={16} rx={8} fill="rgba(60,30,20,.3)" />)}
    <Bean x={lerp(420, 300, chase)} y={1392} s={1.22} L={n > 0.5 ? "night" : "golden"} t={t * (chase > 0.3 ? 1.9 : 1)} seed={1} pose={chase > 0.3 ? "walk" : "stand"} lean={13 * chase} hat="peci" robe="#2f8f9f" />
    <Balon x={lerp(640, 800, chase) + 14 * Math.sin(t * 2)} y={lerp(960, 900, chase)} s={0.9} t={t} {...(chase < 0.1 ? { tx: 442, ty: 1250 } : {})} />
    {/* jam pasir umur */}
    <g transform={`translate(150 1010) scale(${0.72 * ramp(used, 0, 0.15, BACK)})`} strokeLinejoin="round"><rect x={-120} y={-236} width={240} height={34} rx={12} fill="#a8703a" stroke={INK} strokeWidth={7} /><rect x={-120} y={202} width={240} height={34} rx={12} fill="#a8703a" stroke={INK} strokeWidth={7} /><path d="M-92,-202 L92,-202 C92,-90 20,-40 14,0 C20,40 92,90 92,202 L-92,202 C-92,90 -20,40 -14,0 C-20,-40 -92,-90 -92,-202 Z" fill="rgba(230,244,255,.85)" stroke={INK} strokeWidth={7} /><path d={`M${-78 + 60 * used},${-170 + 130 * used} L${78 - 60 * used},${-170 + 130 * used} C60,-60 14,-36 8,-4 L-8,-4 C-14,-36 -60,-60 ${-78 + 60 * used},${-170 + 130 * used} Z`} fill={GOLD} stroke="#b8822a" strokeWidth={4} /><path d={`M-84,196 L84,196 Q${40 * used},${196 - 190 * used} 0,${196 - 170 * used} Q${-40 * used},${196 - 190 * used} -84,196 Z`} fill={GOLD} stroke="#b8822a" strokeWidth={4} /><line x1={0} x2={0} y1={-6} y2={190} stroke={GOLD} strokeWidth={7} strokeDasharray="12 9" strokeDashoffset={-t * 90} /></g>
  </World>); };

// ========== 12. malam sunyi, satu kata turun ==========
export const WNight: React.FC<{ t: number; o: number; light: number }> = ({ t, o, light }) => (
  <World o={o} z={1 + 0.05 * light} fy={1200}>
    <Sky id="k12" c={["#03041a", "#0b1040", mixH("#1c1c5a", "#3a2f6a", light), mixH("#2c2458", "#8a5a5a", light)]} />
    <Stars t={t} o={0.9} n={170} y1={1250} seed="nt" />
    <Glow id="k12g" x={540} y={620} r={720} ry={420} c="#ffd98a" o={0.55 * light} />
    <path d="M380,640 L700,640 L820,1500 L60,1500 Z" fill="#ffe9a8" opacity={0.16 * light} />
    <path d={peaks(1140, 230, "mn", 5)} fill="#1a1844" stroke={INK} strokeWidth={5} /><Ridge id="k12a" y={1210} a={40} s={3} c="#2c2858" c2="#100e28" /><Ridge id="k12b" y={1300} a={26} s={7} c={mixH("#3a3060", "#6a4a5a", light)} c2="#120e24" />
    <Palm x={930} y={1310} s={1.1} L="night" t={t} seed={2} lean={0} /><g transform="translate(760 1330)"><path d="M-110,0 Q-90,-110 10,-120 Q110,-104 120,0 Z" fill="#2c2748" stroke={INK} strokeWidth={6} /></g>
    <Bean x={180} y={1350} s={0.7} L={light > 0.5 ? "golden" : "night"} t={t} seed={1} pose={light > 0.5 ? "up" : "chest"} hat="peci" robe="#2f8f9f" lean={light > 0.5 ? 0 : 5} />
    <Ridge id="k12c" y={1480} a={34} s={10} c="#1c1634" c2="#080612" />
  </World>);

// ========== 13. fajar: balon dihadiahkan ==========
export const WDawn: React.FC<{ t: number; o: number; give: number; open: number; burst: number }> = ({ t, o, give, open, burst }) => (
  <World o={o} z={1 + 0.05 * give} fy={1150} dy={-150}>
    <Sky id="k13" c={[mixH("#2a2a6a", "#5a8ac8", give), mixH("#8a4a8a", "#a8c8e0", give), mixH("#f08a6a", "#ffe0b0", give), "#ffe6a8"]} />
    <Glow id="k13g" x={790} y={1000} r={760} c="#fff3c0" o={0.4 + 0.6 * open} />
    <Puffs x={170} y={800} s={0.8} c={mixH("#f0a090", "#ffffff", give)} sh={mixH("#a85a7a", "#e0d0d8", give)} seed="da" /><Puffs x={520} y={720} s={0.55} c={mixH("#f0a090", "#ffffff", give)} sh={mixH("#a85a7a", "#e0d0d8", give)} seed="db" />
    <path d={peaks(1130, 190, "md", 6)} fill={mixH("#6a4a8a", "#8ab0c0", give)} stroke={INK} strokeWidth={4} /><Ridge id="k13a" y={1170} a={34} s={2} c={mixH("#7a5a7a", "#7ac48a", give)} c2="#3a6a4a" />
    <GateR x={790} y={1250} s={0.7} open={open} /><TreeS x={600} y={1262} s={0.5} c="#7ad47a" c2="#46a561" t={t} /><TreeS x={1010} y={1270} s={0.75} c="#7ad47a" c2="#46a561" t={t} seed={3} />
    <Ridge id="k13b" y={1290} a={16} s={6} c={mixH("#8a6a6a", "#78c85f", give)} c2="#1f6a3a" />
    <path d="M750,1270 C700,1400 560,1500 480,1560 C360,1660 300,1800 260,2100 L760,2100 C760,1800 800,1600 820,1480 C840,1400 840,1330 830,1270 Z" fill={mixH("#c8986a", "#f6dca0", give)} stroke={INK} strokeWidth={6} />
    <Flowers y={1380} n={12} seed="df" k={give} h={60} />
    <Bean x={360} y={1500} s={1.3} L="golden" t={t} seed={1} pose={give > 0.05 ? "up" : "stand"} hat="peci" robe="#2f8f9f" />
    <Balon x={lerp(830, 640, give)} y={lerp(820, 930, give) - 110 * Math.sin(Math.PI * give)} s={0.9} t={t} {...(give > 0.95 ? { tx: 472, ty: 1074 } : {})} />
    {burst > 0 && burst < 1 && new Array(24).fill(0).map((_, i) => { const a = (i / 24) * 6.283; return <circle key={i} cx={640 + Math.cos(a) * (150 + 260 * burst)} cy={930 + Math.sin(a) * (150 + 260 * burst)} r={13 * (1 - burst)} fill={i % 2 ? GOLD : "#fff"} stroke={INK} strokeWidth={2} />; })}
    <Flowers y={1640} n={7} seed="dg" k={give} h={110} /><Grass y={1960} c="#1f5a34" seed="dh" t={t} n={32} h={220} />
  </World>);
export const Vignette: React.FC = () => <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 52%, rgba(6,2,20,.22) 100%)" }} />;
export const _w = [pulse];
