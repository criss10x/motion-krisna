// Properti #78 cek-shalat: bean shalat tampak samping (qiyam/rukuk/sujud, bisa diinterpolasi), lencana 5 waktu, kartu amal,
// kalender digital, gelembung pikiran, diagram pai pecahan, interior masjid + pintu bercahaya (Rasulullah ﷺ TIDAK digambar),
// cincin meteran SHALATKU (segmen, celah, retak), cincin timer "tenang", titik 7 anggota sujud.
// ADAB: tanpa wajah/mata, tanpa salib/+/×, bintang = lingkaran, tidak ada cahaya bulat di belakang kepala, jendela lengkung tanpa kusen silang.
import React from "react";
import { random } from "remotion";
import { CINK, INK, lit, shd, dark, Light, inkText } from "./toon";
import { FREDOKA } from "./ill";
import { ramp, win, pulse, BACK, lerp, cl } from "./util";

const F: React.CSSProperties = { fontFamily: FREDOKA };
export const GOLD = "#FFD23A", GOLDHI = "#FFE7A3", CREAM = "#FFF6E0", GREEN = "#5BE08A", RED = "#FF5A5A", TEAL = "#4FD1C5";

// ---------------- bean shalat tampak samping ----------------
type P2 = [number, number];
export type PrayPose = { hip: P2; sh: P2; knee: P2; ank: P2; toe: P2; head: P2; hr: number; elb: P2; hand: P2 };
export const POSES: Record<"qiyam" | "rukuk" | "sujud", PrayPose> = {
  qiyam: { hip: [0, -140], sh: [4, -232], knee: [0, -78], ank: [0, -14], toe: [30, -6], head: [10, -292], hr: 0, elb: [34, -192], hand: [46, -210] },
  rukuk: { hip: [-24, -150], sh: [104, -158], knee: [-10, -80], ank: [-10, -14], toe: [20, -6], head: [168, -160], hr: 90, elb: [60, -118], hand: [4, -96] },
  sujud: { hip: [-46, -116], sh: [96, -66], knee: [-14, -16], ank: [-150, -30], toe: [-138, -4], head: [146, -52], hr: 107, elb: [132, -46], hand: [150, -6] },
};
const lp = (a: P2, b: P2, p: number): P2 => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
export const mixPose = (a: PrayPose, b: PrayPose, p: number): PrayPose => ({
  hip: lp(a.hip, b.hip, p), sh: lp(a.sh, b.sh, p), knee: lp(a.knee, b.knee, p), ank: lp(a.ank, b.ank, p), toe: lp(a.toe, b.toe, p),
  head: lp(a.head, b.head, p), hr: lerp(a.hr, b.hr, p), elb: lp(a.elb, b.elb, p), hand: lp(a.hand, b.hand, p),
});
/** urutan gerakan: keys = [waktu, pose]; transisi 0,35 dtk (atau tr) */
export const poseAt = (t: number, keys: [number, keyof typeof POSES][], tr = 0.35): PrayPose => {
  let cur = POSES[keys[0][1]];
  for (let i = 1; i < keys.length; i++) {
    const [at, k] = keys[i];
    if (t < at) break;
    const p = ramp(t, at, at + tr, (x) => x * x * (3 - 2 * x));
    cur = mixPose(cur, POSES[k], p);
  }
  return cur;
};
const HEAD = "M0,-53 C38,-55 56,-25 54,3 C52,35 30,53 0,53 C-30,53 -52,35 -54,3 C-56,-25 -38,-55 0,-53 Z";
export const PrayBean: React.FC<{ x: number; y: number; s: number; pose: PrayPose; L?: Light; robe?: string; o?: number; blur?: number }> = ({ x, y, s, pose: P, L = "golden", robe = "#4a5aa8", o = 1, blur = 0 }) => {
  const R = lit(robe, L), Rs = shd(robe, L), Sk = "#d8a27a";
  const cap = (a: P2, b: P2, w: number, c: string) => (
    <>
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={CINK} strokeWidth={w + 12} strokeLinecap="round" />
      <path d={`M${a[0]},${a[1]} L${b[0]},${b[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2} rx={150} ry={12} fill="rgba(18,12,40,0.3)" />
      {blur > 0 && [1, 2, 3].map((k) => <path key={k} d={`M${P.sh[0] - 70 - k * 26},${P.sh[1] + k * 18} L${P.sh[0] - 20 - k * 26},${P.sh[1] + k * 18}`} stroke="#fff" strokeWidth={6} opacity={0.5 * blur} />)}
      {/* kaki: betis + telapak */}
      {cap(P.knee, P.ank, 34, Rs)}
      <path d={`M${P.ank[0]},${P.ank[1]} L${P.toe[0]},${P.toe[1]}`} stroke={CINK} strokeWidth={16} />
      {/* paha + badan (jubah) */}
      {cap(P.hip, P.knee, 70, Rs)}
      {cap(P.hip, P.sh, 86, R)}
      <path d={`M${lerp(P.hip[0], P.sh[0], 0.15) - 6},${lerp(P.hip[1], P.sh[1], 0.15) + 8} L${lerp(P.hip[0], P.sh[0], 0.85) - 6},${lerp(P.hip[1], P.sh[1], 0.85) + 8}`} stroke={dark(R, 0.82)} strokeWidth={14} opacity={0.5} />
      {/* kepala bean TANPA WAJAH + peci */}
      <g transform={`translate(${P.head[0]} ${P.head[1]}) rotate(${P.hr})`}>
        <path d={HEAD} fill={lit(Sk, L)} stroke={CINK} strokeWidth={6} />
        <path d="M20,-48 C44,-39 56,-21 54,3 C52,35 32,51 8,53 C30,35 36,-3 20,-48 Z" fill={shd(Sk, L)} opacity={0.7} />
        <path d="M-46,-25 L-42,-65 C-20,-73 20,-73 42,-65 L46,-25 C20,-33 -20,-33 -46,-25 Z" fill={lit("#1c1a24", L)} stroke={CINK} strokeWidth={6} />
      </g>
      {/* lengan */}
      <path d={`M${P.sh[0]},${P.sh[1]} L${P.elb[0]},${P.elb[1]} L${P.hand[0]},${P.hand[1]}`} stroke={CINK} strokeWidth={10} fill="none" />
      <circle cx={P.hand[0]} cy={P.hand[1]} r={11} fill={CINK} />
    </g>
  );
};

// ---------------- lencana 5 waktu (hook) ----------------
export const WaktuBadges: React.FC<{ t: number; dimAt: number[]; o: number }> = ({ t, dimAt, o }) => {
  if (o <= 0.01) return null;
  const names = ["Subuh", "Zuhur", "Ashar", "Maghrib", "Isya"];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }}>
      {names.map((n, i) => {
        const x = 210 + i * 165, y = 930 - Math.sin((i / 4) * Math.PI) * 70;
        const d = ramp(t, dimAt[i], dimAt[i] + 0.3);
        const k = pulse(t, dimAt[i], 0.5);
        const glow = (1 - d) * (0.6 + 0.4 * Math.sin(t * 3 + i));
        return (
          <div key={i} style={{ position: "absolute", left: x - 66, top: y - 66, width: 132, height: 132, borderRadius: 66, boxSizing: "border-box",
            background: d < 0.5 ? `radial-gradient(circle at 40% 35%, #fff4c0, ${GOLD} 60%, #d08a12)` : "radial-gradient(circle at 40% 35%, #8a8698, #4a4658 70%)",
            border: `6px solid ${INK}`, boxShadow: `0 7px 0 ${INK}, 0 0 ${10 + 36 * glow}px ${GOLD}`, display: "flex", alignItems: "center", justifyContent: "center",
            scale: String(1 - 0.12 * k), translate: `${Math.sin(t * 40) * 6 * k}px 0` }}>
            <div style={{ ...F, fontWeight: 700, fontSize: n.length > 6 ? 25 : 29, color: d < 0.5 ? INK : "#d8d4e4" }}>{n}</div>
            {d > 0.5 && <svg width={132} height={132} style={{ position: "absolute", left: -6, top: -6 }}><path d="M40,30 L58,58 L50,70 L70,100" stroke={INK} strokeWidth={5} fill="none" opacity={0.8 * d} /></svg>}
          </div>
        );
      })}
    </div>
  );
};

