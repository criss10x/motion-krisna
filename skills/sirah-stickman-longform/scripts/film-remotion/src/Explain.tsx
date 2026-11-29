// Grafik penjelas "seperti kepada bayi": peta, bagan suku, kartu tokoh, kamus kecil, tahukah kamu, garis waktu.
// Semua teks digambar di sini (bukan di gambar AI) supaya ejaannya benar. Waktu dalam detik relatif segmen.
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { BANGERS, READEX, C, useT } from "./Fx";
import { AMIRI } from "./Kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const BACK = Easing.out(Easing.back(1.7));
const ease = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: OUT });
const popAt = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: BACK });
const fadeOut = (t: number, until: number) => interpolate(t, [until, until + 0.35], [1, 0], clamp);
const TXT = `${READEX}, ${AMIRI}`;
const PAPER = "#EAD9B2";
const BROWN = "#6B4A2B";
const HEAD = "#F3E7CF";

// ---------- ikon SVG kecil (gaya komik, garis tinta tebal) ----------
const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Sc: React.FC<{ x: number; y: number; s?: number; o?: number; children: React.ReactNode }> = ({ x, y, s = 1, o = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{children}</g>
);
export const Rumah: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <rect x={-22} y={-30} width={44} height={34} fill="#E9D3A8" {...ink} />
    <rect x={22} y={-24} width={12} height={28} fill="#C9A978" {...ink} />
    <rect x={-6} y={-12} width={12} height={16} fill={BROWN} {...ink} strokeWidth={3} />
  </Sc>
);
export const Benteng: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = C.indigo }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-30 0 V-62 H-22 V-72 H-12 V-62 H-4 V-72 H6 V-62 H14 V-72 H24 V-62 H30 V0 Z" fill={fill} {...ink} />
    <path d="M-9 0 V-18 A9 9 0 0 1 9 -18 V0 Z" fill={C.ink} />
    <rect x={-4} y={-50} width={8} height={12} fill={C.ink} />
  </Sc>
);
export const Kurma: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M0 0 Q4 -30 0 -60" fill="none" stroke={BROWN} strokeWidth={8} strokeLinecap="round" />
    {[-150, -115, -65, -30, 15, 200].map((a, i) => {
      const r = (a * Math.PI) / 180;
      return <path key={i} d={`M0 -60 Q${Math.cos(r) * 22} ${-60 + Math.sin(r) * 22 - 10} ${Math.cos(r) * 40} ${-60 + Math.sin(r) * 40 + 8}`} fill="none" stroke="#3E7A3A" strokeWidth={7} strokeLinecap="round" />;
    })}
  </Sc>
);
export const Tenda: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = C.crimson }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-30 0 L0 -40 L30 0 Z" fill={fill} {...ink} />
    <path d="M0 -40 L-8 0 M0 -40 L8 0" fill="none" {...ink} strokeWidth={3} />
  </Sc>
);
export const Gulungan: React.FC<{ x: number; y: number; s?: number; robek?: number }> = ({ x, y, s = 1, robek = 0 }) => {
  const g = robek * 26; // celah sobekan
  return (
    <Sc x={x} y={y} s={s}>
      <g transform={`translate(${-g / 2} 0) rotate(${-robek * 10})`}>
        <path d="M-44 -30 H0 L-6 -18 L4 -6 L-4 6 L6 18 L0 30 H-44 Z" fill="#F4E6C4" {...ink} />
        <rect x={-54} y={-34} width={14} height={68} rx={7} fill="#D9BB86" {...ink} />
        <path d="M-34 -14 H-10 M-34 0 H-14 M-34 14 H-12" stroke={BROWN} strokeWidth={3} />
      </g>
      <g transform={`translate(${g / 2} 0) rotate(${robek * 10})`}>
        <path d="M44 -30 H0 L-6 -18 L4 -6 L-4 6 L6 18 L0 30 H44 Z" fill="#F4E6C4" {...ink} />
        <rect x={40} y={-34} width={14} height={68} rx={7} fill="#D9BB86" {...ink} />
        <path d="M10 -14 H34 M14 0 H34 M12 14 H34" stroke={BROWN} strokeWidth={3} />
      </g>
    </Sc>
  );
};
// sosok stickman tanpa wajah (hanya untuk tokoh yang boleh digambar)
export const Sosok: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = C.indigo }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-26 0 L-18 -58 Q0 -70 18 -58 L26 0 Z" fill={fill} {...ink} />
    <circle cx={0} cy={-82} r={22} fill={HEAD} {...ink} />
    <path d="M-22 -92 Q0 -116 22 -92 L24 -84 Q0 -96 -24 -84 Z" fill={fill} {...ink} strokeWidth={3} />
  </Sc>
);
const OKER = "#C8913F";
const BADUI = "#5A3B22";
export const Kerudung: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = "#8A7058" }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-30 0 L-22 -62 Q-24 -104 0 -108 Q24 -104 22 -62 L30 0 Z" fill={fill} {...ink} />
    <path d="M-20 -66 Q0 -58 20 -66" fill="none" stroke={C.ink} strokeWidth={3} opacity={0.5} />
  </Sc>
);
export const Sandal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <ellipse cx={-14} cy={0} rx={11} ry={24} fill="#B5824A" {...ink} />
    <ellipse cx={14} cy={4} rx={11} ry={24} fill="#B5824A" {...ink} />
    <path d="M-23 -6 Q-14 -16 -5 -6 M5 -2 Q14 -12 23 -2" fill="none" stroke={BROWN} strokeWidth={4} />
  </Sc>
);
const Unta: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-30 0 V-22 Q-34 -40 -16 -44 Q-6 -62 6 -44 Q14 -40 18 -30 L30 -46 L40 -44 L34 -26 Q24 -16 22 -10 V0 M-24 0 V-14 M14 0 V-12" fill="#D9A866" {...ink} strokeWidth={3} />
  </g>
);
const Perisai: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M0 -60 L44 -44 Q44 10 0 34 Q-44 10 -44 -44 Z" fill={C.ivory} {...ink} />
    <path d="M0 -44 L28 -34 Q28 2 0 18 Q-28 2 -28 -34 Z" fill={C.gold} {...ink} strokeWidth={3} />
    <path d="M-30 30 L30 -40" stroke={BROWN} strokeWidth={6} strokeLinecap="round" />
    <path d="M30 -40 L22 -26 L36 -30 Z" fill={C.ink} />
  </Sc>
);
const Tangan: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-18 30 V-12 Q-18 -20 -10 -20 Q-4 -20 -4 -12 V-40 Q-4 -48 4 -48 Q12 -48 12 -40 V-6 Q30 -14 34 -2 L14 30 Z" fill={C.ivory} {...ink} />
  </Sc>
);
const Tiang: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <rect x={-22} y={-110} width={44} height={110} fill="#EFE3C8" {...ink} />
    <rect x={-32} y={-124} width={64} height={16} fill="#D8C49C" {...ink} />
    <rect x={-32} y={-4} width={64} height={14} fill="#D8C49C" {...ink} />
    <path d="M-22 -70 Q0 -60 22 -70 M-22 -54 Q0 -44 22 -54" fill="none" stroke={BROWN} strokeWidth={5} strokeLinecap="round" />
    <path d="M-10 -96 H10 M-10 -24 H10" stroke={C.gold} strokeWidth={4} />
  </Sc>
);
const Buku: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <svg width={44 * s} height={34 * s} viewBox="-24 -18 48 36">
    <path d="M0 -12 Q-10 -18 -22 -14 V14 Q-10 10 0 16 Q10 10 22 14 V-14 Q10 -18 0 -12 Z M0 -12 V16" fill={C.ivory} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
  </svg>
);

const label = (x: number, y: number, s: string, size: number, fill: string, anchor: "start" | "middle" | "end" = "middle", o = 1, sw = 5) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={BANGERS} fontSize={size} fill={fill} stroke={C.ink} strokeWidth={fill === C.ink ? 0 : sw}
    paintOrder="stroke" letterSpacing={2} opacity={o}>{s}</text>
);
const tag = (x: number, y: number, s: string, o: number, bg = C.gold, fg = C.ink, size = 30) => {
  const w = s.length * size * 0.56 + 34;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * o})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.45} rx={8} fill={bg} stroke={C.ink} strokeWidth={4} />
      <text x={0} y={0} textAnchor="middle" fontFamily={BANGERS} fontSize={size} fill={fg} letterSpacing={2}>{s}</text>
    </g>
  );
};

