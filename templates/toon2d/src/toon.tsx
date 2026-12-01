// kit "dunia toon 2D" (dari #52 perahu-tanpa-tukang) yang meniru bahasa visual repo claude-animated-shorts (cartoon-3d-short),
// tapi digambar 2D (SVG/React) karena VPS tanpa GPU (lihat Video.tsx). Bahasa visual yang dipertahankan:
// - tinta dunia hampir hitam #0b0a0c, tebal di depan (~5 px) dan tipis di jauh (~2-3 px); tinta karakter plum #241726;
// - warna jenuh datar + bayangan dua nada: sisi terang hangat, sisi bayang biru-violet (tak pernah cokelat kusam);
// - cahaya per beat: siang (day), keemasan (golden), malam biru (night), Maghrib (maghrib);
// - lapisan jauh diburamkan (lens blur palsu) + kabut warna cakrawala.
// Karakter: kepala "bean" TANPA WAJAH (tanpa mata/mulut), sorban & jubah, tangan titik tinta. Emosi = pose + kartu efek.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { FREDOKA } from "./ill";

export const W = 1080, H = 1920;
export const INK = "#0b0a0c";
export const CINK = "#241726";

// =================== warna ===================
const hx = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const toHex = (a: number[]) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const mixH = (a: string, b: string, p: number) => { const x = hx(a), y = hx(b); return toHex(x.map((v, i) => v + (y[i] - v) * p)); };
export const dark = (a: string, k: number) => toHex(hx(a).map((v) => v * k));

export type Light = "day" | "golden" | "night" | "maghrib";
/** warna sisi terang di bawah cahaya L */
export const lit = (c: string, L: Light) =>
  L === "day" ? c : L === "golden" ? mixH(dark(c, 0.97), "#ffb36b", 0.26) : L === "night" ? mixH(dark(c, 0.42), "#2e3f80", 0.42) : mixH(dark(c, 0.8), "#ff946a", 0.24);
/** warna sisi bayang: gelap + biru-violet (cool tint HANYA di bayang, seperti lights.ts repo) */
export const shd = (c: string, L: Light) => {
  const s = mixH(dark(c, 0.58), "#46448a", 0.36);
  return L === "day" ? s : L === "golden" ? mixH(s, "#3e3d7c", 0.3) : L === "night" ? mixH(dark(s, 0.55), "#121a46", 0.5) : mixH(dark(s, 0.85), "#3a2c6c", 0.32);
};
export const SKY: Record<Light, { top: string; mid: string; hor: string; haze: string }> = {
  day: { top: "#3e7fd2", mid: "#6fa3e0", hor: "#c4daf0", haze: "#c8dcef" },
  golden: { top: "#6d64a8", mid: "#d48a8a", hor: "#ffcf8a", haze: "#ffd6a0" },
  night: { top: "#060f30", mid: "#122a66", hor: "#2d4486", haze: "#2a3d7a" },
  maghrib: { top: "#272660", mid: "#b45e7c", hor: "#ffa864", haze: "#f4a070" },
};

/** bayangan teks bergaya tinta kartun (garis luar tebal dari 16 arah) */
export const inkText = (w = 5, c = INK) => {
  const out: string[] = [];
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; out.push(`${(Math.cos(a) * w).toFixed(1)}px ${(Math.sin(a) * w).toFixed(1)}px 0 ${c}`); }
  return out.join(", ") + `, 0 ${w + 3}px 0 ${c}`;
};

// =================== langit ===================
export const SkyBG: React.FC<{ L: Light; hor?: number; mixTo?: Light; p?: number }> = ({ L, hor = 1150, mixTo, p = 0 }) => {
  const a = SKY[L], b = mixTo ? SKY[mixTo] : a;
  const c = (k: "top" | "mid" | "hor") => mixH(a[k], b[k], p);
  return <AbsoluteFill style={{ background: `linear-gradient(180deg, ${c("top")} 0px, ${c("mid")} ${hor * 0.55}px, ${c("hor")} ${hor}px, ${c("hor")} ${H}px)` }} />;
};
export const Sun: React.FC<{ x: number; y: number; r: number; L: Light; o?: number }> = ({ x, y, r, L, o = 1 }) => {
  const core = L === "night" ? "#eef2ff" : L === "day" ? "#fff6d8" : "#ffcf9e";
  const halo = L === "night" ? "rgba(190,205,255,0.35)" : L === "day" ? "rgba(255,248,215,0.55)" : "rgba(255,190,120,0.55)";
  return (
    <div style={{ position: "absolute", left: x - r * 4, top: y - r * 4, width: r * 8, height: r * 8, opacity: o,
      background: `radial-gradient(circle, ${core} 0%, ${core} ${100 / 8}%, ${halo} ${100 / 7}%, rgba(255,255,255,0) 50%)` }} />
  );
};
export const Moon: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => (
  <svg width={W} height={H} style={{ position: "absolute", opacity: o }}>
    <defs><radialGradient id="mh"><stop offset="0" stopColor="#dfe6ff" stopOpacity={0.5} /><stop offset="1" stopColor="#dfe6ff" stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r * 3.2} fill="url(#mh)" />
    <path d={`M${x + r * 0.2},${y - r} A${r},${r} 0 1,0 ${x + r * 0.2},${y + r} A${r * 0.78},${r * 0.86} 0 1,1 ${x + r * 0.2},${y - r} Z`} fill="#f4f1dc" stroke={INK} strokeWidth={3} />
  </svg>
);
/** bintang berkelip (deterministik) */
export const StarField: React.FC<{ t: number; o: number; n?: number; y1?: number }> = ({ t, o, n = 120, y1 = 1150 }) => o <= 0 ? null : (
  <svg width={W} height={H} style={{ position: "absolute", opacity: o }}>
    {new Array(n).fill(0).map((_, i) => {
      const x = random(`px${i}`) * W, y = 120 + random(`py${i}`) * (y1 - 120), r = 1 + random(`pr${i}`) ** 3 * 3;
      const tw = 0.5 + 0.5 * Math.sin(t * (1.2 + random(`pt${i}`) * 3) + i);
      return r > 2.6
        ? <path key={i} d={`M${x},${y - r * 2.2} L${x + r * 0.5},${y - r * 0.5} L${x + r * 2.2},${y} L${x + r * 0.5},${y + r * 0.5} L${x},${y + r * 2.2} L${x - r * 0.5},${y + r * 0.5} L${x - r * 2.2},${y} L${x - r * 0.5},${y - r * 0.5} Z`} fill="#fff6dc" opacity={tw} />
        : <circle key={i} cx={x} cy={y} r={r} fill={i % 6 ? "#fff6e0" : "#c4d8ff"} opacity={tw} />;
    })}
  </svg>
);