/** sajadah (tikar shalat) tampak depan-miring: garis sejajar + lengkung mihrab, TANPA pola silang/bintang */
export const Sajadah: React.FC<{ x: number; y: number; w: number; h: number; c?: string; o?: number }> = ({ x, y, w, h, c = "#9a2f3a", o = 1 }) => (
  <g opacity={o}>
    <path d={`M${x - w / 2 + 30},${y - h} L${x + w / 2 - 30},${y - h} L${x + w / 2},${y} L${x - w / 2},${y} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${x - w / 2 + 50},${y - 14} L${x - w / 2 + 70},${y - h + 14} M${x + w / 2 - 50},${y - 14} L${x + w / 2 - 70},${y - h + 14}`} stroke={GOLD} strokeWidth={4} opacity={0.8} />
    <path d={`M${x - w * 0.18},${y - h + 6} Q${x},${y - h - 30} ${x + w * 0.18},${y - h + 6}`} stroke={GOLD} strokeWidth={5} fill="none" />
  </g>
);

// ---------------- kartu amal (antrean) ----------------
export const DeedCards: React.FC<{ t: number; a: number; first: number; b: number }> = ({ t, a, first, b }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const cards = [["SHALAT", GOLD], ["PUASA", "#8ab4ff"], ["SEDEKAH", "#5BE08A"], ["ZAKAT", "#ff9e5e"], ["BAKTI", "#c58bff"]];
  const fp = ramp(t, first, first + 0.5, BACK);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }}>
      {cards.slice().reverse().map(([n, c], ri) => {
        const i = cards.length - 1 - ri;
        const p = ramp(t, a + 0.1 + i * 0.12, a + 0.45 + i * 0.12, BACK);
        const isF = i === 0;
        const x = 540 - 150 + i * 70 + (isF ? -40 * fp : 0), y = 820 + i * 22 - (isF ? 40 * fp : 0);
        const sc = (isF ? 1 + 0.15 * fp : 1 - i * 0.06) * (0.5 + 0.5 * p);
        return (
          <div key={n} style={{ position: "absolute", left: x - 140, top: y, width: 280, height: 360, borderRadius: 26, boxSizing: "border-box", background: isF ? `linear-gradient(160deg, #fff6d0, ${c})` : `linear-gradient(160deg, #ffffff, ${c})`,
            border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}${isF ? `, 0 0 ${30 + 30 * fp}px ${GOLD}` : ""}`, opacity: p * (isF ? 1 : 1 - 0.45 * fp), scale: String(sc),
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, filter: !isF ? `brightness(${1 - 0.25 * fp})` : undefined }}>
            <div style={{ ...F, fontWeight: 700, fontSize: 30, color: INK, opacity: 0.6 }}>AMAL</div>
            <div style={{ ...F, fontWeight: 700, fontSize: n.length > 6 ? 46 : 54, color: INK }}>{n}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 210, top: 760, ...F, fontWeight: 700, fontSize: 40, color: INK, background: GOLD, padding: "6px 22px", borderRadius: 999, border: `5px solid ${INK}`,
        rotate: "-8deg", opacity: ramp(t, first + 0.2, first + 0.4), scale: String(0.5 + 0.5 * ramp(t, first + 0.2, first + 0.6, BACK)) }}>AMAL PERTAMA</div>
    </div>
  );
};

// ---------------- cincin meteran SHALATKU ----------------
/** cincin 12 segmen: value 0..1 terisi searah jarum jam; gaps = indeks segmen yang hilang; crack = retak 0..1 */
export const Ring: React.FC<{ x: number; y: number; r: number; value: number; color: string; gaps?: number[]; gapFill?: number[]; crack?: number; label?: string; pct?: boolean; shake?: number; t: number; glow?: number }> = ({
  x, y, r, value, color, gaps = [], gapFill = [], crack = 0, label = "SHALATKU", pct = true, shake = 0, t, glow = 0,
}) => {
  const N = 12, w = r * 0.26;
  const seg = (i: number, f = 1) => {
    const a0 = -Math.PI / 2 + (i / N) * Math.PI * 2 + 0.035, a1 = a0 + (Math.PI * 2 / N - 0.07) * f;
    const big = a1 - a0 > Math.PI ? 1 : 0;
    const p = (a: number, rr: number) => `${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
    return `M${p(a0, r)} A${r},${r} 0 ${big} 1 ${p(a1, r)}`;
  };
  const filled = value * N;
  const sx = shake * Math.sin(t * 50) * 8;
  return (
    <g transform={`translate(${x + sx} ${y})`}>
      {glow > 0.01 && <circle r={r + w} fill="none" stroke={color} strokeWidth={w * 2.2} opacity={0.18 * glow} />}
      <circle r={r - w * 0.9} fill="rgba(8,6,24,0.82)" stroke={INK} strokeWidth={5} />
      {new Array(N).fill(0).map((_, i) => {
        if (gaps.includes(i)) {
          const gi = gaps.indexOf(i);
          const gf = gapFill[gi] ?? 0;
          return (
            <g key={i}>
              <path d={seg(i)} stroke="rgba(255,255,255,0.12)" strokeWidth={w} fill="none" strokeDasharray="6 10" />
              {gf > 0.01 && <path d={seg(i)} stroke={INK} strokeWidth={w + 10} fill="none" opacity={gf} />}
              {gf > 0.01 && <path d={seg(i)} stroke={TEAL} strokeWidth={w} fill="none" opacity={gf} />}
            </g>
          );
        }
        const f = cl(filled - i, 0, 1);
        return (
          <g key={i}>
            <path d={seg(i)} stroke={INK} strokeWidth={w + 10} fill="none" />
            <path d={seg(i)} stroke="#2a2640" strokeWidth={w} fill="none" />
            {f > 0.01 && <path d={seg(i, f)} stroke={color} strokeWidth={w} fill="none" />}
          </g>
        );
      })}
      {crack > 0.01 && (
        <g opacity={crack} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${-r * 0.2},${-r - w / 2} L${-r * 0.1},${-r * 0.8} L${-r * 0.28},${-r * 0.62} L${-r * 0.12},${-r * 0.42}`} />
          <path d={`M${r * 0.72},${r * 0.56} L${r * 0.55},${r * 0.5} L${r * 0.5},${r * 0.3}`} />
          <path d={`M${-r * 0.86},${r * 0.3} L${-r * 0.66},${r * 0.26} L${-r * 0.6},${r * 0.1}`} />
        </g>
      )}
      <text x={0} y={-r * 0.12} textAnchor="middle" style={{ ...F, fontWeight: 700 }} fontSize={r * 0.17} fill={GOLDHI}>{label}</text>
      {pct && <text x={0} y={r * 0.3} textAnchor="middle" style={{ ...F, fontWeight: 700 }} fontSize={r * 0.42} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{Math.round(value * 100)}%</text>}
    </g>
  );
};

/** centang (tanda benar) dalam lingkaran */
export const Check: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s, c = GREEN, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={40} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M-18,0 L-5,14 L20,-14" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** panah turun */
export const DownArrow: React.FC<{ x: number; y: number; s: number; c?: string; o?: number }> = ({ x, y, s, c = RED, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-16,-40 L16,-40 L16,0 L34,0 L0,40 L-34,0 L-16,0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// ---------------- kalender digital umur ----------------
export const AgeCounter: React.FC<{ t: number; a: number; flip: number; b: number; x: number; y: number }> = ({ t, a, flip, b, x, y }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, flip, flip + 0.9, (u) => u);
  const age = Math.round(lerp(7, 25, p));
  const k = p > 0 && p < 1 ? 1 : pulse(t, flip + 0.9, 0.5);
  return (
    <div style={{ position: "absolute", left: x - 130, top: y, width: 260, borderRadius: 24, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, opacity: o, overflow: "hidden",
      scale: String((0.6 + 0.4 * ramp(t, a, a + 0.4, BACK)) * (1 + 0.05 * k)) }}>
      <div style={{ background: RED, ...F, fontWeight: 700, fontSize: 30, color: "#fff", textAlign: "center", padding: "6px 0" }}>UMUR</div>
      <div style={{ ...F, fontWeight: 700, fontSize: 110, color: GOLD, textAlign: "center", lineHeight: 1.1, fontVariantNumeric: "tabular-nums", textShadow: `0 0 20px ${GOLD}88` }}>{String(age).padStart(2, "0")}</div>
    </div>
  );
};

// ---------------- gelembung pikiran ----------------
const PhoneIco = () => (<g><rect x={-22} y={-38} width={44} height={76} rx={9} fill="#2a2840" stroke={INK} strokeWidth={5} /><rect x={-15} y={-28} width={30} height={50} rx={4} fill="#8ab4ff" /></g>);
const LaptopIco = () => (<g><rect x={-36} y={-30} width={72} height={46} rx={6} fill="#2a2840" stroke={INK} strokeWidth={5} /><rect x={-28} y={-23} width={56} height={32} rx={3} fill="#5BE08A" /><path d="M-46,20 L46,20 L38,30 L-38,30 Z" fill="#8a86a0" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>);
const PlateIco = () => (<g><ellipse cx={0} cy={8} rx={44} ry={20} fill="#f2f2f6" stroke={INK} strokeWidth={5} /><ellipse cx={-8} cy={2} rx={20} ry={10} fill="#f4c04a" stroke={INK} strokeWidth={3} /><ellipse cx={14} cy={0} rx={12} ry={8} fill="#c0583a" stroke={INK} strokeWidth={3} /></g>);
export const Thoughts: React.FC<{ t: number; a: number; b: number; from: [number, number] }> = ({ t, a, b, from }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const items: [number, number, React.FC][] = [[250, 760, PhoneIco], [800, 700, LaptopIco], [270, 1040, PlateIco]];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
      {items.map(([bx, by, Ico], i) => {
        const at = a + i * 0.35;
        const p = ramp(t, at, at + 0.4, BACK);
        if (p <= 0.01) return null;
        const fl = Math.sin(t * 2 + i) * 8;
        return (
          <g key={i}>
            {[0.3, 0.55, 0.78].map((q, j) => (
              <circle key={j} cx={lerp(from[0], bx, q)} cy={lerp(from[1], by, q) + fl * q} r={(8 + j * 6) * p} fill="#fff" stroke={INK} strokeWidth={4} />
            ))}
            <g transform={`translate(${bx} ${by + fl}) scale(${p})`}>
              <ellipse rx={110} ry={86} fill="#fff" stroke={INK} strokeWidth={6} />
              <g transform="scale(1.3)"><Ico /></g>
            </g>
          </g>
        );
      })}
    </svg>
  );
};

// ---------------- diagram pai pecahan ----------------
export const Pie: React.FC<{ x: number; y: number; r: number; frac: number; t: number; k: number }> = ({ x, y, r, frac, t, k }) => {
  const a1 = -Math.PI / 2 + frac * Math.PI * 2;
  const big = frac > 0.5 ? 1 : 0;
  const wedge = frac >= 0.999 ? `M0,${-r} A${r},${r} 0 1 1 -0.1,${-r} Z` : `M0,0 L0,${-r} A${r},${r} 0 ${big} 1 ${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + 0.04 * k})`}>
      <circle r={r + 16} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.3 + 0.4 * k} />
      <circle r={r} fill="#2a2640" stroke={INK} strokeWidth={8} />
      {frac > 0.003 && <path d={wedge} fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
      <circle r={r} fill="none" stroke={INK} strokeWidth={8} />
    </g>
  );
};
/** pecahan bertumpuk: pembilang / garis / penyebut */
export const Frac: React.FC<{ n: number; d: number; size: number; color?: string }> = ({ n, d, size, color = "#fff" }) => (
  <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", ...F, fontWeight: 700, color, lineHeight: 1, textShadow: inkText(6) }}>
    <div style={{ fontSize: size }}>{n}</div>
    <div style={{ width: size * (d >= 10 ? 1.25 : 0.8), height: size * 0.11, background: color, borderRadius: 6, margin: `${size * 0.06}px 0`, boxShadow: `0 0 0 5px ${INK}` }} />
    <div style={{ fontSize: size }}>{d}</div>
  </div>
);

// ---------------- interior masjid ----------------
/** dinding + deretan lengkung + jendela lengkung (tanpa kusen) + karpet bergaris sejajar + pintu bercahaya kanan */
export const MosqueInside: React.FC<{ t: number; door: number; floor: number }> = ({ t, door, floor }) => {
  const arches = [0, 1, 2, 3, 4];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="mwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a5c" /><stop offset="1" stopColor="#6a4a6a" /></linearGradient>
        <linearGradient id="mdoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff1c8" stopOpacity={0.55} /><stop offset="0.6" stopColor="#ffe7a3" stopOpacity={0.95} /><stop offset="1" stopColor="#fffaf0" /></linearGradient>
        <linearGradient id="mspill" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#ffe7a3" stopOpacity={0.45} /><stop offset="1" stopColor="#ffe7a3" stopOpacity={0} /></linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={floor} fill="url(#mwall)" />
      {arches.map((i) => {
        const cx = 60 + i * 230;
        return (
          <g key={i}>
            <path d={`M${cx - 80},${floor} L${cx - 80},${620} Q${cx - 80},${470} ${cx},${430} Q${cx + 80},${470} ${cx + 80},${620} L${cx + 80},${floor}`} fill="#2a1d48" stroke={INK} strokeWidth={4} opacity={0.7} />
            <path d={`M${cx - 40},${860} L${cx - 40},${700} Q${cx - 40},${620} ${cx},${600} Q${cx + 40},${620} ${cx + 40},${700} L${cx + 40},${860} Z`} fill="#8ab4ff" opacity={0.28} stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      <rect x={0} y={floor} width={1080} height={1920 - floor} fill="#7a2a36" />
      {new Array(9).fill(0).map((_, i) => <path key={i} d={`M0,${floor + 30 + i * 52} L1080,${floor + 30 + i * 52}`} stroke="#a8404c" strokeWidth={8} opacity={0.7} />)}
      {/* pintu bercahaya (Rasulullah ﷺ tidak digambar) */}
      <g opacity={door}>
        <path d={`M1080,${floor} L700,${floor + 300} L1080,${floor + 300} Z`} fill="url(#mspill)" />
        <path d={`M760,${floor} L760,${1000} Q760,${880} 850,${850} Q940,${880} 940,${1000} L940,${floor} Z`} fill="url(#mdoor)" stroke={INK} strokeWidth={6} />
      </g>
    </svg>
  );
};

/** cincin timer "tenang": terisi pelan, lalu centang */
export const CalmTimer: React.FC<{ x: number; y: number; t: number; a: number; dur: number; o: number }> = ({ x, y, t, a, dur, o }) => {
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + dur, (u) => u);
  const r = 74;
  const a1 = -Math.PI / 2 + p * Math.PI * 2 * 0.999;
  const d = `M0,${-r} A${r},${r} 0 ${p > 0.5 ? 1 : 0} 1 ${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)}`;
  const done = ramp(t, a + dur, a + dur + 0.3, BACK);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <circle r={r} fill="rgba(8,6,24,0.8)" stroke="#3a3656" strokeWidth={22} />
      {p > 0.01 && <path d={d} stroke={TEAL} strokeWidth={22} fill="none" strokeLinecap="round" />}
      <circle r={r + 14} fill="none" stroke={INK} strokeWidth={4} />
      <text x={0} y={12} textAnchor="middle" style={{ ...F, fontWeight: 700 }} fontSize={34} fill="#fff" opacity={1 - done}>tenang</text>
      {done > 0.01 && <g transform={`scale(${done})`}><path d="M-26,0 L-8,20 L28,-20" stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    </g>
  );
};

/** titik anggota sujud: lingkaran bercahaya + nomor */
export const Point: React.FC<{ x: number; y: number; n: string; t: number; at: number; c?: string; below?: boolean }> = ({ x, y, n, t, at, c = GOLD, below = false }) => {
  const p = ramp(t, at, at + 0.35, BACK);
  if (p <= 0.01) return null;
  const k = 0.5 + 0.5 * Math.sin((t - at) * 5);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={30 + 10 * k} fill={c} opacity={0.25 * p} />
      <circle r={16 * p} fill={c} stroke={INK} strokeWidth={4} />
      <g transform={`translate(0 ${below ? 66 : -58}) scale(${p})`}>
        {below && <path d="M0,-50 L0,-24" stroke={INK} strokeWidth={4} />}
        <circle r={n.length > 1 ? 34 : 26} fill="#fff" stroke={INK} strokeWidth={5} />
        <text x={0} y={11} textAnchor="middle" style={{ ...F, fontWeight: 700 }} fontSize={n.length > 1 ? 26 : 30} fill={INK}>{n}</text>
      </g>
    </g>
  );
};

/** balok sunnah yang terbang ke celah cincin */
export const SunnahBlock: React.FC<{ from: [number, number]; to: [number, number]; t: number; a: number; label: string }> = ({ from, to, t, a, label }) => {
  const p = ramp(t, a, a + 0.6, (u) => 1 - Math.pow(1 - u, 3));
  const appear = ramp(t, a - 0.5, a - 0.2, BACK);
  if (appear <= 0.01 || p >= 0.999) return null;
  const x = lerp(from[0], to[0], p), y = lerp(from[1], to[1], p) - Math.sin(Math.PI * p) * 80;
  return (
    <div style={{ position: "absolute", left: x - 90, top: y - 30, width: 180, height: 60, borderRadius: 18, background: TEAL, border: `5px solid ${INK}`, boxShadow: `0 6px 0 ${INK}, 0 0 24px ${TEAL}`,
      display: "flex", alignItems: "center", justifyContent: "center", ...F, fontWeight: 700, fontSize: label.length > 8 ? 25 : 29, color: INK, scale: String(appear * (1 - 0.5 * p)) }}>{label}</div>
  );
};

export const bokeh = (i: number) => random(`bk${i}`);