// ---------- latar kertas penuh layar dengan pita judul ----------
const Kertas: React.FC<{ title: string; at: number; until: number; children: React.ReactNode; note?: string }> = ({ title, at, until, children, note }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = ease(t, at, 0.45);
  const o = p * fadeOut(t, until);
  return (
    <AbsoluteFill style={{ opacity: o, transform: `scale(${0.96 + 0.04 * p})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${PAPER} 40%, #CDB27E 100%)` }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <rect x={24} y={24} width={1872} height={1032} rx={18} fill="none" stroke={BROWN} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={0.5} />
        {children}
        {note ? <text x={60} y={1040} fontFamily={READEX} fontWeight={500} fontSize={22} fill={BROWN} opacity={0.8}>{note}</text> : null}
      </svg>
      <div style={{ position: "absolute", top: 34, left: "50%", transform: `translateX(-50%) translateY(${(1 - p) * -30}px)`, background: C.ink, color: C.gold,
        fontFamily: BANGERS, fontSize: 56, letterSpacing: 4, padding: "6px 40px 0", borderRadius: 10, boxShadow: `6px 6px 0 ${C.crimson}`, whiteSpace: "nowrap" }}>{title}</div>
    </AbsoluteFill>
  );
};

// ---------- 1. Peta Madinah saat Khandaq ----------
export const PetaMadinah: React.FC<{ at: number; until: number; k: { parit: number; harrah: number; kurma: number; quraizhah: number; robek: number } }> = ({ at, until, k }) => {
  const t = useT();
  const pParit = ease(t, k.parit, 1.0);
  const pHar = ease(t, k.harrah, 0.6);
  const pKur = ease(t, k.kurma, 0.6);
  const pQ = popAt(t, k.quraizhah, 0.45);
  const pR = ease(t, k.robek, 0.7);
  const arrow = ease(t, k.robek + 0.3, 0.8);
  const pulse = t > k.robek + 1.1 ? ((t - k.robek - 1.1) % 0.9) / 0.9 : -1;
  const houses: [number, number][] = [[-60, -40], [0, -52], [60, -38], [-90, 10], [-30, 4], [30, 0], [90, 12], [-50, 52], [10, 50], [70, 56]];
  const fx = 1440, fy = 820; // benteng Quraizhah
  const ax = fx - 30 - (fx - 30 - 1040) * arrow, ay = fy - 20 - (fy - 20 - 610) * arrow;
  return (
    <Kertas title="MADINAH SAAT PERANG KHANDAQ" at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      {/* Uhud + pasukan Ahzab */}
      <path d="M700 230 L820 150 L900 185 L980 120 L1080 180 L1150 160 L1240 230 Z" fill="#A9845A" {...ink} />
      {label(1265, 205, "GUNUNG UHUD", 34, C.ivory, "start")}
      {[650, 730, 810, 890, 970, 1050, 1130, 1210, 1290].map((x, i) => <Tenda key={i} x={x} y={300 + (i % 2) * 14} s={0.9} />)}
      {label(615, 290, "PASUKAN AHZAB", 38, "#FF7A7A", "end")}
      {/* harrah barat & timur */}
      <g opacity={pHar}>
        <polygon points="230,360 400,330 500,400 540,540 520,720 450,880 310,900 220,780 190,560" fill="#3A3530" {...ink} />
        <polygon points="1420,330 1590,300 1700,410 1720,580 1660,700 1520,720 1430,650 1400,470" fill="#3A3530" {...ink} />
        {[[300, 470], [420, 520], [350, 640], [460, 680], [290, 780], [1480, 400], [1600, 460], [1660, 580], [1520, 620], [1450, 520]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={7} fill="#6A625A" />
        ))}
        {label(370, 600, "BATU HITAM", 34, C.ivory)}
        {label(1560, 530, "BATU HITAM", 34, C.ivory)}
      </g>
      {/* kota */}
      {houses.map(([dx, dy], i) => <Rumah key={i} x={960 + dx} y={590 + dy} s={1} />)}
      {label(960, 700, "MADINAH", 52, C.ivory)}
      {/* parit */}
      <path d="M540 440 Q960 330 1400 440" fill="none" stroke={BROWN} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pParit} />
      <path d="M540 440 Q960 330 1400 440" fill="none" stroke="#2A1C10" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pParit} />
      {label(960, 430, "PARIT", 40, C.gold, "middle", pParit)}
      {/* kebun kurma */}
      <g opacity={pKur}>
        {[[640, 860], [710, 830], [780, 880], [850, 835], [920, 875], [580, 900], [985, 845]].map(([x, y], i) => <Kurma key={i} x={x} y={y} s={0.9} />)}
        {label(780, 965, "KEBUN KURMA", 36, C.ivory)}
      </g>
      {/* Bani Quraizhah */}
      <g opacity={Math.min(1, pQ * 1.4)} transform={`translate(${fx} ${fy}) scale(${0.5 + 0.5 * pQ}) translate(${-fx} ${-fy})`}>
        <Benteng x={fx - 40} y={fy + 30} s={1.05} />
        <Benteng x={fx + 50} y={fy + 50} s={0.95} />
        <Benteng x={fx + 130} y={fy + 20} s={0.85} />
        {label(fx + 50, fy + 110, "BANI QURAIZHAH", 40, "#AFC0FF")}
        <Gulungan x={fx + 270} y={fy - 50} s={0.9} robek={pR} />
        {tag(fx + 270, fy + 20, pR > 0.5 ? "JANJI DIROBEK" : "DIJAGA JANJI", 1, pR > 0.5 ? C.crimson : C.gold, pR > 0.5 ? C.ivory : C.ink, 28)}
      </g>
      {/* pengkhianatan: panah dari belakang */}
      {arrow > 0 ? (
        <g>
          <line x1={fx - 30} y1={fy - 20} x2={ax} y2={ay} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
          <line x1={fx - 30} y1={fy - 20} x2={ax} y2={ay} stroke={C.crimson} strokeWidth={13} strokeLinecap="round" />
          {arrow > 0.9 ? <polygon points="1040,610 1085,612 1060,650" fill={C.crimson} {...ink} transform="rotate(-8 1060 625)" /> : null}
        </g>
      ) : null}
      {pulse >= 0 ? <circle cx={960} cy={580} r={60 + 120 * pulse} fill="none" stroke={C.crimson} strokeWidth={8} opacity={1 - pulse} /> : null}
      {t > k.robek + 1.1 ? (
        <g transform={`translate(1180 850) rotate(-6) scale(${0.5 + 0.5 * popAt(t, k.robek + 1.1)})`}>
          {label(0, 0, "PINTU BELAKANG", 54, C.ivory, "middle", 1, 7)}
          {label(0, 58, "TERBUKA!", 54, "#FF7A7A", "middle", 1, 7)}
        </g>
      ) : null}
      {/* kompas */}
      <g transform="translate(1810 960)">
        <circle r={44} fill={PAPER} {...ink} />
        <polygon points="0,-36 11,0 0,-8 -11,0" fill={C.crimson} stroke={C.ink} strokeWidth={2} />
        <polygon points="0,36 11,0 0,8 -11,0" fill={C.ink} />
        {label(0, -54, "U", 30, C.ink)}
      </g>
    </Kertas>
  );
};