/** gumpalan berlapis dengan garis tinta gabungan (trik: lingkaran tinta lebih besar dulu, lalu isi) */
type Blob = [number, number, number];
const BlobUnion: React.FC<{ blobs: Blob[]; fill: string; shade?: string; ink?: number; inkC?: string; hiOff?: number }> = ({ blobs, fill, shade, ink = 4, inkC = INK, hiOff = 0.22 }) => (
  <g>
    {ink > 0 && blobs.map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + ink} fill={inkC} />)}
    {blobs.map(([x, y, r], i) => <circle key={`s${i}`} cx={x} cy={y} r={r} fill={shade ?? fill} />)}
    {shade && blobs.map(([x, y, r], i) => <circle key={`f${i}`} cx={x - r * hiOff} cy={y - r * hiOff} r={r * 0.78} fill={fill} />)}
  </g>
);
export const Cloud: React.FC<{ x: number; y: number; s: number; L: Light; seed: string }> = ({ x, y, s, L, seed }) => {
  const n = 5 + Math.floor(random(seed) * 3);
  const blobs: Blob[] = new Array(n).fill(0).map((_, i) => {
    const u = i / (n - 1) - 0.5;
    return [u * 260, -Math.cos(u * Math.PI) * 50 - random(`${seed}y${i}`) * 30, 55 + Math.cos(u * Math.PI) * 35 + random(`${seed}r${i}`) * 18];
  });
  const base = L === "night" ? "#5a6aa8" : L === "golden" ? "#ffe0c0" : L === "maghrib" ? "#f3b8a0" : "#ffffff";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <BlobUnion blobs={blobs} fill={base} shade={L === "day" ? "#cfd8f0" : mixH(base, "#6a5a9a", 0.4)} ink={3} />
    </g>
  );
};
export const Clouds: React.FC<{ t: number; L: Light; y?: number; o?: number; speed?: number; seed?: string }> = ({ t, L, y = 380, o = 1, speed = 6, seed = "c" }) => (
  <svg width={W} height={H} style={{ position: "absolute", opacity: o }}>
    {[0, 1, 2].map((i) => {
      const x = ((random(`${seed}x${i}`) * 1500 + t * speed * (0.6 + i * 0.25)) % 1600) - 260;
      return <Cloud key={i} x={x} y={y + i * 140 + random(`${seed}yy${i}`) * 60} s={0.55 + random(`${seed}s${i}`) * 0.45} L={L} seed={`${seed}${i}`} />;
    })}
  </svg>
);

