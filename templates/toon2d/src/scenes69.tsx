// Ilustrasi #69 iman-lebih-tua (koordinat LAYAR 1080×1920, tanah ±1150). Tiap kalimat punya gambar.
// ADAB: Nabi Ibrahim TIDAK digambar (tenda + cahaya + chip), Nabi Muhammad ﷺ tidak digambar (titik di garis waktu), Allah tidak digambar.
// Berhala = tiang batu polos TANPA wajah. Huruf musnad asli TIDAK digambar (goresan abstrak tanpa X/+).
// Rambu: tanpa salib/plus, tanpa bintang 4/6 (bintang = lingkaran), tanpa halo/mata/wajah (tanpa dua titik, pintu/jendela melengkung, retak melengkung),
// rumah tanpa jendela, Ka'bah tanpa pintu. Manusia = bean tanpa wajah.
import React from "react";
import { random } from "remotion";
import { INK, mixH, dark, lit, shd, House, Bean, Light, Palm } from "./toon";
import { ramp, cl, lerp } from "./util";
import { Glow, Beam } from "./scenes68";

export const groundPath = (y0: number, amp: number, seed: number, x0 = -100, x1 = 1180) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 30) pts.push(`${x},${(y0 + amp * Math.sin(x / 230 + seed) + amp * 0.5 * Math.sin(x / 83 + seed * 2)).toFixed(1)}`);
  return `M${x0},1920 L${pts.join(" L")} L${x1},1920 Z`;
};
const SV: React.FC<{ children: React.ReactNode; o?: number; tf?: string }> = ({ children, o = 1, tf }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", opacity: o }}>
    <g transform={tf}>{children}</g>
  </svg>
);

// ======================= Ka'bah (tanpa pintu) =======================
export const Kaaba: React.FC<{ x: number; y: number; s: number; L: Light; glow?: number }> = ({ x, y, s, L, glow = 0 }) => {
  const fr = L === "night" ? "#121118" : "#1d1b24", sd = "#0c0b10", tp = "#2a2833";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {glow > 0.01 && <ellipse cx={20} cy={-120} rx={260} ry={200} fill="#ffe7a3" opacity={0.22 * glow} style={{ filter: "blur(18px)" }} />}
      <ellipse cx={30} cy={6} rx={190} ry={22} fill="rgba(18,12,40,0.3)" />
      <path d="M-120,0 L-120,-230 L80,-230 L80,0 Z" fill={fr} stroke={INK} strokeWidth={6} />
      <path d="M80,0 L80,-230 L150,-262 L150,-26 Z" fill={sd} stroke={INK} strokeWidth={6} />
      <path d="M-120,-230 L-50,-262 L150,-262 L80,-230 Z" fill={tp} stroke={INK} strokeWidth={6} />
      {/* sabuk kaligrafi emas (garis polos) */}
      <path d="M-120,-172 L80,-172 L150,-202" stroke="#e9c46a" strokeWidth={16} fill="none" />
      <path d="M-120,-172 L80,-172 L150,-202" stroke="#b8902e" strokeWidth={4} fill="none" strokeDasharray="22 10" />
    </g>
  );
};

/** rumah tanpa jendela & tanpa pintu lengkung */
const Hut: React.FC<{ x: number; y: number; w: number; h: number; L: Light; wall?: string }> = ({ x, y, w, h, L, wall = "#d9a56e" }) => (
  <House x={x} y={y} w={w} h={h} L={L} wall={wall} win={0} door={false} ink={4} />
);

