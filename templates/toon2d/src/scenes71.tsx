// Ilustrasi #71 timbangan-khamr (koordinat LAYAR 1080×1920). Visual diperbanyak: tiap frasa punya gambar/animasi.
// ADAB: tidak ada orang minum/mabuk; khamr = KENDI tanah liat berlabel; judi = anak panah undian (tanpa dadu/kartu).
// Nabi ﷺ & Allah tidak digambar. Manusia = bean tanpa wajah. Rumah TANPA jendela/pintu (tidak membentuk wajah).
// Rambu: timbangan berkaki SEGITIGA (tanpa tiang tegak yang membentuk salib, tanpa jarum ke atas); koin = cakram tampak samping
// (bukan lingkaran berlapis seperti mata); kilau = bintang 5; gang Madinah bercabang melengkung (tanpa persimpangan +);
// globe tanpa garis lintang/bujur; aliran khamr ungu tua (bukan merah darah); jam dengan 12 garis (bukan 4).
import React from "react";
import { random } from "remotion";
import { INK, mixH, dark, lit, shd, Light, House, Palm, Bean } from "./toon";
import { FREDOKA, AMIRI } from "./ill";
import { ramp, cl, lerp, pulse, star5, BACK, OUT } from "./util";
import { Glow } from "./scenes68";

export const BRASS = "#e2b04a", BRASS_D = "#a8782a", WOODC = "#8a5a34";
export const GOODC = "#7CF0A8", BADC = "#ff8a7a";
export const WINE = "#5a2a6a", WINE_D = "#3a1748";
const F = FREDOKA;

export const SV: React.FC<{ children: React.ReactNode; o?: number; tf?: string; style?: React.CSSProperties }> = ({ children, o = 1, tf, style }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o, ...style }}>
    <g transform={tf}>{children}</g>
  </svg>
);

/** chip SVG (rect bulat + teks Fredoka). w otomatis dari panjang teks. */
export const SChip: React.FC<{ x: number; y: number; text: string; bg?: string; fg?: string; size?: number; o?: number; s?: number }> = ({ x, y, text, bg = "#FFE7A3", fg = "#120A1A", size = 30, o = 1, s = 1 }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.56 + 40, h = size * 1.45;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <rect x={-w / 2} y={-h / 2 + 5} width={w} height={h} rx={h / 2} fill={INK} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={bg} stroke={INK} strokeWidth={4} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={size} fill={fg}>{text}</text>
    </g>
  );
};

/** kilau bintang 5 */
export const Glint: React.FC<{ x: number; y: number; r: number; o: number; c?: string }> = ({ x, y, r, o, c = "#fff3b0" }) =>
  o <= 0.01 ? null : <path d={star5(x, y, r)} fill={c} stroke={INK} strokeWidth={3} opacity={o} />;

// ============================ TIMBANGAN ============================
export type Drop = { at: number; dx?: number; big?: boolean };
const dropY = (t: number, at: number) => {
  if (t < at) return -9999;
  const p = cl((t - at) / 0.45);
  const b = p < 1 ? (1 - p * p) : 0; // jatuh
  const bounce = t > at + 0.45 ? Math.max(0, Math.sin((t - at - 0.45) * 14) * 12 * Math.exp(-(t - at - 0.45) * 6)) : 0;
  return -260 * b - bounce;
};
const Coin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-34} y={-6} width={68} height={14} fill={BRASS_D} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={8} rx={34} ry={9} fill={BRASS_D} stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={-6} rx={34} ry={9} fill="#ffd36a" stroke={INK} strokeWidth={4} />
  </g>
);
const Stone: React.FC<{ x: number; y: number; k?: number; seed?: number }> = ({ x, y, k = 1, seed = 1 }) => {
  const pts: string[] = [];
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + (i / 8) * Math.PI; // setengah atas
    const r = (52 + random(`st${seed}${i}`) * 16) * k;
    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.85).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${pts.join(" L")} Z`} fill="#6e4652" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${-30 * k},${-16 * k} C${-20 * k},${-36 * k} ${10 * k},${-42 * k} ${26 * k},${-30 * k}`} stroke="#9a6a76" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