// =================== bangunan ===================
/** rumah bata lumpur: muka depan terang, sisi kanan bayang, atap datar + tembok pembatas, jendela lengkung */
export const House: React.FC<{ x: number; y: number; w: number; h: number; L: Light; wall?: string; ink?: number; win?: number; door?: boolean; side?: number; lamp?: number }> = ({
  x, y, w, h, L, wall = "#d9a56e", ink = 4.5, win = 2, door = true, side = 0.28, lamp = 0,
}) => {
  const sd = w * side, up = sd * 0.42;
  const front = lit(wall, L), sideC = shd(wall, L), top = mixH(lit(wall, L), "#ffffff", L === "night" ? 0.04 : 0.18);
  const hole = L === "night" ? "#0d1230" : "#2a1f3a";
  const glowC = "#ffc46a";
  const winY = y - h * 0.62;
  return (
    <g strokeLinejoin="round">
      <path d={`M${x + w},${y} L${x + w + sd},${y - up} L${x + w + sd},${y - h - up} L${x + w},${y - h} Z`} fill={sideC} stroke={INK} strokeWidth={ink} />
      <path d={`M${x},${y - h} L${x + sd},${y - h - up} L${x + w + sd},${y - h - up} L${x + w},${y - h} Z`} fill={top} stroke={INK} strokeWidth={ink} />
      <rect x={x} y={y - h} width={w} height={h} fill={front} stroke={INK} strokeWidth={ink} />
      {/* tembok pembatas atap */}
      <rect x={x - 4} y={y - h - 14} width={w + 8} height={16} fill={mixH(front, "#ffffff", 0.08)} stroke={INK} strokeWidth={ink * 0.8} />
      {/* garis bata samar */}
      {[0.3, 0.55, 0.8].map((k, i) => <line key={i} x1={x + 8} x2={x + w - 8} y1={y - h * k} y2={y - h * k} stroke={dark(front, 0.82)} strokeWidth={2} />)}
      {new Array(win).fill(0).map((_, i) => {
        const wx = x + (w / (win + 1)) * (i + 1) - 13;
        return <path key={i} d={`M${wx},${winY + 30} L${wx},${winY + 8} A13,13 0 0,1 ${wx + 26},${winY + 8} L${wx + 26},${winY + 30} Z`} fill={lamp > 0 ? mixH(hole, glowC, lamp) : hole} stroke={INK} strokeWidth={ink * 0.7} />;
      })}
      {door && <path d={`M${x + w * 0.38},${y} L${x + w * 0.38},${y - h * 0.36} A${w * 0.12},${w * 0.12} 0 0,1 ${x + w * 0.62},${y - h * 0.36} L${x + w * 0.62},${y} Z`}
        fill={lit("#6a4430", L)} stroke={INK} strokeWidth={ink * 0.8} />}
    </g>
  );
};
export const Dome: React.FC<{ x: number; y: number; r: number; L: Light; color?: string; ink?: number }> = ({ x, y, r, L, color = "#4f9a7a", ink = 4 }) => (
  <g strokeLinejoin="round">
    <rect x={x - r * 0.95} y={y - r * 0.5} width={r * 1.9} height={r * 0.5} fill={lit("#d9a56e", L)} stroke={INK} strokeWidth={ink} />
    <path d={`M${x - r},${y - r * 0.5} C${x - r},${y - r * 1.55} ${x + r},${y - r * 1.55} ${x + r},${y - r * 0.5} Z`} fill={shd(color, L)} stroke={INK} strokeWidth={ink} />
    <path d={`M${x - r * 0.92},${y - r * 0.52} C${x - r * 0.9},${y - r * 1.38} ${x + r * 0.25},${y - r * 1.5} ${x + r * 0.35},${y - r * 0.52} Z`} fill={lit(color, L)} />
    <line x1={x} y1={y - r * 1.27} x2={x} y2={y - r * 1.6} stroke={INK} strokeWidth={ink} />
    <circle cx={x} cy={y - r * 1.62} r={r * 0.08} fill={lit("#e9c46a", L)} stroke={INK} strokeWidth={ink * 0.6} />
  </g>
);

// =================== tumbuhan ===================
export const Palm: React.FC<{ x: number; y: number; s: number; L: Light; t: number; seed?: number; lean?: number; ink?: number }> = ({ x, y, s, L, t, seed = 1, lean = 0, ink = 4.5 }) => {
  const sway = Math.sin(t * 1.3 + seed) * 3;
  const hgt = 520, topX = lean * 120;
  const trunk = lit("#8d5c3a", L), trunkS = shd("#8d5c3a", L), leaf = lit("#4f9c3c", L), leafS = shd("#4f9c3c", L);
  const fr = [-160, -125, -90, -55, -20, 15, 50, 85, 120, 160];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-20,0 C-14,-200 ${topX - 18},-380 ${topX - 9},-${hgt} L${topX + 9},-${hgt} C${topX + 14},-380 14,-200 20,0 Z`} fill={trunk} stroke={INK} strokeWidth={ink / s} />
      <path d={`M6,0 C8,-200 ${topX + 4},-380 ${topX + 4},-${hgt} L${topX + 9},-${hgt} C${topX + 14},-380 14,-200 20,0 Z`} fill={trunkS} />
      {new Array(11).fill(0).map((_, i) => { const k = i / 11; const cx = topX * k ** 1.6; return <path key={i} d={`M${cx - 18 + 6 * k},${-hgt * k - 10} Q${cx},${-hgt * k - 2} ${cx + 18 - 6 * k},${-hgt * k - 10}`} stroke={INK} strokeWidth={2.4 / s} fill="none" />; })}
      <g transform={`translate(${topX} ${-hgt}) rotate(${sway})`}>
        {fr.map((a, i) => {
          const len = 230 + ((i * 37) % 60), droop = Math.abs(a) > 100 ? 90 : 40;
          const r = (a * Math.PI) / 180, ex = Math.sin(r) * len, ey = -Math.cos(r) * len * 0.55 + droop;
          const mx = ex * 0.5, my = ey * 0.5 - 70;
          return (
            <g key={i}>
              <path d={`M0,0 Q${mx - 26},${my - 26} ${ex},${ey} Q${mx + 26},${my + 30} 0,0 Z`} fill={i % 2 ? leaf : leafS} stroke={INK} strokeWidth={ink / s} />
              <path d={`M0,0 Q${mx},${my} ${ex},${ey}`} stroke={dark(leafS, 0.7)} strokeWidth={2.5 / s} fill="none" />
            </g>
          );
        })}
        <circle cx={0} cy={6} r={20} fill={lit("#9a5a2a", L)} stroke={INK} strokeWidth={ink / s} />
      </g>
    </g>
  );
};
/** pohon berdaun lebar (poplar/willow tepi Tigris); rot = derajat tumbang terhadap pangkal */
export const Tree: React.FC<{ x: number; y: number; s: number; L: Light; rot?: number; t?: number; ink?: number }> = ({ x, y, s, L, rot = 0, t = 0, ink = 5 }) => {
  const sway = rot === 0 ? Math.sin(t * 1.1) * 1.2 : 0;
  const blobs: Blob[] = [[0, -470, 120], [-110, -400, 95], [110, -405, 100], [-60, -560, 95], [70, -555, 90], [0, -340, 90], [-150, -500, 70], [150, -500, 72]];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + sway}) scale(${s})`} strokeLinejoin="round">
      <path d="M-34,0 C-28,-120 -26,-220 -18,-330 L18,-330 C24,-220 30,-120 34,0 Z" fill={lit("#7a5034", L)} stroke={INK} strokeWidth={ink / s} />
      <path d="M8,0 C12,-120 12,-220 10,-330 L18,-330 C24,-220 30,-120 34,0 Z" fill={shd("#7a5034", L)} />
      <path d="M-14,-250 L-70,-330 M10,-280 L60,-350" stroke={INK} strokeWidth={ink * 1.6 / s} strokeLinecap="round" />
      <path d="M-14,-250 L-70,-330 M10,-280 L60,-350" stroke={lit("#7a5034", L)} strokeWidth={ink * 0.7 / s} strokeLinecap="round" />
      <BlobUnion blobs={blobs} fill={lit("#5fa844", L)} shade={shd("#5fa844", L)} ink={ink / s} />
    </g>
  );
};