// ======================= lembah Mekkah pra-Islam =======================
export const MakkahValley: React.FC<{ t: number; L: Light; kx?: number; ky?: number; ks?: number; glow?: number; houses?: boolean }> = ({ t, L, kx = 540, ky = 1130, ks = 0.7, glow = 0, houses = true }) => {
  const hill = (c: string) => lit(c, L);
  return (
    <SV>
      <path d={groundPath(1010, 60, 1.2)} fill={hill("#a0704e")} stroke={INK} strokeWidth={4} opacity={0.9} />
      <path d={groundPath(1060, 40, 3.1)} fill={hill("#b88258")} stroke={INK} strokeWidth={4} />
      {houses && [[-30, 1100, 120, 110], [100, 1110, 140, 130], [760, 1105, 130, 120], [890, 1112, 150, 100], [250, 1108, 100, 90], [640, 1110, 90, 80]].map(([x, y, w, h], i) => (
        <Hut key={i} x={x} y={y} w={w} h={h} L={L} wall={i % 2 ? "#c9926a" : "#d9a878"} />
      ))}
      <path d={groundPath(1135, 6, 5)} fill={hill("#caa070")} stroke={INK} strokeWidth={5} />
      <Kaaba x={kx} y={ky} s={ks} L={L} glow={glow} />
      <Palm x={60} y={1200} s={0.55} L={L} t={t} seed={2} />
      <Palm x={1010} y={1210} s={0.6} L={L} t={t} seed={5} lean={-0.2} />
    </SV>
  );
};

// ======================= kalender "1.400 tahun lalu" =======================
export const Calendar: React.FC<{ t: number; o: number; flip: number }> = ({ t, o, flip }) => {
  if (o <= 0.01) return null;
  const sh = Math.sin(t * 1.3) * 2;
  return (
    <SV o={o} tf={`translate(540 800) rotate(${-4 + sh})`}>
      <rect x={-190} y={-200} width={380} height={330} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={7} />
      <rect x={-190} y={-200} width={380} height={86} rx={26} fill="#e0563f" stroke={INK} strokeWidth={7} />
      <rect x={-190} y={-140} width={380} height={26} fill="#e0563f" />
      {[-110, 0, 110].map((x, i) => <rect key={i} x={x - 9} y={-226} width={18} height={50} rx={9} fill="#2a2833" stroke={INK} strokeWidth={4} />)}
      <text x={0} y={-130} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill="#fff">tahun lalu</text>
      <text x={0} y={40} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={128} fill="#1a1020" opacity={0.2 + 0.8 * flip}>1.400</text>
    </SV>
  );
};

// ======================= batu berpahat (Jabal Dabub) =======================
const ROCK = "M-330,170 L-350,40 L-310,-120 L-230,-210 L-60,-250 L120,-238 L270,-190 L345,-70 L350,80 L310,180 Z";
/** goresan abstrak (bukan huruf musnad asli): batang tegak, garis miring satu arah, gelombang, zigzag ^ */
const carveRows = () => {
  const rows: string[][] = [];
  for (let r = 0; r < 3; r++) {
    const ds: string[] = [];
    let x = -240;
    const y = -120 + r * 105;
    let i = 0;
    while (x < 230) {
      const k = random(`cv${r}_${i}`);
      const h = 44 + random(`ch${r}_${i}`) * 26;
      if (k < 0.4) ds.push(`M${x},${y} L${x},${y + h}`);
      else if (k < 0.6) ds.push(`M${x - 8},${y + h} L${x + 12},${y}`);
      else if (k < 0.8) ds.push(`M${x - 14},${y + h * 0.5} q9,-16 18,0 q9,16 18,0`);
      else ds.push(`M${x - 12},${y + h} L${x},${y + h * 0.35} L${x + 12},${y + h}`);
      x += 34 + random(`cx${r}_${i}`) * 16; i++;
    }
    rows.push(ds);
  }
  return rows;
};
const ROWS = carveRows();
export const Stone: React.FC<{ t?: number; cx: number; cy: number; s: number; spot: number; spotX: number; carve: number; glow: number; L?: Light; night?: number }> = ({
  cx, cy, s, spot, spotX, carve, glow, L = "golden", night = 0,
}) => {
  const base = mixH(lit("#9a8a78", L), "#1b1830", night * 0.75), side = mixH(shd("#9a8a78", L), "#0e0c1c", night * 0.75);
  const litC = lit("#c8b49a", "day");
  const rows = (col: string, wdt: number, o: number) => (
    <g opacity={o} stroke={col} strokeWidth={wdt} strokeLinecap="round" fill="none">
      {ROWS.map((ds, r) => ds.map((d, i) => <path key={`${r}-${i}`} d={d} opacity={cl(carve * 3 - (i / ds.length) * 1.5 - r * 0.3)} />))}
    </g>
  );
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} strokeLinejoin="round">
      <defs>
        <clipPath id="rockclip"><path d={ROCK} /></clipPath>
        <clipPath id="spotclip"><ellipse cx={spotX} cy={-20} rx={230} ry={200} /></clipPath>
      </defs>
      <ellipse cx={0} cy={180} rx={380} ry={34} fill="rgba(10,8,24,0.45)" />
      <path d={ROCK} fill={base} stroke={INK} strokeWidth={8} />
      <path d="M120,-238 L270,-190 L345,-70 L350,80 L310,180 L170,180 L210,40 L190,-120 Z" fill={side} opacity={0.85} />
      <path d="M-300,120 L-120,150 M140,-200 L220,-120 M-200,-180 L-150,-120" stroke={dark(base, 0.7)} strokeWidth={4} fill="none" />
      {rows(dark(base, 0.55), 9, 1)}
      {/* sorot senter: batu terang di dalam lingkaran cahaya */}
      {spot > 0.01 && (
        <g clipPath="url(#rockclip)" opacity={spot}>
          <g clipPath="url(#spotclip)">
            <path d={ROCK} fill={litC} />
            {rows("#6a5640", 9, 1)}
          </g>
        </g>
      )}
      {/* goresan menyala emas */}
      {glow > 0.01 && (
        <g style={{ filter: "drop-shadow(0 0 10px #ffd36a)" }}>{rows("#ffd36a", 8, glow)}</g>
      )}
      <path d={ROCK} fill="none" stroke={INK} strokeWidth={8} />
    </g>
  );
};

