// Ilustrasi #68 jangan-bersedih (koordinat LAYAR 1080×1920, tanah ±1150). Tiap kalimat punya gambar.
// ADAB KETAT: tidak digambar — ibu Nabi Musa (hanya rumah berlampu), bayi/Nabi Musa (keranjang TERTUTUP), Maryam (hanya pohon kurma),
// Nabi ﷺ & Abu Bakar (di gua hanya dua cahaya kecil), malaikat (hanya cahaya turun), musuh (hanya obor & jejak kaki).
// Rambu: bintang = lingkaran, tanpa salib/plus, tanpa halo/mata, tanpa panah. Tokoh penonton = bean pria berpeci tanpa wajah.
import React from "react";
import { random } from "remotion";
import { INK, mixH, dark, House, Palm, Bean, Heart, Light } from "./toon";
import { ramp, win, pulse, cl, lerp } from "./util";

export const GY = 1150;
export const gy = (x: number, a = 14, seed = 0) => GY + a * Math.sin(x / 230 + seed) + a * 0.5 * Math.sin(x / 83 + seed * 2);
const groundPath = (y0: number, amp: number, seed: number, x0 = -100, x1 = 1180) => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 30) pts.push(`${x},${(y0 + amp * Math.sin(x / 230 + seed) + amp * 0.5 * Math.sin(x / 83 + seed * 2)).toFixed(1)}`);
  return `M${x0},1920 L${pts.join(" L")} L${x1},1920 Z`;
};