// ---------- 2. Bagan penduduk Madinah ----------
type Badge = { name: string; sub: string; x: number; y: number; fill: string };
export const SukuMadinah: React.FC<{ at: number; until: number; k: { arab: number; yahudi: number; qainuqa: number; nadhir: number; tinggal: number; sekutu: number } }> = ({ at, until, k }) => {
  const t = useT();
  const A: Badge[] = [
    { name: "AUS", sub: "suku Arab", x: 560, y: 470, fill: C.ivory },
    { name: "KHAZRAJ", sub: "suku Arab", x: 560, y: 720, fill: C.ivory },
  ];
  const Y: Badge[] = [
    { name: "BANI QAINUQA", sub: "suku Yahudi", x: 1360, y: 380, fill: C.indigo },
    { name: "BANI NADHIR", sub: "suku Yahudi", x: 1360, y: 600, fill: C.indigo },
    { name: "BANI QURAIZHAH", sub: "suku Yahudi", x: 1360, y: 820, fill: C.indigo },
  ];
  const badge = (b: Badge, when: number, dim = 0, glow = 0) => {
    const p = popAt(t, when);
    return (
      <g key={b.name} opacity={Math.min(1, p * 1.4) * (1 - 0.55 * dim)} transform={`translate(${b.x} ${b.y}) scale(${0.6 + 0.4 * p})`}>
        {glow > 0 ? <rect x={-300} y={-82} width={600} height={164} rx={26} fill="none" stroke={C.gold} strokeWidth={14 * glow} opacity={0.9} /> : null}
        <rect x={-280} y={-66} width={560} height={132} rx={20} fill="#F6EBD2" {...ink} strokeWidth={5} />
        <Sosok x={-215} y={50} s={0.62} fill={b.fill} />
        <Sosok x={-170} y={56} s={0.55} fill={b.fill} />
        <text x={-115} y={6} fontFamily={BANGERS} fontSize={b.name.length > 10 ? 50 : 60} fill={C.ink} letterSpacing={2}>{b.name}</text>
        <text x={-113} y={44} fontFamily={READEX} fontWeight={500} fontSize={26} fill={BROWN}>{b.sub}</text>
      </g>
    );
  };
  const cap = (x: number, y: number, s: string, when: number) => {
    const p = popAt(t, when, 0.3);
    if (p <= 0) return null;
    return (
      <g transform={`translate(${x} ${y}) rotate(-6) scale(${1.6 - 0.6 * p})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-125} y={-34} width={250} height={58} rx={6} fill="#F6EBD2" stroke={C.crimson} strokeWidth={6} />
        <text x={0} y={13} textAnchor="middle" fontFamily={BANGERS} fontSize={40} fill={C.crimson} letterSpacing={3}>{s}</text>
      </g>
    );
  };
  const sk = ease(t, k.sekutu, 0.9);
  const tg = popAt(t, k.tinggal);
  return (
    <Kertas title="PENDUDUK MADINAH" at={at} until={until}>
      <g opacity={ease(t, k.arab)}>{label(560, 262, "ARAB · ANSHAR", 50, C.ivory)}</g>
      <g opacity={ease(t, k.yahudi)}>{label(1360, 262, "YAHUDI", 50, "#AFC0FF")}</g>
      {/* garis sekutu lama Aus ↔ Quraizhah */}
      <path d="M840 490 C 980 520, 960 800, 1080 820" fill="none" stroke={BROWN} strokeWidth={7} strokeDasharray="18 14" strokeLinecap="round" opacity={sk} />
      {sk > 0.6 ? tag(960, 660, "SEKUTU LAMA", ease(t, k.sekutu + 0.5), C.ivory, C.ink, 30) : null}
      {A.map((b) => badge(b, k.arab + 0.3 + A.indexOf(b) * 0.25))}
      {badge(Y[0], k.yahudi + 0.3, ease(t, k.qainuqa + 0.2))}
      {badge(Y[1], k.yahudi + 0.55, ease(t, k.nadhir + 0.2))}
      {badge(Y[2], k.yahudi + 0.8, 0, tg)}
      {cap(1500, 450, "DIUSIR · 2 H", k.qainuqa)}
      {cap(1500, 670, "DIUSIR · 4 H", k.nadhir)}
      {tg > 0 ? tag(1360, 948, "TETAP TINGGAL, AMAN", tg, C.gold, C.ink, 32) : null}
    </Kertas>
  );
};

// ---------- 3. Kartu tokoh "Siapa dia?" (kanan layar) ----------
export const KartuTokoh: React.FC<{ at: number; until: number; name: string; role: string[]; icon: "nila" | "perisai" | "tangan" | "oker" | "badui" | "kerudung" | "abu" | "bayangan" | "gulungan"; x?: number; y?: number }> = ({
  at, until, name, role, icon, x = 1290, y = 180,
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.45);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 560, opacity: o, transform: `translateX(${(1 - p) * 80}px) rotate(1.5deg)`,
      background: "#F6EBD2", border: `6px solid ${C.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${icon === "nila" ? C.indigo : C.gold}, 0 0 40px rgba(0,0,0,0.5)`, overflow: "hidden" }}>
      <div style={{ background: C.ink, color: C.gold, fontFamily: BANGERS, fontSize: 34, letterSpacing: 4, padding: "6px 20px 0" }}>KENALI TOKOHNYA</div>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px 18px" }}>
        <svg width={140} height={150} viewBox="-70 -130 140 150" style={{ flexShrink: 0, background: icon === "nila" ? "#DCE2FA" : icon === "kerudung" ? "#EADFD0" : "#FBE9B0", borderRadius: 12, border: `4px solid ${C.ink}` }}>
          {icon === "gulungan" ? <Gulungan x={0} y={-50} s={1.2} /> : icon === "abu" ? <Sosok x={0} y={12} s={1.1} fill="#8E8A84" /> : icon === "bayangan" ? <g opacity={0.75}><Sosok x={0} y={12} s={0.85} fill="#2A2420" /></g> : icon === "nila" ? <Sosok x={0} y={12} s={1.1} /> : icon === "oker" ? <Sosok x={0} y={12} s={1.1} fill={OKER} /> : icon === "badui" ? <Sosok x={0} y={12} s={1.1} fill={BADUI} /> : icon === "kerudung" ? <Kerudung x={0} y={12} s={1.1} /> : icon === "perisai" ? <Perisai x={0} y={-48} s={1.15} /> : <Tangan x={0} y={-50} s={1.6} />}
        </svg>
        <div>
          <div style={{ fontFamily: BANGERS, fontSize: name.length > 16 ? 44 : 52, lineHeight: 1, color: C.ink, letterSpacing: 1.5 }}>{name}</div>
          {role.map((r, i) => (
            <div key={i} style={{ fontFamily: TXT, fontWeight: 500, fontSize: 25, lineHeight: 1.3, color: "#3B2A1A", marginTop: 6 }}>• {r}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ---------- 4. Kamus kecil (kiri atas) ----------
export const Kamus: React.FC<{ at: number; until: number; term: string; def: string; x?: number; y?: number }> = ({ at, until, term, def, x = 70, y = 190 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.4);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 600, opacity: o, transform: `translateX(${(1 - p) * -70}px) rotate(-1.5deg)`,
      background: "rgba(20,16,12,0.9)", border: `5px solid ${C.gold}`, borderRadius: 16, padding: "12px 24px 20px", boxShadow: "0 0 40px rgba(0,0,0,0.6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: READEX, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: C.gold }}>
        <Buku /> KAMUS KECIL
      </div>
      <div style={{ fontFamily: BANGERS, fontSize: 70, letterSpacing: 3, color: C.ivory, lineHeight: 1.05, marginTop: 4, textShadow: `4px 4px 0 ${C.crimson}` }}>{term}</div>
      <div style={{ fontFamily: TXT, fontWeight: 500, fontSize: 32, lineHeight: 1.3, color: C.ivory, marginTop: 6 }}>{def}</div>
    </div>
  );
};

// ---------- 5. Tahukah kamu? (kiri, kertas kuning) ----------
export const TahukahKamu: React.FC<{ at: number; until: number; text: string; icon?: "tiang"; x?: number; y?: number }> = ({ at, until, text, icon, x = 70, y = 190 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.45);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 660, opacity: o, transform: `scale(${0.7 + 0.3 * p}) rotate(-2deg)`, transformOrigin: "0% 0%",
      background: C.gold, border: `6px solid ${C.ink}`, borderRadius: 16, boxShadow: `10px 10px 0 ${C.crimson}`, display: "flex", gap: 16, padding: "16px 22px 20px" }}>
      {icon === "tiang" ? (
        <svg width={120} height={170} viewBox="-60 -150 120 170" style={{ flexShrink: 0 }}><Tiang x={0} y={6} s={1.1} /></svg>
      ) : null}
      <div>
        <div style={{ fontFamily: BANGERS, fontSize: 58, letterSpacing: 3, color: C.ink, lineHeight: 1 }}>TAHUKAH KAMU</div>
        <div style={{ fontFamily: TXT, fontWeight: 700, fontSize: 31, lineHeight: 1.32, color: C.ink, marginTop: 8 }}>{text}</div>
      </div>
    </div>
  );
};

// ---------- 6. Garis waktu (bawah layar) ----------
export const GarisWaktu: React.FC<{ at: number; until: number; items: { name: string; year: string }[]; active: number; tagText?: string }> = ({ at, until, items, active, tagText = "EPISODE INI" }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = ease(t, at, 0.8);
  const o = fadeOut(t, until) * Math.min(1, p * 2);
  const x0 = 360, x1 = 1560, n = items.length;
  const X = (i: number) => x0 + ((x1 - x0) * i) / (n - 1);
  const pulse = ((t - at) % 1) / 1;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", opacity: o }}>
      <rect x={x0 - 80} y={892} width={x1 - x0 + 160} height={150} rx={20} fill="rgba(20,16,12,0.82)" stroke={C.gold} strokeWidth={4} />
      <line x1={x0} y1={968} x2={x0 + (x1 - x0) * p} y2={968} stroke={C.sand} strokeWidth={8} strokeLinecap="round" />
      {items.map((it, i) => {
        const on = i === active;
        const vis = p >= i / (n - 1) - 0.02 ? 1 : 0;
        return (
          <g key={i} opacity={vis}>
            {on ? <circle cx={X(i)} cy={968} r={18 + 26 * pulse} fill="none" stroke={C.crimson} strokeWidth={5} opacity={1 - pulse} /> : null}
            <circle cx={X(i)} cy={968} r={on ? 18 : 12} fill={on ? C.crimson : C.ivory} stroke={C.ink} strokeWidth={4} />
            <text x={X(i)} y={940} textAnchor="middle" fontFamily={READEX} fontWeight={700} fontSize={on ? 28 : 24} fill={on ? C.gold : C.ivory}>{it.name}</text>
            <text x={X(i)} y={1012} textAnchor="middle" fontFamily={BANGERS} fontSize={30} fill={C.sand} letterSpacing={2}>{it.year}</text>
          </g>
        );
      })}
      {p > 0.95 ? tag(X(active), 862, tagText, popAt(t, at + 0.9), C.crimson, C.ivory, 28) : null}
    </svg>
  );
};

// ---------- 7. Tiga baris besar ("bukan karena …" ✗ / ✓) ----------
export const TigaBaris: React.FC<{ until: number; lines: { text: string; ok: boolean; at: number }[]; y?: number }> = ({ until, lines, y = 300 }) => {
  const t = useT();
  if (t < lines[0].at - 0.05 || t > until + 0.4) return null;
  const o = fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1920, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: o }}>
      {lines.map((l, i) => {
        const p = popAt(t, l.at, 0.35);
        if (p <= 0) return <div key={i} style={{ height: 120 }} />;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 28, transform: `scale(${0.5 + 0.5 * p})`, opacity: Math.min(1, p * 1.5),
            background: "rgba(20,16,12,0.86)", border: `5px solid ${l.ok ? C.gold : "#6B5A48"}`, borderRadius: 18, padding: "8px 40px 4px" }}>
            <div style={{ fontFamily: BANGERS, fontSize: l.ok ? 96 : 84, letterSpacing: 4, color: l.ok ? C.gold : C.ivory, lineHeight: 1.1,
              textDecoration: l.ok ? "none" : `line-through 8px ${C.crimson}` }}>{l.text}</div>
            <div style={{ fontFamily: BANGERS, fontSize: 100, color: l.ok ? "#7CD67C" : "#FF5A5A", lineHeight: 1, WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill" }}>
              {l.ok ? "✓" : "✗"}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- 8. Perbandingan dua kolom (bawah layar) ----------
type Kolom = { title: string; lines: string[]; good: boolean };
export const Perbandingan: React.FC<{ at: number; at2: number; until: number; left: Kolom; right: Kolom }> = ({ at, at2, until, left, right }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const o = fadeOut(t, until);
  const card = (k: Kolom, when: number, x: number, rot: number) => {
    const p = popAt(t, when, 0.4);
    if (p <= 0) return null;
    return (
      <div style={{ position: "absolute", left: x, top: 560, width: 700, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 80}px) rotate(${rot}deg)`,
        background: k.good ? C.gold : "#2A2420", border: `6px solid ${C.ink}`, borderRadius: 18, boxShadow: `10px 10px 0 ${k.good ? C.crimson : "#000"}`, padding: "14px 30px 22px" }}>
        <div style={{ fontFamily: BANGERS, fontSize: 70, letterSpacing: 3, color: k.good ? C.ink : C.ivory, lineHeight: 1 }}>{k.title}</div>
        {k.lines.map((l, i) => (
          <div key={i} style={{ fontFamily: TXT, fontWeight: 700, fontSize: 38, color: k.good ? C.ink : C.ivory, marginTop: 10 }}>{l}</div>
        ))}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {card(left, at, 170, -2)}
      {card(right, at2, 1050, 2)}
      <div style={{ position: "absolute", left: 912, top: 650, fontFamily: BANGERS, fontSize: 90, color: C.ivory, WebkitTextStroke: `5px ${C.ink}`, paintOrder: "stroke fill",
        opacity: ease(t, at2, 0.3) }}>VS</div>
    </AbsoluteFill>
  );
};

// ---------- 9. Ringkasan tiga panel komik (layar penuh kertas) ----------
const Timbangan: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <Sc x={x} y={y} s={s}>
    <rect x={-40} y={70} width={80} height={14} rx={4} fill={BROWN} {...ink} />
    <rect x={-6} y={-60} width={12} height={132} fill="#C9A23A" {...ink} />
    <g transform={`rotate(${tilt})`}>
      <rect x={-90} y={-66} width={180} height={10} rx={4} fill="#C9A23A" {...ink} />
      <path d="M-80 -56 L-104 6 M-80 -56 L-56 6 M80 -56 L56 6 M80 -56 L104 6" stroke={C.ink} strokeWidth={3} />
      <path d="M-112 6 Q-80 30 -48 6 Z" fill="#E2BE52" {...ink} />
      <path d="M48 6 Q80 30 112 6 Z" fill="#E2BE52" {...ink} />
    </g>
    <circle cx={0} cy={-66} r={10} fill={C.gold} {...ink} />
  </Sc>
);
const Salaman: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <path d="M-120 20 L-30 -10 L10 10 L-10 30 Z" fill={C.ivory} {...ink} />
    <path d="M120 20 L30 -10 L-10 10 L10 30 Z" fill="#7F8FE0" {...ink} />
    <circle cx={0} cy={10} r={26} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="6 10" />
  </Sc>
);
export const RingkasanTiga: React.FC<{ at: number; until: number; k: [number, number, number] }> = ({ at, until, k }) => {
  const t = useT();
  const panels: { title: string; icon: React.ReactNode }[] = [
    { title: "BERJANJI", icon: <><Gulungan x={0} y={40} s={1.3} /><Salaman x={0} y={-60} s={0.9} /></> },
    { title: "BERKHIANAT", icon: <Gulungan x={0} y={0} s={1.6} robek={1} /> },
    { title: "DIADILI", icon: <Timbangan x={0} y={-10} s={1.25} /> },
  ];
  return (
    <Kertas title="RINGKASNYA" at={at} until={until}>
      {panels.map((p, i) => {
        const q = popAt(t, k[i], 0.45);
        const cx = 400 + i * 560;
        return (
          <g key={i} opacity={Math.min(1, q * 1.4)} transform={`translate(${cx} 560) scale(${0.6 + 0.4 * q}) rotate(${[-2, 1.5, -1][i]})`}>
            <rect x={-240} y={-300} width={480} height={560} rx={18} fill="#F6EBD2" stroke={C.ink} strokeWidth={7} />
            <circle cx={-190} cy={-250} r={38} fill={C.crimson} stroke={C.ink} strokeWidth={5} />
            <text x={-190} y={-234} textAnchor="middle" fontFamily={BANGERS} fontSize={48} fill={C.ivory}>{i + 1}</text>
            <g transform="translate(0 -50) scale(1.4)">{p.icon}</g>
            <text x={0} y={200} textAnchor="middle" fontFamily={BANGERS} fontSize={76} fill={i === 1 ? C.crimson : C.ink} letterSpacing={3}>{p.title}</text>
            {i < 2 ? <text x={268} y={10} textAnchor="middle" fontFamily={BANGERS} fontSize={90} fill={BROWN} opacity={ease(t, k[i + 1], 0.3)}>›</text> : null}
          </g>
        );
      })}
    </Kertas>
  );
};