// =================== air & tanah ===================
export const River: React.FC<{ y0: number; y1: number; L: Light; t: number; flow?: number }> = ({ y0, y1, L, t, flow = 1 }) => {
  const deep = L === "day" ? "#2f7fbf" : L === "golden" ? "#b97a62" : L === "night" ? "#0f2252" : "#7a4a78";
  const far = L === "day" ? "#86c4ea" : L === "golden" ? "#ffc58a" : L === "night" ? "#2c4686" : "#f0a070";
  const glint = L === "night" ? "#9fb6ff" : "#fff4dc";
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <defs><linearGradient id={`rv${y0}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={far} /><stop offset="1" stopColor={deep} /></linearGradient></defs>
      <rect x={0} y={y0} width={W} height={y1 - y0} fill={`url(#rv${y0})`} />
      {new Array(26).fill(0).map((_, i) => {
        const k = random(`rk${i}`), yy = y0 + 8 + k * k * (y1 - y0 - 16);
        const len = 30 + k * 120, x = ((random(`rx${i}`) * 1300 + t * flow * (20 + k * 40)) % 1300) - 110;
        return <line key={i} x1={x} x2={x + len} y1={yy} y2={yy} stroke={glint} strokeWidth={2 + k * 4} strokeLinecap="round" opacity={0.35 + 0.35 * Math.sin(t * 2 + i)} />;
      })}
    </svg>
  );
};
/** tepi pasir dengan garis tinta di kontur atas */
export const Bank: React.FC<{ y: number; L: Light; amp?: number; color?: string; seed?: string; ink?: number; y2?: number }> = ({ y, L, amp = 26, color = "#e3bd82", seed = "b", ink = 5, y2 = H }) => {
  const pts: string[] = [];
  for (let x = -40; x <= W + 40; x += 60) pts.push(`${x},${(y + Math.sin(x / 160 + random(seed) * 6) * amp + random(`${seed}${x}`) * amp * 0.5).toFixed(1)}`);
  const d = `M${pts[0]} L${pts.join(" L")} L${W + 40},${y2} L-40,${y2} Z`;
  return (
    <svg width={W} height={H} style={{ position: "absolute" }}>
      <path d={d} fill={lit(color, L)} stroke={INK} strokeWidth={ink} strokeLinejoin="round" />
      {new Array(40).fill(0).map((_, i) => <ellipse key={i} cx={random(`${seed}dx${i}`) * W} cy={y + 50 + random(`${seed}dy${i}`) * (y2 - y - 60)} rx={8 + random(`${seed}dr${i}`) * 16} ry={3 + random(`${seed}dq${i}`) * 4} fill={shd(color, L)} opacity={0.45} />)}
    </svg>
  );
};

// =================== perahu ===================
export const WOOD = "#c98a42";
/** perahu kayu tampak samping, bangku kosong di tengah. x,y = tengah garis air */
export const Boat: React.FC<{ x: number; y: number; s: number; L: Light; rot?: number; o?: number; seatGlow?: number }> = ({ x, y, s, L, rot = 0, o = 1, seatGlow = 0 }) => {
  const w = lit(WOOD, L), ws = shd(WOOD, L), seam = "#1a120c";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {/* bangku kosong (tempat duduk sang imam) */}
      <rect x={-46} y={-96} width={92} height={18} rx={4} fill={mixH(w, "#ffe7a3", seatGlow * 0.5)} stroke={INK} strokeWidth={4.5} />
      <rect x={-36} y={-80} width={10} height={34} fill={ws} stroke={INK} strokeWidth={3.5} />
      <rect x={26} y={-80} width={10} height={34} fill={ws} stroke={INK} strokeWidth={3.5} />
      <path d="M-235,-70 Q-200,40 0,48 Q200,40 235,-70 Q120,-44 0,-42 Q-120,-44 -235,-70 Z" fill={w} stroke={INK} strokeWidth={5.5} />
      <path d="M-200,-8 Q0,30 200,-8 Q190,30 0,48 Q-190,30 -200,-8 Z" fill={ws} />
      {[-30, 0].map((k, i) => <path key={i} d={`M${-222 + i * 14},${-50 + i * 26} Q0,${-8 + k * -0.2 + i * 34} ${222 - i * 14},${-50 + i * 26}`} stroke={seam} strokeWidth={3} fill="none" />)}
      {[-150, -75, 0, 75, 150].map((nx, i) => <circle key={i} cx={nx} cy={-40 + Math.abs(nx) * 0.05} r={3.4} fill={L === "night" ? "#9aa4c4" : "#d8d8dc"} stroke={INK} strokeWidth={1.6} />)}
      <path d="M-235,-70 Q-120,-44 0,-42 Q120,-44 235,-70" stroke={mixH(w, "#ffffff", 0.3)} strokeWidth={4} fill="none" />
    </g>
  );
};