/** tangan + senter dari kiri bawah, sorot ke batu */
export const Torch: React.FC<{ o: number; ax: number; ay: number; tx: number; ty: number }> = ({ o, ax, ay, tx, ty }) => {
  if (o <= 0.01) return null;
  const ang = (Math.atan2(ty - ay, tx - ax) * 180) / Math.PI;
  const len = Math.hypot(tx - ax, ty - ay);
  return (
    <SV o={o}>
      <defs>
        <linearGradient id="cone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3c8" stopOpacity={0.55} /><stop offset="1" stopColor="#fff3c8" stopOpacity={0.06} /></linearGradient>
      </defs>
      <g transform={`translate(${ax} ${ay}) rotate(${ang})`}>
        <path d={`M40,-16 L${len},-200 L${len},200 L40,16 Z`} fill="url(#cone)" />
        {/* lengan baju + tangan (titik tinta) + senter */}
        <path d="M-260,-40 L-60,-36 L-60,36 L-260,40 Z" fill="#4a5aa8" stroke={INK} strokeWidth={6} />
        <circle cx={-44} cy={0} r={26} fill="#c98c5e" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={-15} width={70} height={30} rx={6} fill="#3a3a44" stroke={INK} strokeWidth={5} />
        <path d="M30,-22 L50,-26 L50,26 L30,22 Z" fill="#9aa0b0" stroke={INK} strokeWidth={5} />
      </g>
    </SV>
  );
};

// ======================= gunung Yaman =======================
export const Mountains: React.FC<{ L: Light; z: number; children?: React.ReactNode }> = ({ L, z, children }) => {
  // titik fokus puncak (540, 760)
  const tf = `translate(540 760) scale(${z}) translate(-540 -760)`;
  return (
    <SV tf={tf}>
      <path d="M-200,1300 L120,840 L300,980 L540,700 L760,960 L960,820 L1300,1300 Z" fill={lit("#8a6a5a", L)} stroke={INK} strokeWidth={6} />
      <path d="M540,700 L760,960 L960,820 L1300,1300 L620,1300 L600,900 Z" fill={shd("#8a6a5a", L)} opacity={0.8} />
      <path d="M-200,1400 L200,1060 L420,1180 L700,1040 L1000,1180 L1300,1080 L1300,1920 L-200,1920 Z" fill={lit("#a07a5e", L)} stroke={INK} strokeWidth={6} />
      <path d={groundPath(1240, 20, 4)} fill={lit("#b88a62", L)} stroke={INK} strokeWidth={6} />
      {[[180, 1230], [880, 1250], [420, 1260]].map(([x, y], i) => (
        <path key={i} d={`M${x - 40},${y} C${x - 40},${y - 36} ${x + 20},${y - 44} ${x + 44},${y - 10} C${x + 50},${y + 8} ${x - 20},${y + 10} ${x - 40},${y} Z`} fill={lit("#9c8a74", L)} stroke={INK} strokeWidth={4} />
      ))}
      {children}
    </SV>
  );
};