// ================= Episode Nabi 01: peta rute, bagan pengasuh =================
type Tempat = { name: string; x: number; y: number; at: number; color?: string; big?: boolean; anchor?: "start" | "middle" | "end"; dx?: number; dy?: number };
type Rute = { from: number; to: number; at: number; dur?: number; label?: string };
const Gunung: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}><path d="M-60 0 L-20 -50 L0 -30 L24 -62 L64 0 Z" fill="#B08A5A" {...ink} strokeWidth={3} /></Sc>
);
export const PetaRute: React.FC<{ title: string; at: number; until: number; places: Tempat[]; legs: Rute[]; sea?: string; seaLabel?: [number, number];
  hills?: [number, number, number][]; tents?: [number, number][]; palms?: [number, number][]; note?: string; stamp?: { text: string; sub?: string; at: number; x: number; y: number } }> = ({
  title, at, until, places, legs, sea, seaLabel, hills = [], tents = [], palms = [], note = "Ilustrasi sederhana, tidak sesuai skala", stamp,
}) => {
  const t = useT();
  return (
    <Kertas title={title} at={at} until={until} note={note}>
      {sea ? <polygon points={sea} fill="#7FB2C9" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" /> : null}
      {sea && seaLabel ? label(seaLabel[0], seaLabel[1], "LAUT MERAH", 34, C.ivory) : null}
      {hills.map(([x, y, s], i) => <Gunung key={i} x={x} y={y} s={s} />)}
      {palms.map(([x, y], i) => <Kurma key={i} x={x} y={y} s={0.8} />)}
      {tents.map(([x, y], i) => <Tenda key={i} x={x} y={y} s={0.9} fill="#2A2420" />)}
      {legs.map((l, i) => {
        const A = places[l.from], B = places[l.to];
        const p = ease(t, l.at, l.dur ?? 1.6);
        if (p <= 0) return null;
        const mx = (A.x + B.x) / 2 + (B.y - A.y) * 0.12, my = (A.y + B.y) / 2 - (B.x - A.x) * 0.12;
        const d = `M${A.x} ${A.y} Q${mx} ${my} ${B.x} ${B.y}`;
        const q = p, cx = (1 - q) * (1 - q) * A.x + 2 * (1 - q) * q * mx + q * q * B.x, cy = (1 - q) * (1 - q) * A.y + 2 * (1 - q) * q * my + q * q * B.y;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={C.ink} strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            <path d={d} fill="none" stroke={C.crimson} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            {p < 1 ? <Unta x={cx} y={cy + 10} s={0.9} flip={B.x < A.x} /> : null}
            {l.label && p > 0.6 ? tag(mx, my - 20, l.label, ease(t, l.at + (l.dur ?? 1.6) * 0.6, 0.4), C.ink, C.gold, 28) : null}
          </g>
        );
      })}
      {places.map((pl, i) => {
        const q = popAt(t, pl.at, 0.4);
        if (q <= 0) return null;
        return (
          <g key={i} opacity={Math.min(1, q * 1.4)}>
            <circle cx={pl.x} cy={pl.y} r={(pl.big ? 20 : 14) * (0.6 + 0.4 * q)} fill={pl.color ?? C.gold} stroke={C.ink} strokeWidth={5} />
            {label(pl.x + (pl.dx ?? 0), pl.y + (pl.dy ?? -34), pl.name, pl.big ? 50 : 40, C.ivory, pl.anchor ?? "middle")}
          </g>
        );
      })}
      {stamp && t > stamp.at ? (
        <g transform={`translate(${stamp.x} ${stamp.y}) rotate(-5) scale(${0.5 + 0.5 * popAt(t, stamp.at)})`}>
          {label(0, 0, stamp.text, 60, C.gold, "middle", 1, 7)}
          {stamp.sub ? label(0, 50, stamp.sub, 36, C.ivory, "middle", 1, 6) : null}
        </g>
      ) : null}
      <g transform="translate(1810 960)">
        <circle r={44} fill={PAPER} {...ink} />
        <polygon points="0,-36 11,0 0,-8 -11,0" fill={C.crimson} stroke={C.ink} strokeWidth={2} />
        <polygon points="0,36 11,0 0,8 -11,0" fill={C.ink} />
        {label(0, -54, "U", 30, C.ink)}
      </g>
    </Kertas>
  );
};

