// Ilustrasi #70 gelombang-internal (gaya toon 2D). Penampang laut berlapis: permukaan, lapisan hangat, BATAS lapisan (gelombang internal),
// lapisan dingin gelap, lereng dasar laut. ADAB: Nabi Muhammad ﷺ & Allah tidak digambar (cahaya hangat + chip; cahaya turun tanpa sosok).
// Tanpa salib (kapal layar: layar segitiga, tiang tidak menonjol, tanpa yard/boom), tanpa bintang bersudut, tanpa bentuk wajah
// (kapal selam & bola baja SATU jendela, gelembung acak tidak berpasangan, jejak kaki satu baris).
import React from "react";
import { random } from "remotion";
import { INK, mixH, dark, SKY, Light, Cloud } from "./toon";
import { cl, lerp } from "./util";
import { FREDOKA } from "./ill";

export const W = 1080;
const sech2 = (u: number) => { const c = Math.cosh(u); return 1 / (c * c); };

/** posisi permukaan laut */
export const surfAt = (x: number, t: number, y: number, a: number) => y + a * (0.6 * Math.sin(x / 55 + t * 2.6) + 0.3 * Math.sin(x / 23 - t * 3.7) + 0.2 * Math.sin(x / 140 + t));
/** posisi batas lapisan (gelombang internal): puncak soliter di xc + riak kecil */
export const interAt = (x: number, t: number, y: number, amp: number, xc: number, wW: number) =>
  y - amp * sech2((x - xc) / wW) - amp * 0.18 * sech2((x - xc + wW * 2.6) / (wW * 0.7)) + 8 * Math.sin(x / 47 + t * 1.6);

const pathOf = (f: (x: number) => number, x0 = -40, x1 = W + 40, step = 12) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += step) pts.push(`${x},${f(x).toFixed(1)}`);
  return pts;
};