/** cahaya lembut (lingkaran bergradasi, bukan halo) */
export const Glow: React.FC<{ x: number; y: number; r: number; o: number; c?: string; id: string }> = ({ x, y, r, o, c = "#ffd890", id }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={0.95} /><stop offset="0.35" stopColor={c} stopOpacity={0.45} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);
/** kolom cahaya turun dari langit (sakinah / malaikat TIDAK digambar) */
export const Beam: React.FC<{ x: number; y1: number; w: number; o: number; p: number; id: string; c?: string }> = ({ x, y1, w, o, p, id, c = "#fff1c8" }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity={0} /><stop offset="0.5" stopColor={c} stopOpacity={0.35} /><stop offset="1" stopColor={c} stopOpacity={0.6} /></linearGradient></defs>
    <path d={`M${x - w * 0.35},150 L${x + w * 0.35},150 L${x + w / 2},${lerp(150, y1, p)} L${x - w / 2},${lerp(150, y1, p)} Z`} fill={`url(#${id})`} />
  </g>
);
/** awan hujan gelap */
export const RainCloud: React.FC<{ x: number; y: number; s: number; o: number; t: number; seed: string; rain?: number }> = ({ x, y, s, o, t, seed, rain = 1 }) => o <= 0.01 ? null : (
  <g opacity={o}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-90, 10, 60], [-30, -20, 75], [40, -10, 70], [100, 14, 55], [10, 20, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#3a3658" stroke={INK} strokeWidth={5} />)}
      {[[-90, 10, 56], [-30, -20, 71], [40, -10, 66], [100, 14, 51], [10, 20, 66]].map(([cx, cy, r], i) => <circle key={`f${i}`} cx={cx} cy={cy} r={r} fill={i % 2 ? "#4a4670" : "#423e66"} />)}
      {rain > 0.01 && new Array(14).fill(0).map((_, i) => {
        const rx = -130 + i * 20 + random(`${seed}r${i}`) * 10, ph = (t * 1.6 + random(`${seed}p${i}`)) % 1;
        const ry = 60 + ph * 260;
        return <line key={`r${i}`} x1={rx} y1={ry} x2={rx - 6} y2={ry + 26} stroke="#9fb0e0" strokeWidth={4} strokeLinecap="round" opacity={rain * (1 - ph) * 0.9} />;
      })}
    </g>
  </g>
);
/** keranjang TERTUTUP (bayi tidak digambar) */
export const Basket: React.FC<{ x: number; y: number; s: number; t: number; bob?: number; glow?: number }> = ({ x, y, s, t, bob = 1, glow = 0 }) => {
  const b = bob * Math.sin(t * 2.4) * 4, r = bob * Math.sin(t * 1.7) * 3;
  return (
    <g transform={`translate(${x} ${y + b}) rotate(${r}) scale(${s})`} strokeLinejoin="round">
      {glow > 0.01 && <ellipse cx={0} cy={-30} rx={110} ry={70} fill="#ffe7a3" opacity={0.25 * glow} style={{ filter: "blur(10px)" }} />}
      <path d="M-78,-14 C-70,22 70,22 78,-14 Z" fill="#b07a3c" stroke={INK} strokeWidth={5} />
      <path d="M-82,-16 C-60,-62 60,-62 82,-16 C40,-6 -40,-6 -82,-16 Z" fill="#c99252" stroke={INK} strokeWidth={5} />
      {[-48, -16, 16, 48].map((dx, i) => <path key={i} d={`M${dx},-8 L${dx + 4},14`} stroke="#7a5228" strokeWidth={3} />)}
      {[-40, -10, 22, 50].map((dx, i) => <path key={`l${i}`} d={`M${dx - 14},-40 Q${dx},-30 ${dx + 14},-40`} stroke="#8a5a2a" strokeWidth={3} fill="none" />)}
      <path d="M-82,-16 C-40,-6 40,-6 82,-16" stroke="#6a4420" strokeWidth={4} fill="none" />
    </g>
  );
};
const Reeds: React.FC<{ x: number; y: number; n: number; t: number; c?: string; h?: number; seed: string }> = ({ x, y, n, t, c = "#3f6a3a", h = 120, seed }) => (
  <g>
    {new Array(n).fill(0).map((_, i) => {
      const xx = x + i * 16 + random(`${seed}${i}`) * 10, hh = h * (0.6 + random(`${seed}h${i}`) * 0.5), sw = Math.sin(t * 1.4 + i) * 5;
      return <path key={i} d={`M${xx},${y} Q${xx + sw * 0.4},${y - hh * 0.5} ${xx + sw + (i % 2 ? 10 : -8)},${y - hh}`} stroke={i % 3 ? c : dark(c, 0.7)} strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
  </g>
);
/** gunung berbatu + mulut gua */
const Mountain: React.FC<{ x: number; y: number; s: number; night: number }> = ({ x, y, s, night }) => {
  const rock = mixH("#8a6a5a", "#2e2a48", night), rockS = dark(rock, 0.7);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      <path d="M-420,0 L-330,-150 L-270,-190 L-200,-330 L-120,-380 L-40,-470 L40,-430 L110,-480 L190,-380 L260,-300 L330,-200 L420,0 Z" fill={rock} stroke={INK} strokeWidth={6} />
      <path d="M40,-430 L110,-480 L190,-380 L260,-300 L330,-200 L420,0 L120,0 L150,-160 L90,-300 Z" fill={rockS} />
      {[[-260, -120, 40], [-120, -250, 34], [200, -220, 38], [-330, -60, 30], [-30, -360, 26]].map(([cx, cy, r], i) => <path key={i} d={`M${cx - r},${cy - r * 0.2} L${cx - r * 0.3},${cy + r * 0.25} L${cx + r * 0.2},${cy - r * 0.1} L${cx + r},${cy + r * 0.35}`} stroke={dark(rock, 0.6)} strokeWidth={4} fill="none" strokeLinejoin="round" />)}
    </g>
  );
};
const CaveMouth: React.FC<{ x: number; y: number; s: number; inner: number; t: number; id: string }> = ({ x, y, s, inner, t, id }) => {
  // cahaya hangat SATU kesatuan dari dalam gua (TANPA titik-titik: dua titik terang di mulut gelap terbaca seperti mata)
  const M = "M-95,6 C-100,-70 -60,-128 0,-130 C60,-128 104,-74 96,6 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}c`}><path d={M} /></clipPath>
        <radialGradient id={`${id}g`} cx="0.5" cy="0.85" r="0.75"><stop offset="0" stopColor="#ffd890" stopOpacity={0.95} /><stop offset="0.45" stopColor="#d98a3a" stopOpacity={0.55} /><stop offset="1" stopColor="#07060e" stopOpacity={0} /></radialGradient>
      </defs>
      <path d={M} fill="#07060e" stroke={INK} strokeWidth={6} />
      {inner > 0.01 && (
        <g clipPath={`url(#${id}c)`} opacity={Math.min(1, inner) * (0.9 + 0.1 * Math.sin(t * 2.6))}>
          <ellipse cx={0} cy={-10} rx={130} ry={120} fill={`url(#${id}g)`} />
        </g>
      )}
      {inner > 0.01 && <ellipse cx={0} cy={10} rx={150 * Math.min(1.3, inner)} ry={26} fill="#ffcf7a" opacity={0.35 * Math.min(1, inner)} style={{ filter: "blur(6px)" }} />}
    </g>
  );
};
const Torch: React.FC<{ x: number; y: number; t: number; o: number; seed: number }> = ({ x, y, t, o, seed }) => {
  if (o <= 0.01) return null;
  const f = Math.sin(t * 14 + seed) * 4;
  return (
    <g opacity={o}>
      <circle cx={x} cy={y - 10} r={70} fill="#ff8a3a" opacity={0.18} />
      <path d={`M${x},${y + 70} L${x},${y}`} stroke="#5a3a22" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${x - 14},${y} C${x - 16},${y - 24} ${x - 4 + f},${y - 36} ${x + f * 0.5},${y - 58} C${x + 6},${y - 36} ${x + 18},${y - 22} ${x + 14},${y} Z`} fill="#ffb03a" stroke={INK} strokeWidth={4} />
      <path d={`M${x - 6},${y - 2} C${x - 6},${y - 16} ${x + f * 0.3},${y - 24} ${x + f * 0.3},${y - 34} C${x + 4},${y - 20} ${x + 8},${y - 12} ${x + 6},${y - 2} Z`} fill="#fff1a8" />
    </g>
  );
};
const Footprints: React.FC<{ pts: [number, number][]; o: number; p: number }> = ({ pts, o, p }) => o <= 0.01 ? null : (
  <g opacity={o}>
    {pts.map(([x, y], i) => (i / pts.length <= p ? <ellipse key={i} cx={x + (i % 2 ? 14 : -14)} cy={y} rx={11} ry={6} fill="#1a1428" opacity={0.75} /> : null))}
  </g>
);

// ======================= PANORAMA (hook & "setiap kali") =======================
/** sungai+keranjang (kiri), pohon kurma (tengah), gunung+gua (kanan). lights = cahaya kecil di tiap tempat; storm = awan hujan; beams = cahaya turun */
export const Panorama: React.FC<{ t: number; lights: number[]; storm: number; beams: number[]; dawn?: number }> = ({ t, lights, storm, beams, dawn = 0 }) => {
  const L: Light = "night";
  const sand = mixH("#3b3354", "#8a6a70", dawn), sandD = dark(sand, 0.55);
  const P = [[190, 1206], [560, 1150], [858, 1060]] as const;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <defs><linearGradient id="pgnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sand} /><stop offset="1" stopColor={sandD} /></linearGradient></defs>
      <Mountain x={880} y={1150} s={0.95} night={1 - dawn * 0.5} />
      <CaveMouth x={858} y={1110} s={0.55} inner={lights[2] * 0.7} t={t} id="pcv" />
      <path d={groundPath(GY, 10, 1)} fill="url(#pgnd)" stroke={INK} strokeWidth={6} />
      {/* sungai kiri */}
      <path d="M-60,1180 C80,1170 240,1180 360,1215 C420,1232 430,1290 380,1330 C300,1390 120,1420 -60,1420 Z" fill="#1f3a7a" stroke={INK} strokeWidth={5} />
      {new Array(8).fill(0).map((_, i) => { const x = ((i * 70 + t * 30) % 420) - 40, y = 1230 + (i % 3) * 40; return <line key={i} x1={x} x2={x + 36} y1={y} y2={y} stroke="#8fb4ff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />; })}
      <Reeds x={330} y={1240} n={6} t={t} seed="pr" h={110} />
      <Reeds x={-10} y={1180} n={5} t={t} seed="pl" h={100} />
      <Basket x={P[0][0]} y={P[0][1]} s={0.55} t={t} glow={lights[0]} />
      <Palm x={P[1][0]} y={P[1][1]} s={0.72} L={L} t={t} seed={2} lean={0.12} />
      {P.map(([x, y], i) => <Glow key={i} x={x} y={y - (i === 1 ? 40 : 30)} r={120} o={lights[i] * (0.85 + 0.15 * Math.sin(t * 2 + i))} id={`pl${i}`} />)}
      {P.map(([x, y], i) => <Beam key={`b${i}`} x={x} y1={y - 20} w={150} o={beams[i]} p={beams[i]} id={`pb${i}`} />)}
      {storm > 0.01 && P.map(([x, y], i) => <RainCloud key={`c${i}`} x={x + (i === 2 ? -20 : 0)} y={y - 420 - (i === 1 ? 120 : 0)} s={0.75} o={storm} t={t} seed={`pc${i}`} rain={storm * (1 - 0.6 * beams[i])} />)}
    </svg>
  );
};

// ======================= MUSHAF + 9 PEMBATAS =======================
export const AYAT9 = ["3:139", "9:40", "15:88", "16:127", "19:24", "27:70", "28:7", "29:33", "41:30"];
export const Mushaf: React.FC<{ t: number; at: number[]; glow: number }> = ({ t, at, glow }) => {
  const cx = 540, cy = 1000;
  const COL = ["#e85d5d", "#e8a33a", "#e8d33a", "#6ac46a", "#3ab0c4", "#5a7ae8", "#a56ae8", "#e86ab0", "#c49a5a"];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <Glow x={cx} y={cy - 60} r={460} o={glow * (0.7 + 0.1 * Math.sin(t * 2))} id="mg" c="#ffe0a0" />
      {/* bantal alas */}
      <path d={`M${cx - 330},${cy + 150} C${cx - 300},${cy + 110} ${cx + 300},${cy + 110} ${cx + 330},${cy + 150} C${cx + 300},${cy + 200} ${cx - 300},${cy + 200} ${cx - 330},${cy + 150} Z`} fill="#5a2a4a" stroke={INK} strokeWidth={6} />
      {/* pembatas: pita dari atas halaman */}
      {at.map((a, i) => {
        const p = ramp(t, a - 0.05, a + 0.25);
        if (p <= 0.01) return null;
        const x = cx - 250 + i * 62, top = cy - 150 - 90 * p - (i % 2) * 14;
        return (
          <g key={i}>
            <path d={`M${x - 14},${cy - 110} L${x - 14},${top} L${x + 14},${top} L${x + 14},${cy - 110} Z`} fill={COL[i]} stroke={INK} strokeWidth={4} />
            <path d={`M${x - 14},${top} L${x},${top + 14} L${x + 14},${top}`} fill="#fff" opacity={0.5} />
          </g>
        );
      })}
      {/* halaman kiri & kanan */}
      <path d={`M${cx},${cy - 110} C${cx - 120},${cy - 150} ${cx - 260},${cy - 140} ${cx - 330},${cy - 100} L${cx - 320},${cy + 130} C${cx - 240},${cy + 96} ${cx - 110},${cy + 100} ${cx},${cy + 140} Z`} fill="#fff6e0" stroke={INK} strokeWidth={6} />
      <path d={`M${cx},${cy - 110} C${cx + 120},${cy - 150} ${cx + 260},${cy - 140} ${cx + 330},${cy - 100} L${cx + 320},${cy + 130} C${cx + 240},${cy + 96} ${cx + 110},${cy + 100} ${cx},${cy + 140} Z`} fill="#fbeccc" stroke={INK} strokeWidth={6} />
      <path d={`M${cx - 300},${cy - 92} L${cx - 292},${cy + 112}`} stroke="#c9a24a" strokeWidth={5} />
      <path d={`M${cx + 300},${cy - 92} L${cx + 292},${cy + 112}`} stroke="#c9a24a" strokeWidth={5} />
      {new Array(7).fill(0).map((_, r) => (
        <g key={r}>
          <path d={`M${cx - 270},${cy - 80 + r * 30} C${cx - 180},${cy - 96 + r * 30} ${cx - 90},${cy - 92 + r * 30} ${cx - 30},${cy - 72 + r * 30}`} stroke="#8a7a6a" strokeWidth={4} fill="none" strokeDasharray="22 8 34 8" />
          <path d={`M${cx + 30},${cy - 72 + r * 30} C${cx + 90},${cy - 92 + r * 30} ${cx + 180},${cy - 96 + r * 30} ${cx + 270},${cy - 80 + r * 30}`} stroke="#8a7a6a" strokeWidth={4} fill="none" strokeDasharray="30 8 18 8" />
        </g>
      ))}
    </svg>
  );
};

// ======================= SUNGAI NIL: ibu Nabi Musa (TIDAK digambar) =======================
/** basket: posisi keranjang 0 = di tepi dekat rumah, 1 = jauh hanyut; place = masuk air; guard = cahaya penjaga; home = lampu rumah hangat */
export const Nile: React.FC<{ t: number; place: number; drift: number; back: number; guard: number; home: number; loop: number; dawn: number }> = ({ t, place, drift, back, guard, home, loop, dawn }) => {
  const L: Light = dawn > 0.5 ? "maghrib" : "night";
  const sky = mixH("#2a2c66", "#a85e7c", dawn);
  const bank = mixH("#4a4060", "#b08a6a", dawn), bankD = dark(bank, 0.55);
  const water = mixH("#18306a", "#5a5a9a", dawn);
  // lintasan keranjang
  const hx = 250, hy = 1150;         // tepi dekat rumah
  const fx = 820, fy = 1290;         // hanyut jauh
  const u = cl(drift - back);
  const bx = place < 1 ? lerp(hx - 40, hx + 30, place) : lerp(hx + 30, fx, u);
  const by = place < 1 ? lerp(hy - 30, hy + 60, place) : lerp(hy + 60, fy, u) + Math.sin(u * Math.PI) * 60;
  const pathD = `M${hx + 30},${hy + 60} C${hx + 200},${hy + 200} ${fx - 120},${fy + 40} ${fx},${fy} C${fx + 120},${fy - 40} ${fx - 40},${hy - 10} ${hx + 70},${hy + 40}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={bank} /><stop offset="1" stopColor={bankD} /></linearGradient>
        <linearGradient id="nw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mixH(water, sky, 0.3)} /><stop offset="1" stopColor={dark(water, 0.6)} /></linearGradient>
      </defs>
      {/* tepi seberang + pohon kurma kecil */}
      <path d={groundPath(1000, 8, 3)} fill={dark(bank, 0.75)} stroke={INK} strokeWidth={5} />
      <Palm x={760} y={1004} s={0.32} L={L} t={t} seed={5} />
      <Palm x={900} y={1000} s={0.26} L={L} t={t} seed={7} lean={-0.1} />
      {/* air */}
      <rect x={-20} y={1040} width={1120} height={880} fill="url(#nw)" />
      {new Array(18).fill(0).map((_, i) => { const x = ((i * 97 + t * 26) % 1180) - 60, y = 1080 + (i % 6) * 48; return <line key={i} x1={x} x2={x + 46} y1={y} y2={y} stroke="#9fc0ff" strokeWidth={4} strokeLinecap="round" opacity={0.4} />; })}
      {/* tepi dekat (kiri bawah) dengan rumah */}
      <path d="M-40,1100 C80,1096 200,1120 270,1170 C320,1210 300,1290 220,1330 C140,1370 40,1380 -40,1380 Z" fill="url(#nb)" stroke={INK} strokeWidth={6} />
      <House x={24} y={1150} w={150} h={140} L={L} wall="#c99a6e" win={2} door={false} lamp={0.25 + 0.75 * home} />
      <Glow x={96} y={1060} r={140 + 60 * home} o={0.25 + 0.6 * home} id="nh" c="#ffc46a" />
      {home > 0.4 && <Heart x={250} y={990 - 30 * home} s={0.6 * home} o={home} c="#ff7a8a" />}
      <Reeds x={230} y={1200} n={5} t={t} seed="nr" h={110} />
      <Reeds x={620} y={1060} n={6} t={t} seed="nr2" h={90} />
      {/* lintasan pulang (titik-titik lembut) */}
      {loop > 0.01 && <path d={pathD} pathLength={1} strokeDasharray={`0.012 0.02`} stroke="#ffe7a3" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85 * loop}
        style={{ clipPath: "none" }} />}
      <Beam x={bx} y1={by - 20} w={170} o={guard * 0.8} p={guard} id="ngb" />
      <Basket x={bx} y={by} s={0.75} t={t} glow={guard} bob={place < 1 ? 0.2 : 1} />
      <Glow x={bx} y={by - 20} r={110} o={guard * 0.6} id="ngl" />
    </svg>
  );
};