// ======================= peta Jazirah Arab =======================
const P = (lon: number, lat: number) => `${((lon - 32) * 20).toFixed(1)},${((32 - lat) * 20).toFixed(1)}`;
const ARABIA = [[34.9, 29.5], [35.0, 28.0], [36.5, 26.0], [37.8, 24.3], [38.8, 22.6], [39.2, 21.4], [40.5, 19.6], [41.6, 17.8], [42.6, 16.2], [42.9, 14.6], [43.4, 12.7],
  [45.0, 12.8], [48.0, 14.0], [50.5, 15.0], [52.2, 15.8], [54.0, 16.9], [55.5, 17.8], [57.0, 18.9], [57.8, 19.8], [58.6, 20.5], [59.8, 22.5], [58.5, 23.6],
  [56.4, 24.9], [56.3, 26.3], [55.5, 25.4], [54.5, 24.2], [53.0, 24.1], [51.6, 24.3], [51.6, 25.8], [51.0, 24.9], [50.2, 25.8], [49.5, 27.0], [48.5, 28.3],
  [47.9, 29.9], [48.6, 30.3], [48.9, 32], [34.6, 32], [34.2, 31.2]];
const AFRICA = [[32, 32], [32.4, 31.2], [32.6, 30.0], [33.4, 28.4], [34.4, 26.4], [35.6, 23.9], [37.3, 21.0], [38.5, 18.0], [39.7, 15.5], [41.5, 13.8], [43.2, 11.6], [44.5, 10.4], [32, 10]];
const IRAN = [[49.6, 32], [50.2, 30.0], [51.6, 27.8], [54.0, 26.6], [56.6, 27.1], [58.0, 25.8], [61.6, 25.2], [62, 32]];
const poly = (pts: number[][]) => "M" + pts.map(([a, b]) => P(a, b)).join(" L") + " Z";
export const YEMEN_PIN = [44.7, 13.7] as const;
export const MECCA_PIN = [39.8, 21.4] as const;
export const ArabiaMap: React.FC<{ t: number; x: number; y: number; s: number; o: number; pin: number; pinAt: readonly [number, number]; label: string }> = ({ t, x, y, s, o, pin, pinAt, label }) => {
  if (o <= 0.01) return null;
  const [px, py] = P(pinAt[0], pinAt[1]).split(",").map(Number);
  const drop = lerp(-120, 0, ramp(pin, 0, 0.6));
  return (
    <SV o={o} tf={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-20} y={-20} width={640} height={480} rx={34} fill="#3d7fc0" stroke={INK} strokeWidth={8} />
      <defs><clipPath id="mapclip"><rect x={-16} y={-16} width={632} height={472} rx={30} /></clipPath></defs>
      <g clipPath="url(#mapclip)">
        <path d={poly(AFRICA)} fill="#d9b27a" stroke={INK} strokeWidth={4} />
        <path d={poly(IRAN)} fill="#d9b27a" stroke={INK} strokeWidth={4} />
        <path d={poly(ARABIA)} fill="#f0c98a" stroke={INK} strokeWidth={5} />
        {new Array(10).fill(0).map((_, i) => (
          <path key={i} d={`M${60 + random(`mw${i}`) * 520},${40 + random(`mh${i}`) * 380} q10,-8 20,0 q10,8 20,0`} stroke="#9fd0f4" strokeWidth={3} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 2 + i)} />
        ))}
      </g>
      {pin > 0.01 && (
        <g transform={`translate(${px} ${py + drop})`} opacity={ramp(pin, 0, 0.2)}>
          <circle cx={0} cy={0} r={34 + 10 * Math.sin(t * 4)} fill="#ff5a4a" opacity={0.25} />
          <path d="M0,0 C-26,-34 -30,-58 0,-74 C30,-58 26,-34 0,0 Z" fill="#ff5a4a" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-50} r={11} fill="#fffaf0" stroke={INK} strokeWidth={3} />
          <g transform="translate(0 -90)">
            <rect x={-label.length * 11 - 18} y={-38} width={label.length * 22 + 36} height={48} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={5} />
            <text x={0} y={-5} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={32} fill="#1a1020">{label}</text>
          </g>
        </g>
      )}
    </SV>
  );
};