export type ScaleP = {
  t: number; x: number; y: number; s: number; tilt: number;
  coins?: Drop[]; stones?: Drop[]; glowL?: number; glowR?: number; outline?: number;
  labL?: number; labR?: number; heavy?: number; dial?: number; dialV?: number; L?: Light; spotL?: number; spotR?: number;
};
/** timbangan berkaki segitiga. tilt (derajat) positif = piring KANAN turun. Piring tergantung tegak. */
export const Scale: React.FC<ScaleP> = ({ t, x, y, s, tilt, coins = [], stones = [], glowL = 0, glowR = 0, outline = 0, labL = 0, labR = 0, heavy = 0, dial = 0, dialV = 0, L = "golden", spotL = 0, spotR = 0 }) => {
  const th = (tilt * Math.PI) / 180, R = 300;
  const ends = [[-R * Math.cos(th), -R * Math.sin(th)], [R * Math.cos(th), R * Math.sin(th)]] as const;
  const pan = ends.map(([ex, ey]) => [ex, ey + 190] as const);
  const brass = lit(BRASS, L), brassS = shd(BRASS, L), wood = lit(WOODC, L);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      {/* sorotan (spot) dari atas ke piring */}
      {[spotL, spotR].map((sp, i) => sp > 0.01 && (
        <path key={`sp${i}`} d={`M${pan[i][0] - 40},-520 L${pan[i][0] + 40},-520 L${pan[i][0] + 170},${pan[i][1] + 30} L${pan[i][0] - 170},${pan[i][1] + 30} Z`} fill="#fff4c8" opacity={0.22 * sp} />
      ))}
      {outline > 0.01 && <Glow x={0} y={120} r={520} o={0.45 * outline} id={`ol${x}${y}`} c="#ffe7a3" />}
      {/* bayangan lantai */}
      <ellipse cx={0} cy={378} rx={250} ry={18} fill="rgba(10,6,30,0.35)" />
      {/* alas kayu */}
      <rect x={-210} y={326} width={420} height={48} rx={14} fill={wood} stroke={INK} strokeWidth={7} />
      <rect x={-196} y={332} width={392} height={10} rx={5} fill={mixH(wood, "#ffffff", 0.18)} />
      {/* panel dial (setengah lingkaran) di antara kaki */}
      {dial > 0.01 && (
        <g opacity={dial}>
          <path d="M-66,318 A66,66 0 0,1 66,318 Z" fill="#fff6e0" stroke={INK} strokeWidth={6} />
          <path d="M-50,318 A50,50 0 0,1 0,268" stroke={GOODC} strokeWidth={10} fill="none" />
          <path d="M0,268 A50,50 0 0,1 50,318" stroke={BADC} strokeWidth={10} fill="none" />
          <line x1={0} y1={316} x2={Math.sin(dialV * 1.25) * 52} y2={316 - Math.cos(dialV * 1.25) * 52} stroke={INK} strokeWidth={7} />
          <circle cx={0} cy={316} r={9} fill={INK} />
        </g>
      )}
      {/* kaki segitiga (A), tanpa palang */}
      <path d="M-160,330 L-8,8 M160,330 L8,8" stroke={INK} strokeWidth={22} fill="none" />
      <path d="M-160,330 L-8,8 M160,330 L8,8" stroke={brass} strokeWidth={11} fill="none" />
      <path d="M150,326 L12,30" stroke={brassS} strokeWidth={5} fill="none" />
      {/* rantai + piring */}
      {pan.map(([px, py], i) => {
        const [ex, ey] = ends[i];
        const g = i ? glowR : glowL;
        return (
          <g key={i}>
            {g > 0.01 && <Glow x={px} y={py - 30} r={210} o={g} id={`pg${i}${x}`} c={i ? "#ff9a8a" : "#9fffc8"} />}
            <path d={`M${ex},${ey} L${px - 118},${py - 6} M${ex},${ey} L${px + 118},${py - 6}`} stroke={INK} strokeWidth={9} fill="none" />
            <path d={`M${ex},${ey} L${px - 118},${py - 6} M${ex},${ey} L${px + 118},${py - 6}`} stroke={brass} strokeWidth={4} fill="none" />
          </g>
        );
      })}
      {/* isi piring kiri (koin) & kanan (batu) — digambar di belakang bibir piring */}
      {coins.map((c, i) => {
        const dy = dropY(t, c.at);
        if (dy < -9000) return null;
        return <Coin key={`c${i}`} x={pan[0][0] + (c.dx ?? ((i % 3) - 1) * 40)} y={pan[0][1] - 12 - Math.floor(i / 3) * 16 + dy} />;
      })}
      {stones.map((c, i) => {
        const dy = dropY(t, c.at);
        if (dy < -9000) return null;
        return <Stone key={`s${i}`} x={pan[1][0] + (c.dx ?? (i % 2 ? 36 : -30))} y={pan[1][1] - 4 - Math.floor(i / 2) * 30 + dy} k={c.big ? 1.25 : 0.85} seed={i + 2} />;
      })}
      {pan.map(([px, py], i) => (
        <g key={`p${i}`}>
          <path d={`M${px - 128},${py - 6} C${px - 110},${py + 52} ${px + 110},${py + 52} ${px + 128},${py - 6} Z`} fill={brass} stroke={INK} strokeWidth={7} />
          <path d={`M${px + 40},${py + 30} C${px + 80},${py + 22} ${px + 110},${py + 8} ${px + 120},${py - 2}`} stroke={brassS} strokeWidth={8} fill="none" />
        </g>
      ))}
      {/* balok + engsel */}
      <g transform={`rotate(${tilt})`}>
        <rect x={-312} y={-12} width={624} height={24} rx={12} fill={brass} stroke={INK} strokeWidth={7} />
        <rect x={-300} y={-6} width={600} height={6} rx={3} fill={mixH(brass, "#ffffff", 0.35)} />
        {[-300, 300].map((ex) => <circle key={ex} cx={ex} cy={0} r={13} fill={brass} stroke={INK} strokeWidth={6} />)}
      </g>
      <circle cx={0} cy={0} r={24} fill={brass} stroke={INK} strokeWidth={7} />
      <circle cx={-6} cy={-6} r={7} fill={mixH(brass, "#ffffff", 0.5)} />
      {/* label piring */}
      <SChip x={pan[0][0]} y={pan[0][1] + 82} text="manfaat" bg={GOODC} size={34} o={labL} s={0.8 + 0.2 * Math.min(1, labL * 1.5)} />
      <SChip x={pan[1][0]} y={pan[1][1] + 82} text="dosa" bg={BADC} size={34} o={labR} s={0.8 + 0.2 * Math.min(1, labR * 1.5)} />
      <SChip x={pan[1][0]} y={pan[1][1] - 170} text="LEBIH BERAT" bg="#ffb4a8" size={32} o={heavy} s={0.6 + 0.4 * Math.min(1, heavy * 1.4)} />
    </g>
  );
};
/** posisi layar piring (untuk chip/efek di luar komponen) */
export const panXY = (x: number, y: number, s: number, tilt: number, side: 0 | 1) => {
  const th = (tilt * Math.PI) / 180, R = 300, sg = side ? 1 : -1;
  return [x + s * sg * R * Math.cos(th), y + s * (sg * R * Math.sin(th) + 190)] as const;
};