// Bagan "Yang mengasuhnya": tengah = nama beliau (tanpa sosok), kiri 3 ibu, kanan 3 ayah, bawah bibi.
type Pengasuh = { name: string; sub: string; at: number };
export const BaganPengasuh: React.FC<{ at: number; until: number; ibu: Pengasuh[]; ayah: Pengasuh[]; extra?: Pengasuh }> = ({ at, until, ibu, ayah, extra }) => {
  const t = useT();
  const card = (p: Pengasuh, x: number, y: number, woman: boolean, key: string) => {
    const q = popAt(t, p.at, 0.4);
    if (q <= 0) return null;
    return (
      <g key={key} opacity={Math.min(1, q * 1.4)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * q})`}>
        <rect x={-250} y={-62} width={500} height={124} rx={16} fill="#F6EBD2" stroke={C.ink} strokeWidth={5} />
        <rect x={-238} y={-50} width={100} height={100} rx={12} fill={woman ? "#EADFD0" : "#FBE9B0"} stroke={C.ink} strokeWidth={4} />
        {woman ? <Kerudung x={-188} y={44} s={0.78} /> : <Sosok x={-188} y={44} s={0.72} fill={key === "a0" ? BADUI : OKER} />}
        <text x={-118} y={-6} fontFamily={BANGERS} fontSize={44} fill={C.ink} letterSpacing={1.5}>{p.name}</text>
        <text x={-118} y={34} fontFamily={TXT} fontWeight={500} fontSize={26} fill="#3B2A1A">{p.sub}</text>
      </g>
    );
  };
  const pc = popAt(t, at + 0.3, 0.5);
  return (
    <Kertas title="YANG MENGASUHNYA" at={at} until={until} note="Tanpa gambar sosok Nabi ﷺ, sesuai adab">
      {label(420, 215, "3 IBU", 60, C.gold)}
      {label(1500, 215, "3 AYAH", 60, C.gold)}
      {ibu.map((p, i) => card(p, 420, 330 + i * 170, true, `i${i}`))}
      {ayah.map((p, i) => card(p, 1500, 330 + i * 170, false, `a${i}`))}
      <g opacity={Math.min(1, pc * 1.4)} transform={`translate(960 500) scale(${0.6 + 0.4 * pc})`}>
        <circle r={150} fill={C.gold} stroke={C.ink} strokeWidth={7} />
        <circle r={128} fill="none" stroke={BROWN} strokeWidth={3} strokeDasharray="6 10" />
        <text x={0} y={-30} textAnchor="middle" fontFamily={BANGERS} fontSize={44} fill={C.ink} letterSpacing={2}>NABI</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={BANGERS} fontSize={50} fill={C.ink} letterSpacing={2}>MUHAMMAD</text>
        <text x={0} y={78} textAnchor="middle" fontFamily={AMIRI} fontSize={58} fill={C.crimson}>ﷺ</text>
      </g>
      {[...ibu.map((p, i) => ({ p, x: 670, y: 330 + i * 170 })), ...ayah.map((p, i) => ({ p, x: 1250, y: 330 + i * 170 }))].map(({ p, x, y }, i) => {
        const q = ease(t, p.at + 0.2, 0.4);
        return q > 0 ? <line key={i} x1={x} y1={y} x2={x + (960 - x) * 0.62 * q} y2={y + (500 - y) * 0.62 * q} stroke={BROWN} strokeWidth={5} strokeDasharray="10 10" /> : null;
      })}
      {extra ? card(extra, 960, 850, true, "x") : null}
    </Kertas>
  );
};

// ================= Episode Nabi 02 "Al-Amin": bagan keluarga, kain Hajar Aswad, Ka'bah dari atas, lingkaran dendam, Jazirah, ringkasan =================
// Bagan keluarga tanpa sosok: dua kotak orang tua di atas, kotak nama anak di bawah (wafat kecil diberi tanda).
type Anak = { name: string; at: number; wafat?: boolean };
export const BaganKeluarga: React.FC<{ at: number; until: number; anak: Anak[]; kWafat?: number }> = ({ at, until, anak, kWafat = 1e9 }) => {
  const t = useT();
  const p0 = popAt(t, at + 0.2, 0.45);
  const box = (x: number, y: number, top: string, sub: string, woman: boolean, q: number, key: string) => (
    <g key={key} opacity={Math.min(1, q * 1.4)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * q})`}>
      <rect x={-260} y={-70} width={520} height={140} rx={18} fill={woman ? "#EADFD0" : C.gold} stroke={C.ink} strokeWidth={6} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={BANGERS} fontSize={50} fill={C.ink} letterSpacing={2}>{top}</text>
      <text x={0} y={44} textAnchor="middle" fontFamily={TXT} fontWeight={700} fontSize={woman ? 28 : 40} fill={woman ? "#3B2A1A" : C.crimson}>{sub}</text>
    </g>
  );
  const n = anak.length, gap = 1640 / n;
  return (
    <Kertas title="KELUARGA YANG PALING BAHAGIA" at={at} until={until} note="Tanpa gambar sosok, sesuai adab">
      {box(620, 250, "NABI MUHAMMAD", "ﷺ", false, p0, "ayah")}
      {box(1300, 250, "KHADIJAH", "binti Khuwailid", true, p0, "ibu")}
      <g opacity={p0}>
        <path d="M960 228 c-22-30-66-12-44 22 l44 40 l44-40 c22-34-22-52-44-22 z" fill={C.crimson} stroke={C.ink} strokeWidth={5} />
        <line x1={960} y1={330} x2={960} y2={470} stroke={BROWN} strokeWidth={6} />
        <line x1={140 + gap / 2} y1={470} x2={140 + gap * (n - 0.5)} y2={470} stroke={BROWN} strokeWidth={6} opacity={ease(t, anak[0].at - 0.2, 0.5)} />
      </g>
      {anak.map((c, i) => {
        const q = popAt(t, c.at, 0.4);
        if (q <= 0) return null;
        const x = 140 + gap * (i + 0.5);
        const w = ease(t, kWafat, 0.5) * (c.wafat ? 1 : 0);
        return (
          <g key={i} opacity={Math.min(1, q * 1.4)} transform={`translate(${x} 640) scale(${0.6 + 0.4 * q})`}>
            <line x1={0} y1={-170} x2={0} y2={-80} stroke={BROWN} strokeWidth={6} />
            <rect x={-gap / 2 + 14} y={-80} width={gap - 28} height={170} rx={16} fill="#F6EBD2" stroke={C.ink} strokeWidth={5} />
            <text x={0} y={10} textAnchor="middle" fontFamily={BANGERS} fontSize={c.name.length > 10 ? 36 : 46} fill={C.ink} letterSpacing={1.5}>{c.name.toUpperCase()}</text>
            {w > 0 ? (
              <g opacity={w}>
                <rect x={-gap / 2 + 14} y={-80} width={gap - 28} height={170} rx={16} fill="rgba(60,40,30,0.35)" />
                <text x={0} y={62} textAnchor="middle" fontFamily={TXT} fontWeight={700} fontSize={24} fill={C.crimson}>wafat saat kecil</text>
              </g>
            ) : null}
          </g>
        );
      })}
    </Kertas>
  );
};