export type OceanP = {
  t: number; id: string; surfY: number; interY: number; amp?: number; xc?: number; wW?: number; surfAmp?: number;
  warm?: number; dark?: number; slope?: number; crash?: number; gI?: number; gS?: number; sky?: Light | null; skyMix?: number; cloud?: number; snow?: number; bottom?: number;
};
/** penampang laut */
export const Ocean: React.FC<OceanP> = ({ t, id, surfY, interY, amp = 0, xc = 540, wW = 150, surfAmp = 10, warm = 1, dark: dk = 0, slope = 0, crash = 0, gI = 0, gS = 0, sky = "day", skyMix = 0, cloud = 0, snow = 1, bottom = 1920 }) => {
  const sp = pathOf((x) => surfAt(x, t, surfY, surfAmp));
  const ip = pathOf((x) => interAt(x, t, interY, amp, xc, wW));
  const S = sky ? SKY[sky] : null;
  const slopeTop = interY + 70;
  return (
    <svg width={1080} height={Math.max(1920, bottom)} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mixH("#3f9cc4", "#e7955a", 0.35 * warm)} />
          <stop offset="1" stopColor={mixH("#1f6a98", "#b9684a", 0.3 * warm)} />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#123a6e" />
          <stop offset="0.45" stopColor="#0a2146" />
          <stop offset="1" stopColor="#03081a" />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="0.35" stopColor="#01030c" stopOpacity={0.35} />
          <stop offset="1" stopColor="#000" stopOpacity={0.95} />
        </linearGradient>
        {S && (
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={S.top} />
            <stop offset="0.7" stopColor={S.mid} />
            <stop offset="1" stopColor={S.hor} />
          </linearGradient>
        )}
      </defs>
      {S && <rect x={0} y={0} width={W} height={surfY + 40} fill={`url(#${id}s)`} />}
      {S && skyMix > 0 && <rect x={0} y={0} width={W} height={surfY + 40} fill="#02040e" opacity={skyMix} />}
      {cloud > 0.01 && S && (
        <g opacity={cloud}>
          <Cloud x={260 + 14 * Math.sin(t * 0.3)} y={surfY - 120} s={0.55} L={sky as Light} seed="oc1" />
          <Cloud x={760 - 10 * Math.sin(t * 0.25)} y={surfY - 160} s={0.45} L={sky as Light} seed="oc2" />
        </g>
      )}
      {/* lapisan hangat (atas) */}
      <path d={`M-40,${bottom} L${sp.join(" L")} L${W + 40},${bottom} Z`} fill={`url(#${id}w)`} />
      {/* lapisan dingin (bawah) */}
      <path d={`M-40,${bottom} L${ip.join(" L")} L${W + 40},${bottom} Z`} fill={`url(#${id}c)`} />
      {/* garis batas = gelombang internal */}
      {gI > 0.01 && <path d={`M${ip.join(" L")}`} fill="none" stroke="#7fe6ff" strokeWidth={22} opacity={0.35 * gI} style={{ filter: "blur(10px)" }} />}
      <path d={`M${ip.join(" L")}`} fill="none" stroke={mixH("#5fb8d8", "#bff4ff", gI)} strokeWidth={5 + 3 * gI} opacity={0.75 + 0.25 * gI} />
      {/* lereng dasar laut (kanan) */}
      {slope > 0.01 && (
        <g opacity={slope}>
          <path d={`M520,${bottom} L640,${bottom - 120} L760,${slopeTop + 200} L860,${slopeTop + 110} L960,${slopeTop + 60} L1120,${slopeTop - 10} L1120,${bottom} Z`} fill="#2a2440" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M600,${bottom - 60} L700,${slopeTop + 260} M820,${slopeTop + 170} L900,${slopeTop + 120}`} stroke="#3c3458" strokeWidth={8} strokeLinecap="round" />
        </g>
      )}
      {/* pecahan gelombang menabrak lereng: satu gulungan + partikel acak */}
      {crash > 0.01 && (
        <g opacity={cl(crash * 1.4) * (1 - cl((crash - 0.75) * 4))}>
          <path d={`M${780},${slopeTop + 40} C ${800},${slopeTop - 120 * crash} ${900},${slopeTop - 160 * crash} ${940},${slopeTop - 60 * crash} C ${960},${slopeTop - 10} ${910},${slopeTop + 10} ${880},${slopeTop - 30 * crash}`}
            fill="none" stroke="#bff4ff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
          {new Array(18).fill(0).map((_, i) => {
            const a = random(`cr${i}`) * Math.PI, r = 40 + random(`crr${i}`) * 170 * crash;
            return <circle key={i} cx={880 + Math.cos(a) * r} cy={slopeTop - 30 - Math.sin(a) * r * 0.7} r={3 + random(`crs${i}`) * 7} fill="#cff6ff" opacity={0.7 * (1 - crash * 0.5)} />;
          })}
        </g>
      )}
      {/* garis permukaan */}
      {gS > 0.01 && <path d={`M${sp.join(" L")}`} fill="none" stroke="#ffffff" strokeWidth={24} opacity={0.35 * gS} style={{ filter: "blur(10px)" }} />}
      <path d={`M${sp.join(" L")}`} fill="none" stroke={INK} strokeWidth={6} />
      <path d={`M${sp.join(" L")}`} fill="none" stroke="#e6fbff" strokeWidth={3} opacity={0.8} transform="translate(0 6)" />
      {/* kegelapan bertambah ke dalam */}
      <rect x={0} y={surfY} width={W} height={bottom - surfY} fill={`url(#${id}d)`} opacity={0.35 + 0.65 * dk} />
      {/* salju laut (titik acak, tidak berpasangan) */}
      {snow > 0 && new Array(46).fill(0).map((_, i) => {
        const x = (random(`sn${i}`) * W + t * 6 * (random(`snv${i}`) - 0.5)) % W;
        const y = surfY + 60 + ((random(`sny${i}`) * (bottom - surfY - 60) + t * (8 + 10 * random(`snw${i}`))) % (bottom - surfY - 60));
        return <circle key={i} cx={x} cy={y} r={1.5 + random(`snr${i}`) * 2.5} fill="#cfe9ff" opacity={snow * (0.18 + 0.3 * random(`sno${i}`))} />;
      })}
    </svg>
  );
};

/** gelembung naik satu baris (acak, tidak berpasangan) */
export const Bubbles: React.FC<{ t: number; x: number; y: number; h: number; o: number; n?: number; seed?: string; spread?: number }> = ({ t, x, y, h, o, n = 9, seed = "b", spread = 26 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    {new Array(n).fill(0).map((_, i) => {
      const ph = ((t * (0.35 + 0.2 * random(`${seed}v${i}`)) + random(`${seed}p${i}`)) % 1);
      const bx = x + Math.sin(t * 3 + i * 1.7) * spread * random(`${seed}x${i}`) + (random(`${seed}o${i}`) - 0.5) * spread;
      const r = 4 + random(`${seed}r${i}`) * 9 * (0.6 + ph);
      return <circle key={i} cx={bx} cy={y - ph * h} r={r} fill="none" stroke="#e6fbff" strokeWidth={3} opacity={(1 - ph) * 0.9} />;
    })}
  </g>
);

/** kapal selam: SATU jendela bulat, lampu sorot ke depan */
export const Sub: React.FC<{ x: number; y: number; s: number; t: number; beam?: number; bx?: number; by?: number; flip?: boolean }> = ({ x, y, s, t, beam = 0, bx = 400, by = 80, flip }) => {
  const bob = 6 * Math.sin(t * 1.4);
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`} strokeLinejoin="round" strokeLinecap="round">
      {beam > 0.01 && (
        <g opacity={beam}>
          <defs><linearGradient id="subBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6c8" stopOpacity={0.75} /><stop offset="1" stopColor="#fff6c8" stopOpacity={0} /></linearGradient></defs>
          <path d={`M150,0 L${150 + bx},${by - 150} L${150 + bx},${by + 150} Z`} fill="url(#subBeam)" />
        </g>
      )}
      <path d="M-150,-6 L-205,-48 L-205,40 L-150,6 Z" fill="#d9a032" stroke={INK} strokeWidth={6} />
      <rect x={-170} y={-50} width={330} height={100} rx={50} fill="#f2c14e" stroke={INK} strokeWidth={7} />
      <path d="M-150,20 C-60,38 60,38 150,20" stroke="#c98d28" strokeWidth={10} fill="none" />
      <path d="M-46,-50 L-36,-96 L34,-96 L44,-50 Z" fill="#e5b03e" stroke={INK} strokeWidth={6} />
      <circle cx={88} cy={-4} r={20} fill="#9fdcff" stroke={INK} strokeWidth={6} />
      <path d="M78,-12 C82,-18 90,-19 95,-15" stroke="#ffffff" strokeWidth={4} fill="none" />
      <rect x={150} y={-14} width={16} height={28} rx={5} fill="#fff6c8" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** kapal layar kayu (1893): lambung + tiang + DUA layar segitiga, tanpa yard/boom, tiang tidak menonjol di atas layar */
export const SailShip: React.FC<{ x: number; y: number; s: number; t: number; rock?: number }> = ({ x, y, s, t, rock = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rock * 2.2 * Math.sin(t * 1.3)}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M6,-40 L6,-330" stroke={INK} strokeWidth={14} />
    <path d="M6,-40 L6,-330" stroke="#8a5a32" strokeWidth={7} />
    <path d="M14,-322 L14,-70 L190,-70 Z" fill="#f3ead6" stroke={INK} strokeWidth={6} />
    <path d="M-2,-300 L-2,-80 L-150,-80 Z" fill="#e9dcc0" stroke={INK} strokeWidth={6} />
    <path d="M-210,-46 L230,-46 L180,30 L-170,30 Z" fill="#7a4a2a" stroke={INK} strokeWidth={7} />
    <path d="M-196,-22 L216,-22" stroke="#5a3418" strokeWidth={6} />
  </g>
);

/** bola baja (batisfer): SATU jendela bulat; tergantung kabel dari atas */
export const Sphere: React.FC<{ x: number; y: number; s: number; t: number; cableTop: number; light?: number }> = ({ x, y, s, t, cableTop, light = 0 }) => {
  const sway = 4 * Math.sin(t * 1.1);
  return (
    <g>
      <path d={`M${x},${cableTop} L${x + sway},${y - 66 * s}`} stroke={INK} strokeWidth={6} />
      <path d={`M${x},${cableTop} L${x + sway},${y - 66 * s}`} stroke="#c9ced8" strokeWidth={2.5} />
      <g transform={`translate(${x + sway} ${y}) scale(${s})`} strokeLinejoin="round">
        {light > 0.01 && <circle cx={20} cy={14} r={120} fill="#fff1c0" opacity={0.25 * light} style={{ filter: "blur(18px)" }} />}
        <path d="M-22,-62 L22,-62 L28,-48 L-28,-48 Z" fill="#5a6476" stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={0} r={56} fill="#7d899c" stroke={INK} strokeWidth={7} />
        <path d="M-40,-24 C-30,-42 -10,-50 8,-50" stroke="#a9b4c4" strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={18} cy={14} r={19} fill={mixH("#2a4a6a", "#fff1c0", light)} stroke={INK} strokeWidth={6} />
      </g>
    </g>
  );
};

/** kapal tongkang kecil di permukaan (penurun batisfer): tiang tegak + kabel, tanpa lengan silang */
export const Barge: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y + 4 * Math.sin(t * 1.3)}) scale(${s})`} strokeLinejoin="round">
    <path d="M-170,-30 L170,-30 L140,24 L-140,24 Z" fill="#8a5a3a" stroke={INK} strokeWidth={6} />
    <rect x={-120} y={-74} width={110} height={44} rx={6} fill="#e9dcc0" stroke={INK} strokeWidth={5} />
    <path d="M60,-30 L60,-150 C60,-170 80,-176 96,-160" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M60,-30 L60,-150 C60,-170 80,-176 96,-160" stroke="#c98a42" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** gurun: bukit pasir berlapis */
export const Desert: React.FC<{ t: number; y: number; L: Light; bottom?: number }> = ({ t, y, L, bottom = 1920 }) => {
  const sand = L === "golden" ? "#e7b06a" : L === "maghrib" ? "#d99068" : "#e9c07a";
  const d = (yy: number, a: number, k: number, s: number) => {
    const pts: string[] = [];
    for (let x = -40; x <= 1120; x += 24) pts.push(`${x},${(yy + a * Math.sin(x / k + s) + a * 0.4 * Math.sin(x / (k * 0.37) + s * 2)).toFixed(1)}`);
    return `M-40,${bottom} L${pts.join(" L")} L1120,${bottom} Z`;
  };
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <path d={d(y - 40, 26, 180, 1.2)} fill={dark(sand, 0.78)} stroke={INK} strokeWidth={4} />
      <path d={d(y + 30, 30, 240, 2.6)} fill={dark(sand, 0.9)} stroke={INK} strokeWidth={5} />
      <path d={d(y + 120, 22, 300, 0.4)} fill={sand} stroke={INK} strokeWidth={5} />
      {new Array(10).fill(0).map((_, i) => (
        <path key={i} d={`M${random(`hz${i}`) * 1080},${y + 160 + random(`hy${i}`) * 300} q 30,-8 60,0`} stroke={dark(sand, 0.8)} strokeWidth={4} fill="none" opacity={0.6 + 0.2 * Math.sin(t + i)} />
      ))}
    </svg>
  );
};

/** jejak unta satu baris menuju cakrawala (oval tunggal berselang, tidak berpasangan) */
export const Prints: React.FC<{ p: number; x0: number; y0: number; x1: number; y1: number; n?: number }> = ({ p, x0, y0, x1, y1, n = 14 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    {new Array(n).fill(0).map((_, i) => {
      const u = i / (n - 1);
      if (u > p) return null;
      const x = lerp(x0, x1, u) + (i % 2 ? 16 : -16) * (1 - u), y = lerp(y0, y1, u), s = lerp(1, 0.35, u);
      return <ellipse key={i} cx={x} cy={y} rx={16 * s} ry={9 * s} fill="#a0703e" opacity={0.85} />;
    })}
  </svg>
);

/** tanda tanya besar bergaya tinta */
export const QMark: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => o <= 0.01 ? null : (
  <div style={{ position: "absolute", left: x - 150, top: y - 150, width: 300, height: 300, display: "flex", alignItems: "center", justifyContent: "center", opacity: o, scale: String(s),
    fontFamily: FREDOKA, fontWeight: 700, fontSize: 260, color: "#FFD23A", textShadow: "0 0 30px rgba(255,210,58,0.6), 0 10px 0 #0b0a0c" }}>?</div>
);