// ============================ KENDI & AZLAM ============================
/** kendi tanah liat berlabel "khamr" (BUKAN gelas pesta). x,y = dasar. tip = derajat miring, broken = pecah */
export const Jug: React.FC<{ x: number; y: number; s: number; L?: Light; glow?: number; tip?: number; label?: boolean; o?: number }> = ({ x, y, s, L = "golden", glow = 0, tip = 0, label = true, o = 1 }) => {
  if (o <= 0.01) return null;
  const c = lit("#c0703f", L), cs = shd("#c0703f", L);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tip} ${tip > 0 ? 40 : -40} 0)`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {glow > 0.01 && <Glow x={0} y={-90} r={150} o={glow} id={`jg${Math.round(x)}${Math.round(y)}`} c="#c89aff" />}
      <ellipse cx={0} cy={2} rx={58} ry={10} fill="rgba(10,6,30,0.3)" />
      {/* pegangan */}
      <path d="M38,-150 C92,-150 96,-80 52,-62" stroke={INK} strokeWidth={20} fill="none" />
      <path d="M38,-150 C92,-150 96,-80 52,-62" stroke={c} strokeWidth={9} fill="none" />
      {/* badan */}
      <path d="M-26,-176 L26,-176 L30,-146 C72,-128 78,-60 56,-22 C44,0 -44,0 -56,-22 C-78,-60 -72,-128 -30,-146 Z" fill={c} stroke={INK} strokeWidth={7} />
      <path d="M20,-140 C60,-120 66,-60 48,-24 C40,-10 20,-4 8,-2 C40,-40 44,-100 20,-140 Z" fill={cs} />
      <path d="M-50,-92 C-20,-82 20,-82 50,-92" stroke={dark(c, 0.75)} strokeWidth={5} fill="none" />
      {/* bibir */}
      <rect x={-34} y={-192} width={68} height={18} rx={8} fill={mixH(c, "#ffffff", 0.12)} stroke={INK} strokeWidth={6} />
      {/* label gantung */}
      {label && (
        <g>
          <path d="M-22,-160 L-44,-128" stroke={INK} strokeWidth={3} />
          <rect x={-96} y={-130} width={104} height={44} rx={10} fill="#fff3dc" stroke={INK} strokeWidth={5} transform="rotate(-8 -44 -108)" />
          <text x={-44} y={-98} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={28} fill="#5a2a6a" transform="rotate(-8 -44 -108)">khamr</text>
        </g>
      )}
    </g>
  );
};
/** pecahan kendi + genangan ungu */
export const Shards: React.FC<{ x: number; y: number; s: number; t: number; at: number }> = ({ x, y, s, t, at }) => {
  if (t < at) return null;
  const p = cl((t - at) / 0.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={30} cy={4} rx={40 + 90 * ramp(t, at, at + 1.2)} ry={10 + 16 * ramp(t, at, at + 1.2)} fill={WINE} opacity={0.9} />
      {new Array(6).fill(0).map((_, i) => {
        const a = -Math.PI * (0.15 + 0.7 * (i / 5)), d = 30 + 70 * p;
        const sx = Math.cos(a) * d, sy = Math.sin(a) * d * (1 - p) * 1.4 - 4;
        return <path key={i} transform={`translate(${sx} ${sy}) rotate(${i * 60 + p * 140})`} d="M-14,-6 L10,-12 L16,6 L-8,10 Z" fill="#c0703f" stroke={INK} strokeWidth={4} />;
      })}
    </g>
  );
};
/** azlam: 3 anak panah undian di dalam wadah (tanpa bulu, tidak bersilang) */
export const Azlam: React.FC<{ x: number; y: number; s: number; t: number; o?: number; spin?: number }> = ({ x, y, s, t, o = 1, spin = 0 }) => {
  if (o <= 0.01) return null;
  const sw = Math.sin(t * 6) * 6 * spin;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      {[-13, 0, 13].map((a, i) => (
        <g key={i} transform={`rotate(${a + sw * (i - 1)} 0 -40)`}>
          <line x1={0} y1={-40} x2={0} y2={-230} stroke={INK} strokeWidth={13} />
          <line x1={0} y1={-40} x2={0} y2={-230} stroke="#e9d3a8" strokeWidth={6} />
          <path d="M-14,-222 L0,-262 L14,-222 Z" fill="#b8c2cc" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <path d="M-56,-90 L56,-90 L44,0 L-44,0 Z" fill="#7a4a2a" stroke={INK} strokeWidth={7} />
      <path d="M-50,-60 L50,-60" stroke="#5a3418" strokeWidth={5} />
      <rect x={-50} y={-30} width={100} height={30} rx={6} fill="#fff3dc" stroke={INK} strokeWidth={4} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={24} fill="#5a2a2a">judi</text>
    </g>
  );
};

// ============================ LATAR ============================
export const groundPath = (y0: number, amp: number, seed: number, x0 = -100, x1 = 1180) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 30) pts.push(`${x},${(y0 + amp * Math.sin(x / 230 + seed) + amp * 0.5 * Math.sin(x / 83 + seed * 2)).toFixed(1)}`);
  return `M${x0},1920 L${pts.join(" L")} L${x1},1920 Z`;
};
/** ruang hangat (lantai + dinding remang) untuk adegan timbangan */
export const Stage: React.FC<{ L?: Light; floor?: number; warm?: number }> = ({ L = "golden", floor = 1180, warm = 1 }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: L === "night" ? "linear-gradient(180deg,#0a0d24,#1a1d44 60%,#22264e)" : `linear-gradient(180deg, #2a1d3e 0px, ${mixH("#5a3a5e", "#8a5a5a", warm)} ${floor - 200}px, ${mixH("#7a4a4e", "#b07050", warm)} ${floor}px)` }} />
    <SV>
      <Glow x={540} y={floor - 330} r={620} o={0.35 * warm} id={`stg${floor}`} c="#ffcf8a" />
      <path d={`M-20,${floor} L1100,${floor} L1100,1920 L-20,1920 Z`} fill={L === "night" ? "#1e1a3a" : "#6a4234"} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-20,${floor + 40 + i * i * 22} L1100,${floor + 40 + i * i * 22}`} stroke={L === "night" ? "#2a2550" : "#7a5040"} strokeWidth={3} />)}
    </SV>
  </>
);
/** jalan Madinah sore: rumah TANPA jendela/pintu, kurma */
export const MadinahStreet: React.FC<{ t: number; L?: Light; y?: number }> = ({ t, L = "golden", y = 1180 }) => (
  <SV>
    {[[-40, 150, 260], [180, 200, 330], [420, 170, 250], [640, 220, 300], [880, 160, 260]].map(([hx, hw, hh], i) => (
      <House key={i} x={hx} y={y - 40} w={hw} h={hh} L={L} win={0} door={false} wall={i % 2 ? "#d9a56e" : "#c99560"} />
    ))}
    <Palm x={120} y={y - 30} s={0.9} L={L} t={t} seed={2} />
    <Palm x={960} y={y - 20} s={1.0} L={L} t={t} seed={5} lean={-4} />
    <path d={groundPath(y, 6, 1.3)} fill={lit("#d8b07a", L)} stroke={INK} strokeWidth={6} />
  </SV>
);
/** kota modern malam: gedung dengan grid jendela banyak (≥3 kolom, tidak berpasangan) */
export const CityNight: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => {
  const B = [[-20, 150, 520], [140, 130, 700], [280, 170, 460], [460, 150, 820], [620, 180, 560], [810, 140, 680], [940, 170, 480]];
  return (
    <SV o={o}>
      {B.map(([bx, bw, bh], i) => {
        const y0 = 1180 - bh;
        const cols = 4, rows = Math.floor((bh - 60) / 46);
        return (
          <g key={i}>
            <rect x={bx} y={y0} width={bw} height={bh} fill={i % 2 ? "#1f2a5a" : "#27336a"} stroke={INK} strokeWidth={5} />
            {new Array(rows * cols).fill(0).map((_, k) => {
              const cx = k % cols, cy = Math.floor(k / cols);
              const on = random(`w${i}-${k}`) < 0.62;
              const fl = on ? 0.75 + 0.25 * Math.sin(t * 2 + k) : 0;
              return <rect key={k} x={bx + 14 + cx * ((bw - 28) / cols)} y={y0 + 30 + cy * 46} width={(bw - 28) / cols - 10} height={24} rx={3} fill={on ? "#ffd98a" : "#151c40"} opacity={on ? fl : 1} />;
            })}
          </g>
        );
      })}
      <path d="M-20,1180 L1100,1180 L1100,1920 L-20,1920 Z" fill="#14183a" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((i) => {
        const x = ((t * 260 + i * 330) % 1500) - 200;
        return <rect key={i} x={x} y={1218 + (i % 2) * 34} width={90} height={10} rx={5} fill={i % 2 ? "#ffcf6a" : "#ff8a7a"} opacity={0.75} />;
      })}
    </SV>
  );
};

// ============================ DATA ============================
/** globe tanpa garis lintang/bujur: daratan gumpal + titik negara menyala bertahap */
export const Globe: React.FC<{ x: number; y: number; r: number; t: number; at: number; o?: number }> = ({ x, y, r, t, at, o = 1 }) => {
  if (o <= 0.01) return null;
  const blobs = [[-0.42, -0.28, 0.32], [-0.2, 0.32, 0.26], [0.22, -0.3, 0.34], [0.36, 0.18, 0.24], [0.05, 0.05, 0.18]];
  const rot = t * 18;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r + 18} fill="#9fdcff" opacity={0.18} />
      <circle cx={x} cy={y} r={r} fill="#2f6fb8" stroke={INK} strokeWidth={8} />
      <clipPath id="globeClip"><circle cx={x} cy={y} r={r - 4} /></clipPath>
      <g clipPath="url(#globeClip)">
        {blobs.map(([bx, by, br], i) => {
          const px = x + (((bx * r + rot) % (2.4 * r)) + 2.4 * r) % (2.4 * r) - 1.2 * r, py = y + by * r;
          const pts: string[] = [];
          for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2, rr = br * r * (0.75 + 0.35 * random(`gb${i}${k}`));
            pts.push(`${(px + Math.cos(a) * rr).toFixed(1)},${(py + Math.sin(a) * rr * 0.8).toFixed(1)}`);
          }
          return <path key={i} d={`M${pts.join(" L")} Z`} fill="#6fbf6a" stroke="#2f5a2a" strokeWidth={4} strokeLinejoin="round" />;
        })}
        {new Array(48).fill(0).map((_, k) => {
          const a = random(`gd${k}`) * Math.PI * 2, d = Math.sqrt(random(`gr${k}`)) * r * 0.85;
          const on = ramp(t, at + k * 0.03, at + k * 0.03 + 0.2);
          return on > 0 ? <circle key={k} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={7 * on} fill="#ffe27a" stroke={INK} strokeWidth={2} /> : null;
        })}
      </g>
      <path d={`M${x - r * 0.55},${y - r * 0.62} C${x - r * 0.3},${y - r * 0.85} ${x + r * 0.1},${y - r * 0.9} ${x + r * 0.35},${y - r * 0.78}`} stroke="#cfeaff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
/** labu Erlenmeyer berlabel "alkohol" (alat lab, bukan minuman) */
export const Flask: React.FC<{ x: number; y: number; s: number; t: number; o?: number }> = ({ x, y, s, t, o = 1 }) => {
  if (o <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-26,-230 L26,-230 L26,-150 L96,-12 C100,-2 94,4 84,4 L-84,4 C-94,4 -100,-2 -96,-12 L-26,-150 Z" fill="#e8f6ff" stroke={INK} strokeWidth={7} opacity={0.95} />
      <path d={`M-70,-60 C-30,${-70 + 6 * Math.sin(t * 3)} 30,${-50 - 6 * Math.sin(t * 3)} 70,-60 L84,-14 C86,-6 82,-2 76,-2 L-76,-2 C-82,-2 -86,-6 -84,-14 Z`} fill="#f2d27a" opacity={0.8} />
      <rect x={-34} y={-246} width={68} height={20} rx={6} fill="#cfe8f6" stroke={INK} strokeWidth={6} />
      <rect x={-56} y={-118} width={112} height={40} rx={8} fill="#ffffff" stroke={INK} strokeWidth={4} />
      <text x={0} y={-90} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={26} fill="#2a2a4a">alkohol</text>
      {new Array(5).fill(0).map((_, i) => {
        const ph = (t * 0.6 + i * 0.21) % 1;
        return <circle key={i} cx={-30 + i * 15 + 6 * Math.sin(t * 2 + i)} cy={-20 - ph * 60} r={5 + 3 * random(`fb${i}`)} fill="none" stroke="#ffffff" strokeWidth={3} opacity={1 - ph} />;
      })}
    </g>
  );
};
/** grafik risiko vs gelas/hari: kurva naik dari 0; titik "paling aman" di 0 */
export const RiskGraph: React.FC<{ x: number; y: number; t: number; a: number; draw: number; safe: number; zero: number; o?: number }> = ({ x, y, t, a, draw, safe, zero, o = 1 }) => {
  if (o <= 0.01) return null;
  const W0 = 760, H0 = 430;
  const px = (v: number) => x - W0 / 2 + 70 + (v / 5) * (W0 - 110);
  const py = (r: number) => y + H0 / 2 - 60 - r * (H0 - 120);
  const pts: string[] = [];
  for (let i = 0; i <= 50; i++) { const v = (i / 50) * 5; pts.push(`${px(v).toFixed(1)},${py(Math.min(1, 0.05 + 0.03 * v + 0.033 * v * v)).toFixed(1)}`); }
  const pop = ramp(t, a, a + 0.4, BACK);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * pop}) translate(${-x} ${-y})`}>
      <rect x={x - W0 / 2} y={y - H0 / 2 + 8} width={W0} height={H0} rx={26} fill={INK} />
      <rect x={x - W0 / 2} y={y - H0 / 2} width={W0} height={H0} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={6} />
      <path d={`M${px(0)},${py(1.08)} L${px(0)},${py(0)} L${px(5.15)},${py(0)}`} stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((v) => <text key={v} x={px(v)} y={py(0) + 38} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={26} fill="#3a2a4a">{v}</text>)}
      <text x={px(2.5)} y={py(0) + 70} textAnchor="middle" fontFamily={F} fontWeight={600} fontSize={24} fill="#6a5a7a">gelas per hari</text>
      <text x={px(0) + 16} y={py(1.02)} textAnchor="start" fontFamily={F} fontWeight={700} fontSize={28} fill="#c0392b">risiko</text>
      <path d={`M${pts.join(" L")}`} stroke="#e8553f" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - cl(draw))} />
      {safe > 0.01 && (
        <g opacity={safe}>
          <circle cx={px(0)} cy={py(0.05)} r={16 + 6 * pulse(t, zero, 0.8)} fill={GOODC} stroke={INK} strokeWidth={5} />
          <SChip x={px(0) + 120} y={py(0.05) - 58} text="paling aman" bg={GOODC} size={26} />
        </g>
      )}
    </g>
  );
};
/** grid 20 orang (bean kecil), satu memudar abu-abu */
export const BeanGrid: React.FC<{ t: number; at: number; gray: number; x0?: number; y0?: number }> = ({ t, at, gray, x0 = 260, y0 = 830 }) => (
  <SV>
    {new Array(20).fill(0).map((_, i) => {
      const c = i % 5, r = Math.floor(i / 5);
      const k = ramp(t, at + i * 0.035, at + i * 0.035 + 0.3, BACK);
      if (k <= 0.01) return null;
      const isG = i === 13;
      const g = isG ? ramp(t, gray, gray + 0.5) : 0;
      return (
        <g key={i} opacity={isG ? 1 - 0.55 * g : 1}>
          <Bean x={x0 + c * 140} y={y0 + r * 120} s={0.3 * k} L="day" t={t} seed={i * 3 + 1} hat={i % 3 ? "peci" : "none"} robe={isG && g > 0.4 ? "#6a6a72" : undefined} still />
        </g>
      );
    })}
  </SV>
);