// Kain Hajar Aswad dilihat dari atas: batu di tengah, 4 ujung dipegang 4 suku, lalu kain terangkat.
export const DiagramKain: React.FC<{ at: number; until: number; kBatu: number; kSuku: number; kAngkat: number; suku: [string, string][] }> = ({ at, until, kBatu, kSuku, kAngkat, suku }) => {
  const t = useT();
  const pKain = ease(t, at + 0.2, 0.6);
  const pBatu = popAt(t, kBatu, 0.45);
  const lift = ease(t, kAngkat, 1.2);
  const corners: [number, number][] = [[560, 300], [1360, 300], [1360, 800], [560, 800]];
  return (
    <Kertas title="SEHELAI KAIN UNTUK SEMUA SUKU" at={at} until={until} note="Ilustrasi sederhana dilihat dari atas">
      <g transform={`translate(960 550) scale(${1 - 0.12 * lift}) translate(-960 -550)`}>
        <rect x={560} y={300} width={800 * pKain} height={500} fill="#F3E7CF" stroke={C.ink} strokeWidth={7} rx={10} />
        {pKain > 0.95 ? <rect x={600} y={340} width={720} height={420} fill="none" stroke={BROWN} strokeWidth={3} strokeDasharray="10 12" rx={8} /> : null}
        {pBatu > 0 ? (
          <g opacity={Math.min(1, pBatu * 1.4)} transform={`translate(960 ${550 - 30 * lift}) scale(${0.6 + 0.4 * pBatu})`}>
            <ellipse rx={110} ry={80} fill="#1C1A18" stroke={C.ink} strokeWidth={6} />
            <ellipse cx={-30} cy={-24} rx={34} ry={18} fill="#4A4642" />
          </g>
        ) : null}
        {pBatu > 0.5 ? label(960, 690, "HAJAR ASWAD", 46, C.ivory) : null}
      </g>
      {corners.map(([x, y], i) => {
        const q = popAt(t, kSuku + i * 0.35, 0.4);
        if (q <= 0) return null;
        const [name, col] = suku[i];
        const dx = x < 960 ? -1 : 1, dy = y < 550 ? -1 : 1;
        return (
          <g key={i} opacity={Math.min(1, q * 1.4)}>
            <circle cx={x} cy={y - 40 * lift} r={34 * (0.6 + 0.4 * q)} fill={col} stroke={C.ink} strokeWidth={5} />
            {tag(x + dx * 120, y + dy * 80 - 40 * lift, name, q, col, C.ivory, 32)}
          </g>
        );
      })}
      {lift > 0 ? tag(960, 960, "DIANGKAT BERSAMA-SAMA", lift, C.gold, C.ink, 44) : null}
    </Kertas>
  );
};

// Ka'bah dari atas: persegi, titik Hajar Aswad di sudut, garis setengah lingkaran Hijr Ismail.
export const DiagramKabah: React.FC<{ at: number; until: number; kHijr: number; kHajar?: number }> = ({ at, until, kHijr, kHajar = 1e9 }) => {
  const t = useT();
  const p = popAt(t, at + 0.2, 0.5);
  const h = ease(t, kHijr, 1.0);
  const a = popAt(t, kHajar, 0.4);
  return (
    <Kertas title="KA'BAH DARI ATAS" at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      <g opacity={Math.min(1, p * 1.4)} transform={`translate(960 640) scale(${0.7 + 0.3 * p})`}>
        <rect x={-210} y={-170} width={420} height={340} fill="#3A332C" stroke={C.ink} strokeWidth={8} rx={6} />
        <rect x={-190} y={-150} width={380} height={300} fill="none" stroke="#8A7A62" strokeWidth={3} strokeDasharray="8 10" />
        {label(0, 20, "KA'BAH", 64, C.ivory)}
        <path d="M-200 -170 A 200 230 0 0 1 200 -170" fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - h} />
        {h > 0.6 ? label(0, -300, "HIJR ISMAIL", 54, C.gold, "middle", ease(t, kHijr + 0.6, 0.4)) : null}
        {h > 0.6 ? <text x={0} y={-240} textAnchor="middle" fontFamily={TXT} fontWeight={700} fontSize={28} fill={BROWN} opacity={ease(t, kHijr + 0.8, 0.4)}>bagian Ka'bah yang tidak ikut dibangun kembali</text> : null}
        {a > 0 ? (
          <g opacity={Math.min(1, a * 1.4)}>
            <circle cx={210} cy={170} r={26 * (0.6 + 0.4 * a)} fill="#111" stroke={C.gold} strokeWidth={6} />
            {tag(330, 250, "HAJAR ASWAD", a, C.gold, C.ink, 32)}
          </g>
        ) : null}
      </g>
    </Kertas>
  );
};

// Lingkaran balas dendam antarsuku: dua lencana dan panah melingkar merah.
export const LingkaranDendam: React.FC<{ at: number; until: number }> = ({ at, until }) => {
  const t = useT();
  const p = popAt(t, at + 0.2, 0.45);
  const spin = ease(t, at + 0.6, 2.4);
  const badge = (x: number, name: string, col: string) => (
    <g transform={`translate(${x} 560) scale(${0.6 + 0.4 * p})`} opacity={Math.min(1, p * 1.4)}>
      <circle r={130} fill={col} stroke={C.ink} strokeWidth={7} />
      <Sosok x={0} y={70} s={1.3} fill={OKER} />
      {label(0, 190, name, 56, C.ivory)}
    </g>
  );
  return (
    <Kertas title="BALAS DENDAM TURUN-TEMURUN" at={at} until={until}>
      {badge(620, "SUKU A", "#7A2E2E")}
      {badge(1300, "SUKU B", "#5E6B2E")}
      <path d="M760 430 Q960 250 1160 430" fill="none" stroke={C.crimson} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, spin * 2)} />
      <path d="M1160 690 Q960 870 760 690" fill="none" stroke={C.crimson} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.max(0, Math.min(1, spin * 2 - 1))} />
      {spin > 0.3 ? tag(960, 300, "MEMBALAS", ease(t, at + 1.0, 0.4), C.crimson, C.ivory, 38) : null}
      {spin > 0.8 ? tag(960, 860, "MEMBALAS LAGI", ease(t, at + 2.2, 0.4), C.crimson, C.ivory, 38) : null}
      {spin > 0.95 ? label(960, 580, "∞", 140, C.gold, "middle", ease(t, at + 2.8, 0.4), 7) : null}
    </Kertas>
  );
};

// Jazirah Arab: Makkah di tengah, laut di tiga sisi, rute kafilah ke 4 arah, Romawi & Persia.
export const PetaJazirah: React.FC<{ at: number; until: number; kRute: number; kKerajaan: number }> = ({ at, until, kRute, kKerajaan }) => {
  const t = useT();
  const mk = { x: 900, y: 690 };
  const dest: { name: string; x: number; y: number }[] = [
    { name: "SYAM", x: 640, y: 230 }, { name: "IRAK", x: 1270, y: 250 }, { name: "YAMAN", x: 1180, y: 950 }, { name: "HABASYAH", x: 690, y: 980 },
  ];
  const pk = popAt(t, at + 0.3, 0.45);
  const glow = 0.6 + 0.4 * Math.sin(t * 3);
  return (
    <Kertas title="MAKKAH DI TENGAH JAZIRAH ARAB" at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      <polygon points="470,120 570,120 1090,930 1010,1010 800,1080 470,1080" fill="#E2D2A8" stroke="none" opacity={0.0} />
      <polygon points="455,120 560,120 1085,925 1015,1000" fill="#7FB2C9" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <polygon points="1225,300 1305,285 1610,515 1570,610 1420,525" fill="#7FB2C9" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      <polygon points="1015,1000 1085,925 1300,965 1600,860 1770,700 1920,650 1920,1080 990,1080" fill="#7FB2C9" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
      {label(650, 560, "LAUT MERAH", 34, C.ivory)}
      {label(1560, 980, "LAUT ARAB", 34, C.ivory)}
      {dest.map((d, i) => {
        const p = ease(t, kRute + i * 0.35, 1.0);
        if (p <= 0) return null;
        const mx = (mk.x + d.x) / 2, my = (mk.y + d.y) / 2 - 40;
        const path = `M${mk.x} ${mk.y} Q${mx} ${my} ${d.x} ${d.y}`;
        return (
          <g key={i}>
            <path d={path} fill="none" stroke={C.ink} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            <path d={path} fill="none" stroke={C.crimson} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            {p > 0.9 ? <g><circle cx={d.x} cy={d.y} r={14} fill={C.gold} stroke={C.ink} strokeWidth={4} />{label(d.x, d.y - 28, d.name, 40, C.ivory)}</g> : null}
          </g>
        );
      })}
      {pk > 0 ? (
        <g opacity={Math.min(1, pk * 1.4)}>
          <circle cx={mk.x} cy={mk.y} r={60 * glow} fill={C.gold} opacity={0.35} />
          <circle cx={mk.x} cy={mk.y} r={22 * (0.6 + 0.4 * pk)} fill={C.gold} stroke={C.ink} strokeWidth={5} />
          {label(mk.x + 36, mk.y + 14, "MAKKAH", 54, C.ivory, "start")}
        </g>
      ) : null}
      {tag(360, 130, "ROMAWI", ease(t, kKerajaan, 0.4), "#8A2B2B", C.ivory, 40)}
      {tag(1600, 170, "PERSIA", ease(t, kKerajaan + 0.4, 0.4), "#2B4A8A", C.ivory, 40)}
    </Kertas>
  );
};