// ======================= langit berlapis (doa "Tuhan langit") =======================
export const SkyLayers: React.FC<{ t: number; o: number; beam: number }> = ({ t, o, beam }) => {
  if (o <= 0.01) return null;
  return (
    <SV o={o}>
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 260 + i * 150, sh = Math.sin(t * 0.6 + i) * 20;
        return <path key={i} d={`M-100,${y} Q270,${y - 60 + sh} 540,${y} T1180,${y} L1180,${y + 160} L-100,${y + 160} Z`} fill={mixH("#2c5aa8", "#a8d4f8", i / 4)} opacity={0.5} />;
      })}
      <Beam x={540} y1={1060} w={300} o={beam} p={beam} id="sk6" c="#fff1c8" />
      <Glow x={540} y={1000} r={260} o={beam * 0.8} id="sk6g" c="#ffe7a3" />
    </SV>
  );
};

// ======================= berhala = tiang batu polos =======================
export const Pillars: React.FC<{ xs: number[]; y: number; L: Light; fall: number; crack: number; o?: number }> = ({ xs, y, L, fall, crack, o = 1 }) => (
  <g opacity={o}>
    {xs.map((x, i) => {
      const f = cl(fall * 1.4 - i * 0.2);
      const dir = i % 2 ? 1 : -1;
      const rot = dir * 80 * f * f, dy = 30 * f;
      const h = 230 + (i % 2) * 40;
      return (
        <g key={i} transform={`translate(${x} ${y + dy}) rotate(${rot})`} opacity={1 - 0.6 * f} strokeLinejoin="round">
          <rect x={-58} y={-24} width={116} height={24} rx={4} fill={shd("#8a8a92", L)} stroke={INK} strokeWidth={5} />
          <path d={`M-40,-24 L-40,${-24 - h} Q0,${-44 - h} 40,${-24 - h} L40,-24 Z`} fill={lit("#9a98a2", L)} stroke={INK} strokeWidth={5} />
          <path d={`M14,-24 L14,${-30 - h} Q30,${-34 - h} 40,${-24 - h} L40,-24 Z`} fill={shd("#9a98a2", L)} opacity={0.8} />
          {crack > 0.01 && <path d={`M-30,${-24 - h * 0.7} L-8,${-24 - h * 0.55} L-22,${-24 - h * 0.35} L4,${-24 - h * 0.18}`} stroke={INK} strokeWidth={4} fill="none" opacity={crack} />}
        </g>
      );
    })}
  </g>
);

/** piring daging (sembelihan untuk berhala) */
export const Plate: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o} strokeLinejoin="round">
    <rect x={-80} y={0} width={160} height={70} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={96} ry={22} fill="#e8e0d0" stroke={INK} strokeWidth={5} />
    <path d="M-50,-6 C-50,-40 40,-44 52,-12 C56,4 -46,8 -50,-6 Z" fill="#b8503a" stroke={INK} strokeWidth={5} />
    <path d="M-20,-24 C0,-30 20,-28 30,-20" stroke="#f0c0a8" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

// ======================= tenda Nabi Ibrahim (penanda; beliau TIDAK digambar) =======================
export const Tent: React.FC<{ x: number; y: number; s: number; L: Light; light: number; t: number }> = ({ x, y, s, L, light, t }) => {
  const cloth = lit("#3a2e2a", L), clothS = shd("#3a2e2a", L);
  const fl = 0.9 + 0.1 * Math.sin(t * 5) * Math.sin(t * 3.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <Glow x={0} y={-90} r={330} o={light * 0.9 * fl} id={`tg${x}`} c="#ffd890" />
      <ellipse cx={0} cy={6} rx={300} ry={26} fill="rgba(18,12,40,0.35)" />
      {/* tenda panjang Badui: atap tiga puncak, sisi miring */}
      <path d="M-280,0 L-240,-150 L-140,-190 L0,-160 L140,-190 L240,-150 L280,0 Z" fill={cloth} stroke={INK} strokeWidth={6} />
      <path d="M140,-190 L240,-150 L280,0 L150,0 Z" fill={clothS} />
      <path d="M-230,-120 L230,-120" stroke={mixH(cloth, "#c8a878", 0.35)} strokeWidth={5} />
      {/* bukaan depan bercahaya (persegi, tanpa lengkung) */}
      <path d="M-70,0 L-70,-120 L70,-120 L70,0 Z" fill={mixH("#2a1f2a", "#ffd890", light * fl)} stroke={INK} strokeWidth={5} />
      {/* tali pasak */}
      <path d="M-280,0 L-330,30 M280,0 L330,30" stroke={INK} strokeWidth={3} />
    </g>
  );
};