// ============================ TAHAPAN ============================
/** bulan sabit (Islami) */
export const Crescent: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <Glow x={x} y={y} r={r * 2.2} o={0.5} id="cresG" c="#fff3c8" />
    <mask id="cresM"><rect x={x - r * 2} y={y - r * 2} width={r * 4} height={r * 4} fill="#fff" /><circle cx={x + r * 0.45} cy={y - r * 0.18} r={r * 0.86} fill="#000" /></mask>
    <circle cx={x} cy={y} r={r} fill="#fff3c8" mask="url(#cresM)" />
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={5} mask="url(#cresM)" />
  </g>
);
/** sajadah: persegi panjang hijau, SATU lengkung mihrab, rumbai pendek */
export const Rug: React.FC<{ x: number; y: number; s: number; o?: number; glow?: number }> = ({ x, y, s, o = 1, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    {glow > 0.01 && <Glow x={0} y={-90} r={150} o={glow} id={`rg${Math.round(x)}`} c="#9fffc8" />}
    <rect x={-60} y={-190} width={120} height={190} rx={8} fill="#2f8a5a" stroke={INK} strokeWidth={6} />
    <rect x={-46} y={-176} width={92} height={162} rx={6} fill="none" stroke="#e9c46a" strokeWidth={4} />
    <path d="M-28,-40 L-28,-120 C-28,-150 28,-150 28,-120 L28,-40 Z" fill="#256e48" stroke="#e9c46a" strokeWidth={4} />
    {new Array(7).fill(0).map((_, i) => <line key={i} x1={-48 + i * 16} y1={0} x2={-48 + i * 16} y2={12} stroke="#e9c46a" strokeWidth={4} />)}
  </g>
);
/** gembok: badan emas + belenggu; open 1 = terbuka */
export const Padlock: React.FC<{ x: number; y: number; s: number; open: number; o?: number }> = ({ x, y, s, open, o = 1 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
    <path d={`M-30,${-70 - 34 * open} L-30,${-110 - 34 * open} C-30,${-150 - 34 * open} 30,${-150 - 34 * open} 30,${-110 - 34 * open} L30,${-70 - 34 * open * 0.2}`} stroke={INK} strokeWidth={22} fill="none" />
    <path d={`M-30,${-70 - 34 * open} L-30,${-110 - 34 * open} C-30,${-150 - 34 * open} 30,${-150 - 34 * open} 30,${-110 - 34 * open} L30,${-70 - 34 * open * 0.2}`} stroke="#b8c2cc" strokeWidth={11} fill="none" />
    <rect x={-56} y={-80} width={112} height={88} rx={16} fill="#e9b84a" stroke={INK} strokeWidth={7} />
    <path d="M-6,-46 L6,-46 L9,-14 L-9,-14 Z" fill={INK} />
  </g>
);
/** tasbih: untaian manik (33) + rumbai pendek */
export const Tasbih: React.FC<{ x: number; y: number; s: number; t: number; o?: number; glow?: number }> = ({ x, y, s, t, o = 1, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {new Array(33).fill(0).map((_, i) => {
      const a = (i / 33) * Math.PI * 2 + Math.sin(t) * 0.05;
      const g = cl(glow * 1.6 - (i / 33) * 0.6);
      return <circle key={i} cx={Math.sin(a) * 66} cy={-Math.cos(a) * 84} r={9 + 2 * g} fill={mixH("#8a4a2a", "#ffd36a", g)} stroke={INK} strokeWidth={3} />;
    })}
    <path d="M0,84 L0,112 M0,112 L-10,150 M0,112 L0,152 M0,112 L10,150" stroke="#e9c46a" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** dinding bata berlabel "khamr" (naik dari tanah) */
export const BrickWall: React.FC<{ x: number; y: number; w: number; h: number; p: number }> = ({ x, y, w, h, p }) => {
  if (p <= 0.01) return null;
  const hh = h * p;
  const rows = Math.ceil(hh / 36);
  return (
    <g>
      <clipPath id="wallClip"><rect x={x - w / 2} y={y - hh} width={w} height={hh} /></clipPath>
      <g clipPath="url(#wallClip)">
        <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#8a4a4a" />
        {new Array(Math.ceil(h / 36)).fill(0).map((_, r) => new Array(5).fill(0).map((__, c) => (
          <rect key={`${r}-${c}`} x={x - w / 2 + c * 60 - (r % 2) * 30} y={y - (r + 1) * 36} width={58} height={34} rx={3} fill={r % 3 ? "#a85a4e" : "#9a5046"} stroke={INK} strokeWidth={2.5} />
        )))}
      </g>
      <rect x={x - w / 2} y={y - hh} width={w} height={hh} fill="none" stroke={INK} strokeWidth={6} />
      {rows > 2 && <SChip x={x} y={y - hh / 2} text="khamr" bg="#d6b8ff" size={30} />}
    </g>
  );
};
/** depan masjid sederhana: dinding + bukaan pintu PERSEGI (bukan lengkung), atap pelepah; shaf bean di dalam */
export const MosqueFront: React.FC<{ x: number; y: number; s: number; t: number; L?: Light }> = ({ x, y, s, t, L = "golden" }) => {
  const wall = lit("#cf9a62", L), roof = lit("#7a8a3a", L);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <rect x={-260} y={-300} width={520} height={300} fill={wall} stroke={INK} strokeWidth={6} />
      <rect x={-200} y={-250} width={400} height={250} fill="#ffcf8a" stroke={INK} strokeWidth={5} />
      <rect x={-200} y={-250} width={400} height={250} fill="#ff9a4a" opacity={0.25 + 0.1 * Math.sin(t * 2)} />
      {[-120, 0, 120].map((bx, i) => <Bean key={i} x={bx} y={-10} s={0.5} L={L} t={t} seed={i * 2 + 4} hat="peci" still pose="chest" />)}
      <path d="M-290,-300 L290,-300 L260,-350 L-260,-350 Z" fill={roof} stroke={INK} strokeWidth={6} />
      {new Array(18).fill(0).map((_, i) => <path key={i} d={`M${-270 + i * 31},-300 l10,-44`} stroke={shd("#7a8a3a", L)} strokeWidth={4} />)}
    </g>
  );
};
/** jam dinding: 12 garis jam, dua jarum (tanpa dua titik) */
export const Clock: React.FC<{ x: number; y: number; r: number; spin: number; o?: number }> = ({ x, y, r, spin, o = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#fffaf0" stroke={INK} strokeWidth={7} />
    {new Array(12).fill(0).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <line key={i} x1={x + Math.sin(a) * r * 0.78} y1={y - Math.cos(a) * r * 0.78} x2={x + Math.sin(a) * r * 0.9} y2={y - Math.cos(a) * r * 0.9} stroke={INK} strokeWidth={4} strokeLinecap="round" />;
    })}
    <line x1={x} y1={y} x2={x + Math.sin(spin) * r * 0.7} y2={y - Math.cos(spin) * r * 0.7} stroke="#c0392b" strokeWidth={6} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + Math.sin(spin / 12 + 1) * r * 0.45} y2={y - Math.cos(spin / 12 + 1) * r * 0.45} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <circle cx={x} cy={y} r={7} fill={INK} />
  </g>
);
/** tirai panggung kiri-kanan; close 1 = tertutup */
export const Curtains: React.FC<{ close: number; t: number }> = ({ close, t }) => {
  if (close <= 0.005) return null;
  const w = 560 * close;
  const drape = (side: number) => {
    const x0 = side < 0 ? -20 : 1100, x1 = side < 0 ? -20 + w : 1100 - w;
    const folds = new Array(6).fill(0).map((_, i) => x0 + (x1 - x0) * ((i + 0.5) / 6));
    return (
      <g key={side}>
        <path d={`M${x0},0 L${x1},0 C${x1 + side * -10},700 ${x1 + side * 20},1300 ${x1 + side * -6},1920 L${x0},1920 Z`} fill="#8a1f3a" stroke={INK} strokeWidth={8} />
        {folds.map((fx, i) => <path key={i} d={`M${fx},0 C${fx + 14 * Math.sin(t + i)},640 ${fx - 14},1280 ${fx},1920`} stroke="#5e1428" strokeWidth={10} fill="none" opacity={0.7} />)}
      </g>
    );
  };
  return <SV>{drape(-1)}{drape(1)}</SV>;
};
/** peta gang Madinah tampak atas: blok rumah + gang bercabang melengkung; aliran ungu mengisi gang */
const ALLEYS = [
  "M540,640 C540,760 520,840 470,920 C420,1000 330,1040 230,1120 C170,1170 120,1230 80,1300",
  "M470,920 C560,980 660,1000 760,1060 C830,1100 880,1160 920,1240",
  "M540,700 C640,740 760,740 880,700",
  "M330,1040 C330,1120 360,1200 410,1290",
  "M760,1060 C720,1140 660,1210 600,1290",
];
export const AlleyMap: React.FC<{ t: number; at: number; o?: number }> = ({ t, at, o = 1 }) => {
  if (o <= 0.01) return null;
  const blocks = [[160, 700, 220, 170], [420, 760, 90, 110], [640, 800, 200, 190], [170, 900, 150, 120], [560, 1110, 150, 130], [760, 1150, 120, 110], [210, 1180, 120, 80], [880, 860, 120, 150]];
  return (
    <SV o={o}>
      <rect x={60} y={600} width={900} height={720} rx={40} fill="#e8cf9a" stroke={INK} strokeWidth={8} />
      {blocks.map(([bx, by, bw, bh], i) => (
        <g key={i}>
          <rect x={bx} y={by + 8} width={bw} height={bh} rx={14} fill="#9a6a3e" />
          <rect x={bx} y={by} width={bw} height={bh} rx={14} fill="#d39a5e" stroke={INK} strokeWidth={5} />
          <rect x={bx + 14} y={by + 12} width={bw - 28} height={bh - 26} rx={8} fill="#e6b47a" />
        </g>
      ))}
      {ALLEYS.map((d, i) => <path key={`a${i}`} d={d} stroke="#f6e6c0" strokeWidth={44} fill="none" strokeLinecap="round" />)}
      {ALLEYS.map((d, i) => {
        const p = ramp(t, at + i * 0.22, at + i * 0.22 + 1.3, (x) => x);
        return p > 0 ? <path key={`f${i}`} d={d} stroke={WINE} strokeWidth={26} fill="none" strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - p)} opacity={0.92} /> : null;
      })}
      <SChip x={510} y={1360} text="jalan-jalan Madinah" bg="#ffd6a0" size={30} />
    </SV>
  );
};