// ======================= GUA (Tsur) =======================
export const Cave: React.FC<{ t: number; inner: number; torches: number; retreat: number; sakinah: number; z: number }> = ({ t, inner, torches, retreat, sakinah, z }) => {
  const cx = 540, cy = 1060;
  const T = [[180, 1230], [360, 1300], [770, 1290], [930, 1220]];
  const fp: [number, number][] = [];
  for (let i = 0; i < 14; i++) fp.push([140 + i * 44, 1380 - i * 18 + Math.sin(i) * 10]);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>
        <Mountain x={540} y={1180} s={1.35} night={1} />
        <path d={groundPath(1180, 12, 4)} fill="#2a2440" stroke={INK} strokeWidth={6} />
        <CaveMouth x={cx} y={cy + 60} s={1.15} inner={inner} t={t} id="cv" />
        <Footprints pts={fp} o={torches * (1 - retreat * 0.6)} p={torches} />
        {T.map(([x, y], i) => {
          const k = ramp(torches, i * 0.12, i * 0.12 + 0.5);
          const away = retreat * (i < 2 ? -260 : 260);
          return <Torch key={i} x={x + away + Math.sin(t * 1.3 + i) * 18} y={y + Math.sin(t * 2.1 + i * 2) * 6} t={t} o={k * (1 - retreat * 0.85)} seed={i} />;
        })}
        <Beam x={cx} y1={cy + 40} w={300} o={sakinah} p={sakinah} id="sak" />
        <Glow x={cx} y={cy - 10} r={260} o={sakinah * 0.7} id="sakg" c="#fff1c8" />
      </g>
    </svg>
  );
};