/** mushaf terbuka */
export const MushafIcon: React.FC<{ x: number; y: number; s: number; o: number; glow?: number }> = ({ x, y, s, o, glow = 0 }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    {glow > 0.01 && <ellipse cx={0} cy={-20} rx={170} ry={110} fill="#ffe7a3" opacity={0.3 * glow} style={{ filter: "blur(14px)" }} />}
    <path d="M0,-60 C-40,-80 -100,-80 -130,-60 L-130,40 C-100,20 -40,20 0,40 Z" fill="#fffaf0" stroke={INK} strokeWidth={6} />
    <path d="M0,-60 C40,-80 100,-80 130,-60 L130,40 C100,20 40,20 0,40 Z" fill="#fff3dc" stroke={INK} strokeWidth={6} />
    {[-40, -20, 0].map((dy, i) => <path key={i} d={`M-110,${dy - 10} C-80,${dy - 24} -40,${dy - 24} -16,${dy - 10}`} stroke="#c9a24a" strokeWidth={4} fill="none" />)}
    {[-40, -20, 0].map((dy, i) => <path key={`r${i}`} d={`M16,${dy - 10} C40,${dy - 24} 80,${dy - 24} 110,${dy - 10}`} stroke="#c9a24a" strokeWidth={4} fill="none" />)}
    <path d="M-140,44 C-100,26 -40,26 0,48 C40,26 100,26 140,44 L140,60 C100,42 40,42 0,64 C-40,42 -100,42 -140,60 Z" fill="#2f7a5a" stroke={INK} strokeWidth={5} />
  </g>
);

/** kitab tertutup berlabel (Taurat/Injil), tanpa simbol */
export const Book: React.FC<{ x: number; y: number; s: number; o: number; color: string }> = ({ x, y, s, o, color }) => o <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round">
    <rect x={-50} y={-66} width={100} height={124} rx={8} fill={color} stroke={INK} strokeWidth={6} />
    <rect x={-50} y={-66} width={18} height={124} fill={dark(color, 0.7)} stroke={INK} strokeWidth={5} />
    <path d="M-32,58 L50,58" stroke="#fffaf0" strokeWidth={6} />
  </g>
);

// ======================= jalan lurus (hanif) =======================
export const StraightRoad: React.FC<{ t: number; o: number; sun: number; walk: number }> = ({ t, o, sun, walk }) => {
  if (o <= 0.01) return null;
  const hy = 1010;
  return (
    <SV o={o}>
      <circle cx={540} cy={hy - 10 - 120 * sun} r={90} fill="#ffd36a" opacity={0.3 + 0.7 * sun} />
      <Glow x={540} y={hy - 10 - 120 * sun} r={420} o={sun} id="sun16" c="#ffcf8a" />
      <path d={groundPath(hy, 4, 2)} fill="#c9925a" stroke={INK} strokeWidth={5} />
      <path d={`M500,${hy} L580,${hy} L860,1920 L220,1920 Z`} fill={mixH("#e8c890", "#fff1c8", sun)} stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const k = ((i + t * 0.6) % 6) / 6, y0 = hy + 20 + k * k * 900, y1 = y0 + 20 + k * 80;
        return <path key={i} d={`M540,${y0} L540,${y1}`} stroke="#fffaf0" strokeWidth={4 + k * 14} strokeLinecap="round" opacity={0.85} />;
      })}
      <Bean x={540} y={lerp(1330, 1190, walk)} s={lerp(0.5, 0.34, walk)} L="golden" pose="walk" t={t} seed={3} hat="peci" robe="#5a7ab8" />
    </SV>
  );
};

export { Bean, Palm, House, Hut };