/** mushaf terbuka bercahaya (dari #69) */
export const MushafIcon: React.FC<{ x: number; y: number; s: number; o: number; glow?: number; t?: number }> = ({ x, y, s, o, glow = 0, t = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    {glow > 0.01 && <ellipse cx={0} cy={-20} rx={180} ry={120} fill="#ffe7a3" opacity={0.3 * glow} />}
    <path d="M0,-60 C-40,-80 -100,-80 -130,-60 L-130,40 C-100,20 -40,20 0,40 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <path d="M0,-60 C40,-80 100,-80 130,-60 L130,40 C100,20 40,20 0,40 Z" fill="#fff3dc" stroke={INK} strokeWidth={6} />
    {[-40, -20, 0].map((dy, i) => <path key={i} d={`M-110,${dy - 10} C-80,${dy - 24} -40,${dy - 24} -16,${dy - 10}`} stroke="#c9a24a" strokeWidth={4} fill="none" />)}
    {[-40, -20, 0].map((dy, i) => <path key={`r${i}`} d={`M16,${dy - 10} C40,${dy - 24} 80,${dy - 24} 110,${dy - 10}`} stroke="#c9a24a" strokeWidth={4} fill="none" />)}
    <path d="M-140,44 C-100,26 -40,26 0,48 C40,26 100,26 140,44 L140,60 C100,42 40,42 0,64 C-40,42 -100,42 -140,60 Z" fill="#2f7a5a" stroke={INK} strokeWidth={5} />
    {t > 0 && <path d={`M0,-60 C${30 * Math.cos(t * 5)},-78 ${80 * Math.cos(t * 5)},-76 ${120 * Math.cos(t * 5)},-58 L${120 * Math.cos(t * 5)},38 C${80 * Math.cos(t * 5)},20 ${30 * Math.cos(t * 5)},22 0,40 Z`} fill="#fffaf0" stroke={INK} strokeWidth={5} opacity={0.9} />}
  </g>
);
/** sinar cahaya lembut (pita, bukan halo) */
export const SoftRays: React.FC<{ x: number; y: number; o: number; t: number; n?: number; len?: number }> = ({ x, y, o, t, n = 9, len = 420 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    {new Array(n).fill(0).map((_, i) => {
      const a = -Math.PI / 2 + ((i - (n - 1) / 2) / n) * 1.9 + 0.03 * Math.sin(t + i);
      const w = 0.05;
      return <path key={i} d={`M${x},${y} L${x + Math.cos(a - w) * len},${y + Math.sin(a - w) * len} L${x + Math.cos(a + w) * len},${y + Math.sin(a + w) * len} Z`} fill="#fff1c8" opacity={0.22} />;
    })}
  </g>
);

/** balon ucapan (teks), ekor ke bawah */
export const Balloon: React.FC<{ x: number; y: number; text: string; o: number; s?: number; size?: number; flip?: boolean }> = ({ x, y, text, o, s = 1, size = 34, flip }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.55 + 50, h = size * 1.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={`M${flip ? 20 : -20},${h / 2 - 4} L${flip ? 46 : -46},${h / 2 + 34} L${flip ? -6 : 6},${h / 2 - 4} Z`} fill="#ffffff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#ffffff" stroke={INK} strokeWidth={5} />
      <rect x={-w / 2 + 10} y={h / 2 - 12} width={60} height={10} fill="#ffffff" />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={size} fill="#1a1020">{text}</text>
    </g>
  );
};

export const _U = [AMIRI, OUT, lerp, Palm, dark];