// Ringkasan 3 panel dengan judul bebas.
export const RingkasanJudul: React.FC<{ at: number; until: number; k: [number, number, number]; titles: [string, string, string]; iconSet?: React.ReactNode[] }> = ({ at, until, k, titles, iconSet }) => {
  const t = useT();
  const icons = iconSet ?? [<Perisai key="a" x={0} y={0} s={1.6} />, <Timbangan key="b" x={0} y={-10} s={1.25} />, <Gulungan key="c" x={0} y={0} s={1.6} />];
  return (
    <Kertas title="INGAT TIGA HAL INI" at={at} until={until}>
      {titles.map((title, i) => {
        const q = popAt(t, k[i], 0.45);
        const cx = 400 + i * 560;
        return (
          <g key={i} opacity={Math.min(1, q * 1.4)} transform={`translate(${cx} 560) scale(${0.6 + 0.4 * q}) rotate(${[-2, 1.5, -1][i]})`}>
            <rect x={-240} y={-300} width={480} height={560} rx={18} fill="#F6EBD2" stroke={C.ink} strokeWidth={7} />
            <circle cx={-190} cy={-250} r={38} fill={C.crimson} stroke={C.ink} strokeWidth={5} />
            <text x={-190} y={-234} textAnchor="middle" fontFamily={BANGERS} fontSize={48} fill={C.ivory}>{i + 1}</text>
            <g transform="translate(0 -60) scale(1.3)">{icons[i]}</g>
            {title.split("\n").map((ln, j) => (
              <text key={j} x={0} y={170 + j * 64} textAnchor="middle" fontFamily={BANGERS} fontSize={58} fill={C.ink} letterSpacing={2}>{ln}</text>
            ))}
          </g>
        );
      })}
    </Kertas>
  );
};

// ================= Episode Nabi 03 "Iqra'": daftar chip, nama Allah, bagan sepupu, bagan nama, ikon gua & lampu =================
export const IkonGua: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <circle cx={6} cy={-30} r={34} fill={C.gold} opacity={0.45} />
    <path d="M-110 60 L-40 -70 L-10 -40 L20 -96 L110 60 Z" fill="#8A6A44" {...ink} />
    <path d="M-6 -34 q12 -16 24 0 l0 18 l-24 0 z" fill="#FFF3C0" {...ink} strokeWidth={3} />
  </Sc>
);
export const IkonLampu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <Sc x={x} y={y} s={s}>
    <circle cx={0} cy={-46} r={44} fill={C.gold} opacity={0.35} />
    <path d="M-70 20 Q-60 50 0 50 Q60 50 70 20 Q40 6 0 8 Q-40 6 -70 20 Z" fill="#C98A3A" {...ink} />
    <path d="M60 18 L100 -4" {...ink} strokeWidth={8} />
    <path d="M100 -6 q-14 -30 4 -54 q16 26 -4 54 z" fill="#FFB03A" {...ink} strokeWidth={3} />
    <path d="M-30 -40 q-10 -20 2 -36 q12 18 -2 36 z M30 -50 q-10 -20 2 -36 q12 18 -2 36 z" fill="#FFD54A" {...ink} strokeWidth={3} />
  </Sc>
);

// Deretan chip yang muncul satu per satu di bawah layar (mis. 5 kebaikan, 4 anggota wudhu).
export const DaftarChip: React.FC<{ at: number; until: number; title: string; items: { text: string; at: number }[]; y?: number }> = ({ at, until, title, items, y = 820 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const o = fadeOut(t, until) * ease(t, at, 0.4);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1920, display: "flex", flexDirection: "column", alignItems: "center", opacity: o }}>
      <div style={{ background: C.ink, color: C.gold, fontFamily: BANGERS, fontSize: 40, letterSpacing: 4, padding: "4px 26px 0", borderRadius: 10, boxShadow: `5px 5px 0 ${C.crimson}` }}>{title}</div>
      <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap", justifyContent: "center", width: 1780 }}>
        {items.map((it, i) => {
          const q = popAt(t, it.at, 0.35);
          return (
            <div key={i} style={{ opacity: Math.min(1, q * 1.4), transform: `scale(${0.5 + 0.5 * q}) rotate(${[-2, 1.5, -1, 2, -1.5][i % 5]}deg)`,
              background: "#F6EBD2", border: `5px solid ${C.ink}`, borderRadius: 14, padding: "6px 22px 2px", boxShadow: `6px 6px 0 ${C.gold}`,
              fontFamily: BANGERS, fontSize: 44, letterSpacing: 2, color: C.ink, whiteSpace: "nowrap" }}>
              <span style={{ color: C.crimson }}>{i + 1}.</span> {it.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Label nama Allah: Arab (Amiri) + latin + arti, menempel di area gambar.
export const NamaAllah: React.FC<{ at: number; until: number; ar: string; latin: string; arti: string; x?: number; y?: number }> = ({ at, until, ar, latin, arti, x = 1270, y = 200 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.45);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 560, opacity: o, transform: `scale(${0.7 + 0.3 * p}) rotate(1.5deg)`, transformOrigin: "50% 0%",
      background: "rgba(20,16,12,0.88)", border: `5px solid ${C.gold}`, borderRadius: 18, padding: "10px 24px 18px", textAlign: "center", boxShadow: "0 0 40px rgba(0,0,0,0.6)" }}>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 84, color: C.gold, lineHeight: 1.35, direction: "rtl" }}>{ar}</div>
      <div style={{ fontFamily: BANGERS, fontSize: 60, letterSpacing: 3, color: C.ivory, lineHeight: 1 }}>{latin}</div>
      <div style={{ fontFamily: TXT, fontWeight: 700, fontSize: 32, color: C.sand, marginTop: 6 }}>{arti}</div>
    </div>
  );
};