// ======================= MAKKAH senja: Nabi ﷺ TIDAK digambar =======================
export const Makkah: React.FC<{ t: number; bubbles: number; cloud: number; comfort: number }> = ({ t, bubbles, cloud, comfort }) => {
  const L: Light = "maghrib";
  const HX = 470, HY = 1150;
  const BUB = [[150, 1010, -0.4], [270, 930, 0.2], [830, 990, 0.5], [700, 900, -0.2], [960, 900, 0.3], [90, 880, 0.1]];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <path d={groundPath(1120, 6, 2)} fill="#8a5a5a" stroke={INK} strokeWidth={5} />
      {[[-20, 90, 110], [100, 120, 150], [700, 110, 130], [820, 130, 170], [960, 100, 120]].map(([x, w, h], i) => <House key={i} x={x} y={1150 - (i % 2) * 6} w={w} h={h} L={L} wall="#c9926a" win={1} door={false} ink={4} lamp={0.3} />)}
      <path d={groundPath(1150, 4, 5)} fill="#9a6a5a" stroke={INK} strokeWidth={5} />
      <House x={HX - 90} y={HY + 20} w={200} h={190} L={L} wall="#d9a878" win={1} door={false} lamp={0.4 + 0.6 * comfort} />
      <Glow x={HX + 10} y={HY - 90} r={240} o={comfort * 0.85} id="mkc" c="#ffd890" />
      {/* gelembung ucapan ejekan (coretan, tanpa kata) */}
      {BUB.map(([x, y, r], i) => {
        const k = ramp(bubbles, i * 0.12, i * 0.12 + 0.4) * (1 - comfort);
        if (k <= 0.01) return null;
        const dx = (HX - x) * 0.25 * k, dy = -40 * k + Math.sin(t * 2 + i) * 6;
        return (
          <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${r * 10}) scale(${0.6 + 0.4 * k})`} opacity={k}>
            <path d="M-70,-40 C-70,-62 -50,-70 0,-70 C50,-70 70,-62 70,-40 L70,10 C70,30 50,36 10,36 L-14,62 L-14,36 C-50,36 -70,30 -70,10 Z" fill="#f4e8ee" stroke={INK} strokeWidth={5} />
            <path d="M-46,-20 Q-30,-40 -14,-20 Q2,0 18,-22 Q32,-42 46,-18" stroke="#c0392b" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <RainCloud x={HX + 10} y={HY - 420} s={1.0} o={cloud * (1 - comfort)} t={t} seed="mk" rain={cloud} />
    </svg>
  );
};

// ======================= PENONTON yang sedang sedih (bean berpeci) =======================
export const Viewer: React.FC<{ t: number; rain: number; hug: number; dawn: number }> = ({ t, rain, hug, dawn }) => {
  const L: Light = hug > 0.5 ? "maghrib" : "night";
  const x = 540, y = 1150;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <path d={groundPath(1150, 16, 6)} fill={mixH("#2c2848", "#7a5a6a", dawn)} stroke={INK} strokeWidth={6} />
      <Glow x={x} y={y - 160} r={420} o={hug * (0.85 + 0.1 * Math.sin(t * 1.8))} id="vh" c="#ffcf8a" />
      {/* dirangkul cahaya: cahaya hangat + butir cahaya naik pelan (bukan cincin/halo) */}
      {hug > 0.01 && new Array(16).fill(0).map((_, i) => {
        const ph = (t * 0.35 + random(`vp${i}`)) % 1, px = x + (random(`vx${i}`) - 0.5) * 420, py = y - 40 - ph * 520;
        return <circle key={i} cx={px + Math.sin(t * 1.5 + i) * 12} cy={py} r={4 + random(`vr${i}`) * 5} fill="#ffe7a3" opacity={hug * Math.sin(Math.PI * ph) * 0.9} />;
      })}
      <Bean x={x} y={y} s={1.0} L={L} pose={hug > 0.5 ? "stand" : "chest"} t={t} seed={3} hat="peci" robe="#5a7ab8" lean={lerp(9, 0, hug)} />
      <RainCloud x={x + 10} y={y - 470} s={0.8} o={rain * (1 - hug)} t={t} seed="vw" rain={rain} />
    </svg>
  );
};

// ======================= TETAP TEGUH → cahaya turun → surga di cakrawala =======================
export const Steadfast: React.FC<{ t: number; wind: number; beams: number; garden: number; dawn: number; z: number }> = ({ t, wind, beams, garden, dawn, z }) => {
  const L: Light = dawn > 0.5 ? "maghrib" : "night";
  const x = 540, y = 1180;
  const BX = [170, 340, 740, 910];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
        {/* taman di cakrawala */}
        {garden > 0.01 && (
          <g opacity={garden}>
            <Glow x={540} y={1000} r={620} o={0.9} id="gdg" c="#ffe7a3" />
            {new Array(13).fill(0).map((_, i) => {
              const gx = 20 + i * 86 + (i % 2) * 20, gyy = 1040 - (i % 3) * 10, s = 0.55 + (i % 3) * 0.12;
              return (
                <g key={i} transform={`translate(${gx} ${gyy}) scale(${s})`}>
                  <path d="M-8,0 L-6,-70 L6,-70 L8,0 Z" fill="#6a4a2a" stroke={INK} strokeWidth={4} />
                  {[[0, -110, 52], [-36, -84, 40], [36, -86, 42], [0, -70, 38]].map(([cx, cy, r], j) => <circle key={j} cx={cx} cy={cy} r={r} fill={j % 2 ? "#5ab45a" : "#4aa04e"} stroke={INK} strokeWidth={4} />)}
                </g>
              );
            })}
            <path d="M-20,1060 C200,1046 400,1070 540,1058 C700,1046 880,1066 1100,1054 L1100,1078 C880,1090 700,1070 540,1082 C400,1094 200,1070 -20,1084 Z" fill="#8fd4ff" stroke={INK} strokeWidth={3} />
          </g>
        )}
        <path d={groundPath(1150, 18, 7)} fill={mixH("#2a2644", "#7a5a64", dawn)} stroke={INK} strokeWidth={6} />
        {/* bukit kecil tempat berdiri */}
        <path d={`M${x - 260},${y + 30} C${x - 160},${y - 40} ${x + 160},${y - 40} ${x + 260},${y + 30} Z`} fill={mixH("#3a3458", "#8a6a70", dawn)} stroke={INK} strokeWidth={6} />
        {BX.map((bx, i) => <Beam key={i} x={bx} y1={1150} w={120} o={ramp(beams, i * 0.15, i * 0.15 + 0.5) * 0.9} p={ramp(beams, i * 0.15, i * 0.15 + 0.6)} id={`stb${i}`} />)}
        <Bean x={x} y={y - 14} s={0.9} L={L} pose="stand" t={t} seed={3} hat="peci" robe="#5a7ab8" still={wind > 0.5} />
        {wind > 0.01 && new Array(18).fill(0).map((_, i) => {
          const sp = 500 + random(`sw${i}`) * 300, xx = 1300 - ((t * sp + random(`sx${i}`) * 1500) % 1600), yy = 760 + random(`sy${i}`) * 420;
          return <path key={i} d={`M${xx},${yy} q40,-8 90,0`} stroke="#c8c0e8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 * wind} />;
        })}
      </g>
    </svg>
  );
};

// ======================= mini adegan untuk triptych =======================
export const MiniNile: React.FC<{ t: number }> = ({ t }) => <Nile t={t} place={1} drift={1} back={1} guard={0.6} home={1} loop={0} dawn={0.6} />;
export const MiniCave: React.FC<{ t: number }> = ({ t }) => <Cave t={t} inner={1} torches={1} retreat={1} sakinah={0.8} z={1} />;
export const _U = [win, pulse];