// =================== karakter "bean" tanpa wajah ===================
export type Pose = "stand" | "fan" | "laugh" | "point" | "freeze" | "cross" | "walk" | "listen" | "chest" | "up" | "phone" | "qiyam";
const SKINS = ["#e6b98f", "#c98c5e", "#a86c45", "#d8a27a"];
const ROBES = ["#efe3c8", "#4a5aa8", "#c0583a", "#8a9a4a", "#3a8a8a", "#7a4a8a", "#d6b47a", "#5a7ab8"];
const TURBANS = ["#f6f1e6", "#eadbb8", "#2f3a78", "#8a2f3a", "#3f7a4a", "#f6f1e6"];
export const look = (seed: number) => ({
  skin: SKINS[seed % SKINS.length], robe: ROBES[(seed * 3 + 1) % ROBES.length], turban: TURBANS[(seed * 5 + 2) % TURBANS.length],
});
type Arm = [number, number, number, number]; // siku x,y lalu tangan x,y (relatif bahu)
const ARMS: Record<Pose, [Arm, Arm]> = {
  stand: [[-16, 58, -18, 116], [16, 58, 18, 116]],
  fan: [[-16, 58, -18, 116], [40, -10, 22, -70]],
  laugh: [[-34, 52, 6, 78], [34, 52, -6, 80]],
  point: [[-16, 58, -18, 116], [52, 4, 104, -6]],
  freeze: [[-28, 54, -36, 112], [28, 54, 36, 112]],
  cross: [[-34, 40, 22, 52], [34, 44, -22, 56]],
  walk: [[-10, 58, -8, 116], [10, 58, 8, 116]],
  listen: [[-16, 58, -18, 116], [40, -6, 20, -56]],
  chest: [[-16, 58, -18, 116], [30, 40, -6, 44]],
  up: [[-40, -36, -56, -96], [40, -36, 56, -96]],
  phone: [[-30, 42, 4, 30], [30, 42, -4, 30]],
  // #78: berdiri shalat, tangan kanan di atas tangan kiri di dada
  qiyam: [[-30, 56, 24, 52], [30, 56, -20, 48]],
};
/** x,y = titik kaki; s = skala (1 = tinggi ~350 px) */
export const Bean: React.FC<{ x: number; y: number; s: number; L: Light; pose?: Pose; t: number; seed?: number; flip?: boolean; lean?: number; o?: number; robe?: string; turban?: string; still?: boolean; hat?: "turban" | "peci" | "kerudung" | "none" }> = ({
  x, y, s, L, pose = "stand", t, seed = 0, flip = false, lean = 0, o = 1, robe, turban, still = false, hat = "turban",
}) => {
  const lk = look(seed);
  const R = robe ?? lk.robe, Tb = turban ?? lk.turban, Sk = lk.skin;
  const ph = seed * 1.7;
  let bob = still ? 0 : Math.sin(t * 2.2 + ph) * 2;
  let rot = lean, dx = 0;
  let arms = ARMS[pose];
  let legA = 0;
  if (pose === "laugh" && !still) { rot = lean - 9 + Math.sin(t * 24 + ph) * 3; bob = -Math.abs(Math.sin(t * 12 + ph)) * 9; }
  if (pose === "fan" && !still) { const k = Math.sin(t * 14 + ph) * 16; arms = [arms[0], [40, -10, 22 + k, -70 + k * 0.3]]; }
  if (pose === "walk" && !still) { const k = Math.sin(t * 7 + ph); legA = k * 14; bob = -Math.abs(Math.cos(t * 7 + ph)) * 6; arms = [[-10 - k * 8, 58, -8 - k * 22, 116], [10 + k * 8, 58, 8 + k * 22, 116]]; }
  if (pose === "freeze") { bob = 0; dx = 0; }
  const ink = 6;
  const shL = [-30, -232] as const, shR = [30, -232] as const;
  const armPath = (sh: readonly [number, number], a: Arm) => `M${sh[0]},${sh[1]} L${sh[0] + a[0]},${sh[1] + a[1]} L${sh[0] + a[2]},${sh[1] + a[3]}`;
  const hand = (sh: readonly [number, number], a: Arm) => [sh[0] + a[2], sh[1] + a[3]];
  const [hlx, hly] = hand(shL, arms[0]), [hrx, hry] = hand(shR, arms[1]);
  return (
    <g transform={`translate(${x + dx} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2} rx={64} ry={11} fill="rgba(18,12,40,0.35)" />
      <g transform={`translate(0 ${bob}) rotate(${rot} 0 0)`}>
        {/* kaki */}
        <path d={`M-14,-30 L${-18 - legA},-2 M14,-30 L${18 + legA},-2`} stroke={CINK} strokeWidth={ink} fill="none" />
        <ellipse cx={-22 - legA} cy={-2} rx={13} ry={7} fill={CINK} />
        <ellipse cx={22 + legA} cy={-2} rx={13} ry={7} fill={CINK} />
        {/* lengan belakang (kiri) di balik jubah */}
        <path d={armPath(shL, arms[0])} stroke={CINK} strokeWidth={ink} fill="none" />
        <circle cx={hlx} cy={hly} r={8} fill={CINK} />
        {/* jubah dua nada */}
        <path d="M-30,-246 L30,-246 C50,-180 60,-92 64,-26 L-64,-26 C-60,-92 -50,-180 -30,-246 Z" fill={lit(R, L)} stroke={CINK} strokeWidth={ink} />
        <path d="M12,-244 L30,-246 C50,-180 60,-92 64,-26 L26,-26 C26,-100 22,-180 12,-244 Z" fill={shd(R, L)} />
        <path d="M-50,-120 Q0,-108 50,-120" stroke={dark(lit(R, L), 0.7)} strokeWidth={4} fill="none" />
        {/* kepala bean TANPA WAJAH */}
        <path d="M0,-350 C38,-352 56,-322 54,-294 C52,-262 30,-244 0,-244 C-30,-244 -52,-262 -54,-294 C-56,-322 -38,-352 0,-350 Z" fill={lit(Sk, L)} stroke={CINK} strokeWidth={ink} />
        <path d="M20,-345 C44,-336 56,-318 54,-294 C52,-262 32,-246 8,-244 C30,-262 36,-300 20,-345 Z" fill={shd(Sk, L)} opacity={0.75} />
        {hat === "turban" && <>
          {/* sorban */}
          <path d="M-60,-300 C-66,-352 -32,-378 0,-378 C32,-378 66,-352 60,-300 C30,-314 -30,-314 -60,-300 Z" fill={lit(Tb, L)} stroke={CINK} strokeWidth={ink} />
          <path d="M18,-374 C46,-364 64,-338 60,-300 C48,-306 36,-309 26,-310 C38,-330 36,-354 18,-374 Z" fill={shd(Tb, L)} />
          <path d="M-56,-322 C-20,-342 24,-344 58,-326 M-50,-342 C-16,-360 22,-362 50,-348" stroke={dark(lit(Tb, L), 0.72)} strokeWidth={3.5} fill="none" />
        </>}
        {hat === "peci" && <>
          <path d="M-46,-322 L-42,-362 C-20,-370 20,-370 42,-362 L46,-322 C20,-330 -20,-330 -46,-322 Z" fill={lit("#1c1a24", L)} stroke={CINK} strokeWidth={ink} />
          <path d="M-44,-336 C-16,-344 16,-344 44,-336" stroke="#4a4560" strokeWidth={3} fill="none" />
        </>}
        {hat === "kerudung" && <>
          {/* kerudung menutup kepala sampai bahu; area wajah kosong (TANPA wajah) */}
          <path d="M0,-372 C44,-372 66,-336 64,-296 C64,-262 70,-236 78,-214 L-78,-214 C-70,-236 -64,-262 -64,-296 C-66,-336 -44,-372 0,-372 Z" fill={lit(Tb, L)} stroke={CINK} strokeWidth={ink} />
          <path d="M22,-368 C52,-354 66,-330 64,-296 C64,-262 70,-236 78,-214 L36,-214 C46,-250 50,-300 22,-368 Z" fill={shd(Tb, L)} />
          <ellipse cx={0} cy={-292} rx={33} ry={40} fill={lit(Sk, L)} stroke={CINK} strokeWidth={4} />
        </>}
        {/* lengan depan (kanan) */}
        <path d={armPath(shR, arms[1])} stroke={CINK} strokeWidth={ink} fill="none" />
        <circle cx={hrx} cy={hry} r={8} fill={CINK} />
      </g>
    </g>
  );
};

/** unta tampak samping (adegan Madinah) */
export const Camel: React.FC<{ x: number; y: number; s: number; L: Light; t: number; walk?: boolean }> = ({ x, y, s, L, t, walk = false }) => {
  const c = lit("#c99a5e", L), cs = shd("#c99a5e", L), k = walk ? Math.sin(t * 6) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={150} ry={14} fill="rgba(18,12,40,0.3)" />
      {[[-80, -k], [-50, k], [60, k], [90, -k]].map(([lx, a], i) => <path key={i} d={`M${lx},-150 L${lx + a * 0.6},-70 L${lx + a},0`} stroke={INK} strokeWidth={30} />)}
      {[[-80, -k], [-50, k], [60, k], [90, -k]].map(([lx, a], i) => <path key={`f${i}`} d={`M${lx},-150 L${lx + a * 0.6},-70 L${lx + a},0`} stroke={i % 2 ? c : cs} strokeWidth={20} />)}
      <path d="M-120,-150 C-130,-230 -60,-250 -20,-300 C10,-330 50,-300 60,-250 C90,-240 120,-220 130,-160 C120,-120 -100,-110 -120,-150 Z" fill={c} stroke={INK} strokeWidth={5} />
      <path d="M-120,-150 C-100,-118 120,-124 130,-160 C110,-140 -60,-130 -120,-150 Z" fill={cs} />
      <path d="M118,-190 C150,-220 160,-270 170,-310 L198,-318 C214,-310 216,-296 204,-290 L186,-286 C178,-250 168,-200 136,-160 Z" fill={c} stroke={INK} strokeWidth={5} />
      <path d="M-20,-300 C-10,-322 30,-320 40,-296" stroke={lit("#8a2f3a", L)} strokeWidth={10} fill="none" />
    </g>
  );
};

/** masjid sederhana Madinah: dinding bata lumpur, tiang batang kurma, atap pelepah; cahaya pelita di dalam, TANPA sosok */
export const Mosque: React.FC<{ x: number; y: number; s: number; L: Light; glow?: number }> = ({ x, y, s, L, glow = 1 }) => {
  const wall = lit("#cf9a62", L), wallS = shd("#cf9a62", L), trunk = lit("#7a5034", L), roof = lit("#7a8a3a", L), roofS = shd("#7a8a3a", L);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-420} y={-250} width={840} height={250} fill={wallS} stroke={INK} strokeWidth={5} />
      <defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb85a" /><stop offset="1" stopColor="#ff8a3a" /></linearGradient></defs>
      <rect x={-380} y={-230} width={760} height={230} fill="url(#mg)" opacity={0.25 + 0.6 * glow} />
      {[-330, -200, -66, 66, 200, 330].map((px, i) => (
        <g key={i}>
          <rect x={px - 17} y={-236} width={34} height={236} fill={trunk} stroke={INK} strokeWidth={4} />
          <rect x={px + 4} y={-236} width={13} height={236} fill={shd("#7a5034", L)} />
          {[0.2, 0.4, 0.6, 0.8].map((k, j) => <line key={j} x1={px - 17} x2={px + 17} y1={-236 * k} y2={-236 * k + 6} stroke={INK} strokeWidth={2} />)}
        </g>
      ))}
      <path d="M-460,-236 L460,-236 L430,-290 L-430,-290 Z" fill={roof} stroke={INK} strokeWidth={5} />
      {new Array(30).fill(0).map((_, i) => <path key={i} d={`M${-440 + i * 30},-236 l12,-50`} stroke={roofS} strokeWidth={4} />)}
      <rect x={-470} y={-120} width={50} height={120} fill={wall} stroke={INK} strokeWidth={5} />
      <rect x={420} y={-120} width={50} height={120} fill={wall} stroke={INK} strokeWidth={5} />
      {/* pelita */}
      {[-140, 140].map((lx, i) => <circle key={i} cx={lx} cy={-170} r={9} fill="#ffe7a3" opacity={0.6 + 0.4 * glow} />)}
    </g>
  );
};

// =================== kartu efek 2D ===================
export const FxText: React.FC<{ x: number; y: number; text: string; size?: number; color?: string; rot?: number; o?: number; s?: number }> = ({ x, y, text, size = 80, color = "#ffd23a", rot = 0, o = 1, s = 1 }) => o <= 0.01 ? null : (
  <div style={{ position: "absolute", left: x - 300, top: y - size * 0.7, width: 600, textAlign: "center", opacity: o, rotate: `${rot}deg`, scale: String(s),
    fontFamily: FREDOKA, fontWeight: 700, fontSize: size, color, textShadow: inkText(Math.max(4, size / 14)) }}>{text}</div>
);
export const Dots: React.FC<{ x: number; y: number; t: number; o: number; s?: number }> = ({ x, y, t, o, s = 1 }) => o <= 0.01 ? null : (
  <svg width={W} height={H} style={{ position: "absolute", opacity: o }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-70,-40 Q-70,-70 -40,-70 L40,-70 Q70,-70 70,-40 L70,0 Q70,30 40,30 L-10,30 L-34,52 L-30,30 L-40,30 Q-70,30 -70,0 Z" fill="#fffaf0" stroke={INK} strokeWidth={5} />
      {[-34, 0, 34].map((dx, i) => <circle key={i} cx={dx} cy={-20} r={9} fill={INK} opacity={0.3 + 0.7 * ((Math.floor(t * 4) % 4) > i ? 1 : 0.2)} />)}
    </g>
  </svg>
);
export const Sweat: React.FC<{ x: number; y: number; o: number; s?: number }> = ({ x, y, o, s = 1 }) => o <= 0.01 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-26 C10,-10 16,0 16,8 C16,18 8,24 0,24 C-8,24 -16,18 -16,8 C-16,0 -10,-10 0,-26 Z" fill="#9fdcff" stroke={INK} strokeWidth={3.5} opacity={o} />
);
export const HeatLines: React.FC<{ x: number; y: number; t: number; o: number; n?: number; w?: number }> = ({ x, y, t, o, n = 5, w = 500 }) => o <= 0.01 ? null : (
  <svg width={W} height={H} style={{ position: "absolute", opacity: o }}>
    {new Array(n).fill(0).map((_, i) => {
      const px = x - w / 2 + (w / (n - 1)) * i, ph = t * 6 + i;
      const d = `M${px},${y} q12,-20 0,-40 q-12,-20 0,-40 q12,-20 0,-40`;
      return <path key={i} d={d} transform={`translate(${Math.sin(ph) * 6} ${-((t * 40 + i * 20) % 30)})`} stroke="#fff3c8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />;
    })}
  </svg>
);
export const Puff: React.FC<{ x: number; y: number; t: number; at: number; n?: number; s?: number; color?: string; dur?: number; spread?: number }> = ({ x, y, t, at, n = 7, s = 1, color = "#efe0c4", dur = 0.9, spread = 150 }) => {
  const k = (t - at) / dur;
  if (k < 0 || k > 1) return null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", opacity: 1 - k }}>
      {new Array(n).fill(0).map((_, i) => {
        const a = (i / n) * Math.PI + Math.PI, d = 40 + k * spread * s, r = (26 + random(`pf${i}${at}`) * 22) * s * (0.6 + k * 0.7) * (1 - 0.5 * k);
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.5} r={r} fill={color} stroke={INK} strokeWidth={4} />;
      })}
    </svg>
  );
};
export const Sparkle: React.FC<{ x: number; y: number; s: number; o: number; c?: string }> = ({ x, y, s, o, c = "#fff3b0" }) => o <= 0.01 ? null : (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7 Z" fill={c} stroke={INK} strokeWidth={3} opacity={o} />
);
export const Heart: React.FC<{ x: number; y: number; s: number; o?: number; c?: string }> = ({ x, y, s, o = 1, c = "#ff4f6a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <path d="M0,40 C-60,0 -70,-40 -40,-58 C-20,-70 -4,-58 0,-44 C4,-58 20,-70 40,-58 C70,-40 60,0 0,40 Z" fill={c} stroke={INK} strokeWidth={5} />
    <path d="M-34,-40 C-26,-50 -16,-50 -10,-42" stroke="#ffd0d8" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
export const Speed: React.FC<{ x: number; y: number; o: number; ang?: number; len?: number; n?: number }> = ({ x, y, o, ang = 0, len = 120, n = 4 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o}>
    {new Array(n).fill(0).map((_, i) => <line key={i} x1={-len} x2={-len * 0.3} y1={(i - (n - 1) / 2) * 22} y2={(i - (n - 1) / 2) * 22} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);
/** lapisan jauh: blur ringan (pengganti lens blur repo) + kabut (kontras turun, terang naik ke arah cakrawala) */
export const Far: React.FC<{ blur?: number; haze?: number; L: Light; children: React.ReactNode; style?: React.CSSProperties }> = ({ blur = 2.5, haze = 0.25, L, children, style }) => {
  const br = L === "night" ? 1 - haze * 0.2 : 1 + haze * 0.45;
  const f = [blur > 0 ? `blur(${blur}px)` : "", haze > 0 ? `contrast(${1 - haze}) brightness(${br.toFixed(3)}) saturate(${1 - haze * 0.3})` : ""].join(" ").trim();
  return <AbsoluteFill style={{ filter: f || undefined, ...style }}>{children}</AbsoluteFill>;
};

/** properti depan di pasir (batu, rumpun rumput, kerikil) supaya bagian bawah tidak kosong */
export const Foreground: React.FC<{ L: Light; t: number; seed?: string; y?: number; n?: number; grass?: string }> = ({ L, t, seed = "fg", y = 1400, n = 5, grass = "#7aa84a" }) => (
  <svg width={W} height={H} style={{ position: "absolute" }}>
    {new Array(n).fill(0).map((_, i) => {
      const x = 60 + ((i + random(`${seed}x${i}`) * 0.7) / n) * 960, yy = y + random(`${seed}y${i}`) * 300, r = 34 + random(`${seed}r${i}`) * 50;
      return (
        <g key={`r${i}`} transform={`translate(${x} ${yy})`} strokeLinejoin="round">
          <ellipse cx={6} cy={4} rx={r * 1.1} ry={r * 0.25} fill="rgba(18,12,40,0.25)" />
          <path d={`M${-r},0 C${-r},${-r * 0.9} ${r * 0.6},${-r} ${r},${-r * 0.2} C${r * 1.1},${r * 0.3} ${-r * 0.4},${r * 0.3} ${-r},0 Z`} fill={lit("#b8a48a", L)} stroke={INK} strokeWidth={4.5} />
          <path d={`M${r * 0.15},${-r * 0.75} C${r * 0.6},${-r * 0.7} ${r * 1.05},${-r * 0.35} ${r},${-r * 0.2} C${r * 1.1},${r * 0.3} ${-r * 0.2},${r * 0.28} ${-r * 0.5},${r * 0.12} C${0},${-r * 0.1} ${r * 0.2},${-r * 0.4} ${r * 0.15},${-r * 0.75} Z`} fill={shd("#b8a48a", L)} />
        </g>
      );
    })}
    {new Array(n + 2).fill(0).map((_, i) => {
      const x = ((i + 0.5 + random(`${seed}gx${i}`) * 0.6) / (n + 2)) * 1080, yy = y - 40 + random(`${seed}gy${i}`) * 340, hh = 60 + random(`${seed}gh${i}`) * 50;
      const sway = Math.sin(t * 1.6 + i) * 5;
      return (
        <g key={`g${i}`} transform={`translate(${x} ${yy})`} strokeLinecap="round">
          {[-2, -1, 0, 1, 2].map((k) => <path key={`o${k}`} d={`M${k * 6},0 Q${k * 14 + sway * 0.5},${-hh * 0.6} ${k * 26 + sway},${-hh * (1 - Math.abs(k) * 0.15)}`} stroke={INK} strokeWidth={9} fill="none" />)}
          {[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M${k * 6},0 Q${k * 14 + sway * 0.5},${-hh * 0.6} ${k * 26 + sway},${-hh * (1 - Math.abs(k) * 0.15)}`} stroke={k % 2 ? shd(grass, L) : lit(grass, L)} strokeWidth={4.5} fill="none" />)}
        </g>
      );
    })}
  </svg>
);