// Bagan sepupu tanpa sosok: kakek di atas, dua cabang (ayah beliau dan Abu Thalib), lalu beliau dan Ali.
export const BaganSepupu: React.FC<{ at: number; until: number; kAli: number }> = ({ at, until, kAli }) => {
  const t = useT();
  const p0 = popAt(t, at + 0.2, 0.45), p1 = popAt(t, at + 0.9, 0.45), p2 = popAt(t, kAli, 0.45);
  const box = (x: number, y: number, top: string, sub: string, q: number, hi: boolean, key: string) => (
    <g key={key} opacity={Math.min(1, q * 1.4)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * q})`}>
      <rect x={-250} y={-66} width={500} height={132} rx={18} fill={hi ? C.gold : "#F6EBD2"} stroke={C.ink} strokeWidth={6} />
      <text x={0} y={-4} textAnchor="middle" fontFamily={BANGERS} fontSize={50} fill={C.ink} letterSpacing={2}>{top}</text>
      <text x={0} y={42} textAnchor="middle" fontFamily={TXT} fontWeight={700} fontSize={30} fill={hi ? C.crimson : "#3B2A1A"}>{sub}</text>
    </g>
  );
  const ln = (d: string, q: number, key: string) => <path key={key} d={d} fill="none" stroke={BROWN} strokeWidth={6} opacity={Math.min(1, q * 1.4)} />;
  return (
    <Kertas title="ALI, SEPUPU NABI ﷺ" at={at} until={until} note="Tanpa gambar sosok, sesuai adab">
      {box(960, 220, "ABDUL MUTHALIB", "kakek", p0, false, "kakek")}
      {ln("M960 286 L960 350 M560 350 L1360 350 M560 350 L560 420 M1360 350 L1360 420", p1, "l1")}
      {box(560, 490, "ABDULLAH", "ayah Nabi ﷺ", p1, false, "abdullah")}
      {box(1360, 490, "ABU THALIB", "paman yang mengasuh", p1, false, "abuthalib")}
      {ln("M560 556 L560 680", p1, "l2")}
      {box(560, 750, "NABI MUHAMMAD", "ﷺ", p1, true, "nabi")}
      {ln("M1360 556 L1360 680", p2, "l3")}
      {box(1360, 750, "ALI", "±10 tahun", p2, true, "ali")}
      {p2 > 0 ? <g opacity={Math.min(1, p2 * 1.4)}>{tag(960, 760, "SEPUPU", p2, C.crimson, C.ivory, 40)}</g> : null}
    </Kertas>
  );
};

// Bagan nama (tanpa sosok): beberapa kolom, nama muncul satu per satu.
export const BaganNama: React.FC<{ at: number; until: number; title: string; cols: { head: string; names: string[]; at: number }[]; step?: number; hi?: string[]; kHi?: number; hiLabel?: string }> = ({
  at, until, title, cols, step = 0.55, hi = [], kHi = 1e9, hiLabel = "" }) => {
  const t = useT();
  const n = cols.length, w = 1700 / n;
  const pHi = ease(t, kHi, 0.4);
  return (
    <Kertas title={title} at={at} until={until} note="Hanya nama, tanpa gambar sosok, sesuai adab">
      {cols.map((c, i) => {
        const cx = 110 + w * (i + 0.5);
        const qh = popAt(t, c.at, 0.4);
        return (
          <g key={i}>
            <g opacity={Math.min(1, qh * 1.4)} transform={`translate(${cx} 200) scale(${0.6 + 0.4 * qh})`}>
              <rect x={-w / 2 + 30} y={-50} width={w - 60} height={96} rx={16} fill={C.ink} stroke={C.gold} strokeWidth={5} />
              <text x={0} y={18} textAnchor="middle" fontFamily={BANGERS} fontSize={46} fill={C.gold} letterSpacing={2}>{c.head}</text>
            </g>
            {c.names.map((nm, j) => {
              const q = popAt(t, c.at + 0.3 + j * step, 0.35);
              if (q <= 0) return null;
              const on = hi.includes(nm) && pHi > 0;
              return (
                <g key={j} opacity={Math.min(1, q * 1.4)} transform={`translate(${cx} ${330 + j * 128}) scale(${0.6 + 0.4 * q}) rotate(${[-1.5, 1, -1, 1.5, -0.5][j % 5]})`}>
                  <rect x={-w / 2 + 50} y={-48} width={w - 100} height={96} rx={14} fill={on ? C.gold : "#F6EBD2"} stroke={C.ink} strokeWidth={5} />
                  <text x={0} y={16} textAnchor="middle" fontFamily={BANGERS} fontSize={nm.length > 22 ? 38 : 46} fill={C.ink} letterSpacing={1.5}>{nm.toUpperCase()}</text>
                  {on ? <text x={w / 2 - 70} y={-30} textAnchor="middle" fontFamily={BANGERS} fontSize={50} fill={C.crimson} opacity={pHi}>★</text> : null}
                </g>
              );
            })}
          </g>
        );
      })}
      {hiLabel && pHi > 0 ? tag(960, 1000, hiLabel, pHi, C.crimson, C.ivory, 36) : null}
    </Kertas>
  );
};

// ================= Episode Nabi 06: peta hijrah ke Habasyah =================
// Laut Merah diagonal (barat laut -> tenggara); Arabia di kanan atas, Afrika (Habasyah) di kiri bawah.
export const PetaHabasyah: React.FC<{ at: number; until: number; kMakkah: number; kPort: number; kSea: number; kHabasyah: number; kMadinah?: number; title?: string }> = ({
  at, until, kMakkah, kPort, kSea, kHabasyah, kMadinah, title = "HIJRAH PERTAMA: MENYEBERANGI LAUT MERAH",
}) => {
  const t = useT();
  const mk = { x: 1240, y: 520 }, port = { x: 1130, y: 590 }, hb = { x: 600, y: 820 }, md = { x: 1080, y: 250 };
  const pm = popAt(t, kMakkah, 0.45), pp = popAt(t, kPort, 0.45), ph = popAt(t, kHabasyah, 0.45);
  const land = ease(t, kMakkah - 0.2, 0.6);
  const seaP = ease(t, kSea, 1.6);
  const wave = (i: number) => Math.sin(t * 2 + i);
  const boat = (() => {
    const q = Math.min(1, seaP);
    const x = port.x + (hb.x + 120 - port.x) * q, y = port.y + (hb.y - 60 - port.y) * q - 30 * Math.sin(q * Math.PI);
    return { x, y };
  })();
  const madP = kMadinah === undefined ? 0 : ease(t, kMadinah, 1.4);
  const arc = (a: { x: number; y: number }, b: { x: number; y: number }, lift: number) => `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${(a.y + b.y) / 2 - lift} ${b.x} ${b.y}`;
  return (
    <Kertas title={title} at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      <g opacity={land}>
        <polygon points="560,120 1920,120 1920,1080 1500,1080 1340,900 1180,700 1000,470 820,240" fill="#E2C690" {...ink} strokeWidth={5} />
        <polygon points="0,380 360,330 560,470 760,640 980,900 1100,1080 0,1080" fill="#9FC27A" {...ink} strokeWidth={5} />
        <polygon points="560,120 820,240 1000,470 1180,700 1340,900 1500,1080 1100,1080 980,900 760,640 560,470 360,330 0,380 0,120" fill="#7FB2C9" {...ink} strokeWidth={5} />
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d={`M${520 + i * 70 + wave(i) * 10} ${360 + i * 60} q 20 -14 40 0 t 40 0`} fill="none" stroke={C.ivory} strokeWidth={4} opacity={0.7} strokeLinecap="round" />
        ))}
        {label(760, 470, "LAUT MERAH", 46, C.ivory)}
        {label(1560, 300, "JAZIRAH ARAB", 40, BROWN)}
        {label(250, 640, "AFRIKA", 40, "#3E5A2A")}
      </g>
      {seaP > 0 ? (
        <g>
          <path d={arc(port, { x: hb.x + 120, y: hb.y - 60 }, 60)} fill="none" stroke={C.ink} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - seaP} />
          <path d={arc(port, { x: hb.x + 120, y: hb.y - 60 }, 60)} fill="none" stroke={C.crimson} strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="0.03 0.025" strokeDashoffset={-t * 0.05} opacity={Math.min(1, seaP * 3)} />
          <g transform={`translate(${boat.x} ${boat.y + Math.sin(t * 3) * 4}) rotate(${Math.sin(t * 2.4) * 4})`}>
            <path d="M-42 0 L42 0 L28 20 L-28 20 Z" fill="#8A5A2B" {...ink} />
            <path d="M0 -2 L0 -58 L30 -10 Z" fill={C.ivory} {...ink} />
          </g>
        </g>
      ) : null}
      {pm > 0 ? <g opacity={Math.min(1, pm * 1.4)}><circle cx={mk.x} cy={mk.y} r={22 * (0.6 + 0.4 * pm)} fill={C.gold} stroke={C.ink} strokeWidth={5} />{label(mk.x + 36, mk.y + 14, "MAKKAH", 52, C.ivory, "start")}</g> : null}
      {pp > 0 ? <g opacity={Math.min(1, pp * 1.4)}><circle cx={port.x} cy={port.y} r={14} fill={C.ivory} stroke={C.ink} strokeWidth={4} />{label(port.x + 26, port.y + 52, "PELABUHAN SYU'AIBAH", 32, C.ivory, "start")}</g> : null}
      {ph > 0 ? (
        <g opacity={Math.min(1, ph * 1.4)}>
          <circle cx={hb.x} cy={hb.y} r={70 * (0.85 + 0.15 * Math.sin(t * 3))} fill={C.gold} opacity={0.3} />
          <circle cx={hb.x} cy={hb.y} r={24 * (0.6 + 0.4 * ph)} fill={C.gold} stroke={C.ink} strokeWidth={5} />
          {label(hb.x, hb.y + 80, "HABASYAH", 56, C.ivory)}
          {label(hb.x, hb.y + 120, "(KINI ETHIOPIA)", 28, "#3E5A2A")}
        </g>
      ) : null}
      {kMadinah !== undefined && madP > 0 ? (
        <g>
          <circle cx={md.x} cy={md.y} r={20} fill={C.gold} stroke={C.ink} strokeWidth={5} />{label(md.x + 32, md.y + 12, "MADINAH", 48, C.ivory, "start")}
          <path d={arc(md, hb, 160)} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - madP} style={{ filter: "drop-shadow(0 0 8px rgba(255,213,74,0.8))" }} />
          {madP > 0.95 ? label(1250, 660, "± 1.200 KM", 48, C.gold) : null}
        </g>
      ) : null}
    </Kertas>
  );
};
