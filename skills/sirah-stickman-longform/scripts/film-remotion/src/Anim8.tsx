// Animasi baru Ep 8 "Tiga Tahun Pemboikotan" (permintaan user: "tambahkan animasi lagi").
// Semua digambar dengan SVG di Remotion, waktu dalam detik relatif segmen (useT). Teks layar tanpa tanda tanya.
// HUD (ruang layar): PetaLembah, HitungHari, PohonKeluarga, Piagam (+ mode rayap), HargaNaik, StokMenipis, DuaArus,
//   TukarTempat, JalurSelundup, LimaNama, LimaSuara.
// Fx (ruang gambar, ikut kamera): Leaves, HeatHaze, Termites.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { BANGERS, READEX, C, useT, win } from "./Fx";
import { AMIRI } from "./Kit";
import { Rumah, Sandal, Sosok } from "./Explain";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const BACK = Easing.out(Easing.back(1.7));
const ease = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: OUT });
const popAt = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: BACK });
const fadeOut = (t: number, until: number) => interpolate(t, [until, until + 0.35], [1, 0], clamp);
const TXT = `${READEX}, ${AMIRI}`;
const PAPER = "#EAD9B2";
const BROWN = "#6B4A2B";
const OKER = "#C8913F";
const SAND = "#B89A72";
const BISMIK = "بِاسْمِكَ اللّٰهُمَّ";
const ink = { stroke: C.ink, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, pointerEvents: "none" };

const lbl = (x: number, y: number, s: string, size: number, fill: string, anchor: "start" | "middle" | "end" = "middle", o = 1, sw = 5) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={`${BANGERS}, ${AMIRI}`} fontSize={size} fill={fill} stroke={C.ink} strokeWidth={fill === C.ink ? 0 : sw}
    paintOrder="stroke" letterSpacing={2} opacity={o}>{s}</text>
);
const chip = (x: number, y: number, s: string, o: number, bg = C.gold, fg = C.ink, size = 30) => {
  if (o <= 0) return null;
  const w = s.length * size * 0.56 + 34;
  return (
    <g opacity={Math.min(1, o * 1.4)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, o)})`}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.35} rx={10} fill={bg} stroke={C.ink} strokeWidth={4} />
      <text x={0} y={size * 0.12} textAnchor="middle" fontFamily={`${BANGERS}, ${AMIRI}`} fontSize={size} fill={fg} letterSpacing={2}>{s}</text>
    </g>
  );
};
// kertas layar penuh dengan judul hitam (sama gaya dengan grafik penjelas lama)
const Kertas: React.FC<{ title: string; at: number; until: number; children: React.ReactNode; note?: string; dark?: boolean }> = ({ title, at, until, children, note, dark }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = ease(t, at, 0.45);
  const o = p * fadeOut(t, until);
  return (
    <AbsoluteFill style={{ opacity: o, transform: `scale(${0.96 + 0.04 * p})` }}>
      <AbsoluteFill style={{ background: dark ? "radial-gradient(ellipse at 50% 45%, #2B2A33 30%, #121117 100%)" : `radial-gradient(ellipse at 50% 45%, ${PAPER} 40%, #CDB27E 100%)` }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <rect x={24} y={24} width={1872} height={1032} rx={18} fill="none" stroke={dark ? C.gold : BROWN} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" opacity={0.45} />
        {children}
        {note ? <text x={60} y={1040} fontFamily={READEX} fontWeight={500} fontSize={22} fill={dark ? C.sand : BROWN} opacity={0.8}>{note}</text> : null}
      </svg>
      <div style={{ position: "absolute", top: 34, left: "50%", transform: `translateX(-50%) translateY(${(1 - p) * -30}px)`, background: C.ink, color: C.gold,
        fontFamily: `${BANGERS}, ${AMIRI}`, fontSize: 56, letterSpacing: 4, padding: "6px 40px 0", borderRadius: 10, boxShadow: `6px 6px 0 ${C.crimson}`, whiteSpace: "nowrap" }}>{title}</div>
    </AbsoluteFill>
  );
};
// ikon kecil
const Gunung: React.FC<{ pts: string; o?: number }> = ({ pts, o = 1 }) => <polygon points={pts} fill="#8A6A48" {...ink} strokeWidth={5} opacity={o} />;
const TendaKecil: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-28 0 L0 -34 L28 0 Z" fill="#E8DCC0" {...ink} strokeWidth={3} />
    <path d="M0 -34 L-6 0 M0 -34 L6 0" fill="none" {...ink} strokeWidth={2} />
  </g>
);
const Kabah: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-30} width={60} height={60} fill="#1A1714" {...ink} />
    <rect x={-30} y={-14} width={60} height={7} fill="#C9A23A" />
  </g>
);
const Gembok: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-16 -10 V-26 A16 16 0 0 1 16 -26 V${-10 - open * 18}`} fill="none" stroke={C.ink} strokeWidth={9} strokeLinecap="round" transform={`rotate(${-open * 25} -16 -10)`} />
    <path d={`M-16 -10 V-26 A16 16 0 0 1 16 -26 V${-10 - open * 18}`} fill="none" stroke="#9AA0A6" strokeWidth={5} strokeLinecap="round" transform={`rotate(${-open * 25} -16 -10)`} />
    <rect x={-26} y={-12} width={52} height={42} rx={7} fill="#7B8288" {...ink} />
    <circle cx={0} cy={6} r={5} fill={C.ink} />
    <rect x={-2} y={8} width={4} height={10} fill={C.ink} />
  </g>
);
const Koin: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 14, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#F2C94C" stroke={C.ink} strokeWidth={3} />
    <circle cx={x} cy={y} r={r * 0.6} fill="none" stroke="#B8891E" strokeWidth={2} />
  </g>
);
const Roti: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={46} ry={26} fill="#D99A4E" {...ink} />
    <path d="M-24 -8 Q-18 -18 -10 -8 M-4 -10 Q2 -20 10 -10 M16 -8 Q22 -18 28 -8" fill="none" stroke="#8A5A2B" strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Peti: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 0.6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-20} width={100} height={56} rx={6} fill="#8A5A2B" {...ink} />
    <rect x={-50} y={-4} width={100} height={8} fill="#C9A23A" />
    <g transform={`rotate(${-lid * 60} -50 -20)`}><path d="M-50 -20 Q0 -52 50 -20 Z" fill="#A8723A" {...ink} /></g>
  </g>
);
const Pundi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 10 Q-40 -26 -12 -30 L-16 -42 L16 -42 L12 -30 Q40 -26 34 10 Q0 30 -34 10 Z" fill="#8E1E26" {...ink} />
    <path d="M-14 -32 H14" stroke={C.gold} strokeWidth={5} />
  </g>
);
const Karung: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-26 22 Q-34 -10 -16 -24 L-10 -34 L10 -34 L16 -24 Q34 -10 26 22 Q0 32 -26 22 Z" fill="#D8BE8A" {...ink} />
    <path d="M-12 -26 H12" stroke={BROWN} strokeWidth={4} />
    <path d="M-8 2 Q0 -6 8 2" fill="none" stroke={BROWN} strokeWidth={3} />
  </g>
);
const Selimut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-22} width={80} height={44} rx={8} fill="#7E9BB0" {...ink} />
    <path d="M-40 -6 H40 M-40 8 H40" stroke="#56708A" strokeWidth={4} />
  </g>
);
// kurva kubik B(t)
type P = [number, number];
const bez = (p0: P, p1: P, p2: P, p3: P, u: number): P => {
  const m = 1 - u;
  return [m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0], m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]];
};

// =====================================================================
// 1. PetaLembah: Makkah, Ka'bah, Syi'b Abi Thalib; garis blokade menutup lalu putus
// =====================================================================
export const PetaLembah: React.FC<{ at: number; until: number; kLembah: number; kTutup: number; kBuka?: number; title?: string }> = ({
  at, until, kLembah, kTutup, kBuka, title = "MAKKAH DAN SYI'B ABI THALIB",
}) => {
  const t = useT();
  const pv = popAt(t, kLembah, 0.5);
  const ring = ease(t, kTutup, 1.4);
  const buka = kBuka === undefined ? 0 : ease(t, kBuka, 1.0);
  const cx = 1390, cy = 560;
  const crowd = (n: number) => Array.from({ length: n }).map((_, i) => [cx - 120 + random(`pl${i}`) * 240, cy - 60 + random(`pm${i}`) * 140] as P);
  const lockP = popAt(t, kTutup + 1.1, 0.4);
  return (
    <Kertas title={title} at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      <Gunung pts="40,300 260,170 420,280 520,190 640,300 640,1060 40,1060" />
      <Gunung pts="1180,260 1300,150 1360,330 1240,420" />
      <Gunung pts="1180,860 1250,700 1340,770 1300,960" />
      <Gunung pts="1500,300 1640,170 1880,260 1880,1060 1600,1060 1560,830 1600,700" />
      <Gunung pts="1440,350 1560,260 1600,420" o={0.9} />
      {[[760, 520], [840, 470], [920, 520], [700, 610], [780, 640], [880, 650], [980, 600], [1040, 520], [760, 740], [860, 760], [960, 720]].map(([x, y], i) => <Rumah key={i} x={x} y={y} s={1.15} />)}
      <Kabah x={880} y={570} s={1.2} />
      {lbl(880, 870, "MAKKAH", 54, C.ivory)}
      {lbl(880, 640, "KA'BAH", 30, C.gold, "middle", 1, 4)}
      <g opacity={Math.min(1, pv * 1.4)} transform={`translate(${cx} ${cy}) scale(${0.7 + 0.3 * pv}) translate(${-cx} ${-cy})`}>
        <path d={`M${cx - 150} ${cy - 120} Q${cx} ${cy - 60} ${cx + 150} ${cy - 120} L${cx + 140} ${cy + 130} Q${cx} ${cy + 80} ${cx - 140} ${cy + 130} Z`} fill="#C9AE84" stroke="none" />
        {[[cx - 80, cy - 10], [cx + 10, cy - 30], [cx + 90, cy], [cx - 40, cy + 60], [cx + 60, cy + 70]].map(([x, y], i) => <TendaKecil key={i} x={x} y={y} s={1.1} />)}
        {crowd(10).map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill={C.ivory} stroke={C.ink} strokeWidth={2} opacity={0.8} />)}
        {lbl(cx, cy + 200, "SYI'B ABI THALIB", 46, C.gold)}
      </g>
      {ring > 0 ? (
        <g opacity={1 - buka}>
          <ellipse cx={cx} cy={cy + 10} rx={230 + buka * 120} ry={180 + buka * 90} fill="none" stroke={C.crimson} strokeWidth={14} pathLength={1}
            strokeDasharray={buka > 0 ? "0.03 0.03" : `${ring} 1`} strokeLinecap="round" transform={`rotate(-8 ${cx} ${cy})`} />
          {lockP > 0 ? <g opacity={Math.min(1, lockP * 1.4)} transform={`translate(${cx - 240} ${cy - 40}) scale(${0.6 + 0.6 * lockP})`}><Gembok x={0} y={0} s={1.3} open={buka} /></g> : null}
        </g>
      ) : null}
      {chip(cx, 210, "DIBOIKOT 3 TAHUN", ease(t, kTutup + 1.2, 0.4) * (1 - buka), C.crimson, C.ivory, 38)}
      {kBuka !== undefined ? chip(cx, 210, "BOIKOT DICABUT", popAt(t, kBuka + 0.4, 0.4), C.gold, C.ink, 42) : null}
    </Kertas>
  );
};

// =====================================================================
// 2. HitungHari: kalender sobek, angka naik, lalu stempel tahun
// =====================================================================
export const HitungHari: React.FC<{ at: number; until: number; from?: number; to: number; dur?: number; x?: number; y?: number; years?: string; pre?: string }> = ({
  at, until, from = 1, to, dur = 2.2, x = 1560, y = 330, years = "3 TAHUN", pre = "HARI KE",
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.4);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  const q = interpolate(t, [at + 0.3, at + 0.3 + dur], [0, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.3, 1) });
  const n = Math.round(from + (to - from) * q);
  const label = (to >= 1000 && q >= 1 ? "±" : "") + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const flying = q > 0 && q < 1 ? [0, 1, 2] : [];
  const yp = popAt(t, at + 0.4 + dur, 0.45);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * p}) rotate(3deg)`, opacity: o }}>
      <svg width={360} height={420} viewBox="-180 -210 360 420" style={{ overflow: "visible" }}>
        {flying.map((i) => {
          const ph = ((t * 6 + i / 3) % 1);
          return <rect key={i} x={-130 + ph * 160} y={-110 - ph * 220} width={260} height={230} rx={10} fill="#FFF6E0" stroke={C.ink} strokeWidth={4} opacity={1 - ph}
            transform={`rotate(${ph * 50} ${ph * 160} ${-ph * 220})`} />;
        })}
        <rect x={-140} y={-150} width={280} height={300} rx={16} fill="#FFF6E0" stroke={C.ink} strokeWidth={6} />
        <rect x={-140} y={-150} width={280} height={74} rx={16} fill={C.crimson} stroke={C.ink} strokeWidth={6} />
        {[-80, 0, 80].map((cx2) => <rect key={cx2} x={cx2 - 7} y={-176} width={14} height={44} rx={7} fill="#9AA0A6" stroke={C.ink} strokeWidth={4} />)}
        <text x={0} y={-98} textAnchor="middle" fontFamily={BANGERS} fontSize={44} fill={C.ivory} letterSpacing={3}>{pre}</text>
        <text x={0} y={50} textAnchor="middle" fontFamily={BANGERS} fontSize={label.length > 5 ? 96 : 120} fill={C.ink} letterSpacing={2}>{label}</text>
        <path d="M-110 104 H110" stroke="#D9C9A6" strokeWidth={4} />
      </svg>
      {years ? (
        <div style={{ position: "absolute", left: 180, top: 395, transform: `translate(-50%, -50%) rotate(-6deg) scale(${0.4 + 0.6 * yp})`, opacity: Math.min(1, yp * 1.5),
          fontFamily: BANGERS, fontSize: 92, color: C.gold, WebkitTextStroke: `5px ${C.ink}`, paintOrder: "stroke fill", textShadow: `5px 5px 0 ${C.crimson}`, whiteSpace: "nowrap" }}>{years}</div>
      ) : null}
    </div>
  );
};

// =====================================================================
// 3. PohonKeluarga: Abdu Manaf -> Hasyim & Al-Muththalib -> dua bani, lingkaran pelindung; Abu Lahab keluar
// =====================================================================
export const PohonKeluarga: React.FC<{ at: number; until: number; kCabang: number; kLindung: number; kLahab?: number }> = ({ at, until, kCabang, kLindung, kLahab }) => {
  const t = useT();
  const pc = ease(t, kCabang, 0.9);
  const pl = ease(t, kLindung, 1.0);
  const lah = kLahab === undefined ? 0 : ease(t, kLahab, 1.4);
  const node = (x: number, y: number, s: string, o: number, size = 46, bg = "#F6EBD2") => {
    if (o <= 0) return null;
    const w = s.length * size * 0.55 + 50;
    return (
      <g opacity={Math.min(1, o * 1.3)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, o)})`}>
        <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.45} rx={12} fill={bg} stroke={C.ink} strokeWidth={5} />
        <text x={0} y={size * 0.12} textAnchor="middle" fontFamily={BANGERS} fontSize={size} fill={C.ink} letterSpacing={2}>{s}</text>
      </g>
    );
  };
  const line = (a: P, b: P, o: number) => <path d={`M${a[0]} ${a[1]} C${a[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`} fill="none" stroke={BROWN} strokeWidth={7} pathLength={1} strokeDasharray={`${o} 1`} />;
  const people = (cx: number, n: number, seed: string) => Array.from({ length: n }).map((_, i) => {
    const x = cx - 150 + (i % 5) * 75 + (Math.floor(i / 5) % 2) * 36, y = 760 + Math.floor(i / 5) * 70;
    return <Sosok key={seed + i} x={x} y={y} s={0.55} fill={random(seed + i) > 0.5 ? "#F3EEDF" : SAND} />;
  });
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  return (
    <Kertas title="KELUARGA YANG MELINDUNGI" at={at} until={until} note="Bagan disederhanakan">
      {node(960, 200, "ABDU MANAF", 1, 48)}
      {line([960, 245], [600, 340], pc)}
      {line([960, 245], [1320, 340], pc)}
      {node(600, 380, "HASYIM", pc, 46)}
      {node(1320, 380, "AL-MUTHTHALIB", pc, 46)}
      {line([600, 425], [600, 525], ease(t, kCabang + 0.5, 0.6))}
      {line([1320, 425], [1320, 525], ease(t, kCabang + 0.5, 0.6))}
      {node(600, 565, "BANI HASYIM", ease(t, kCabang + 0.8, 0.4), 50, C.gold)}
      {node(1320, 565, "BANI MUTHTHALIB", ease(t, kCabang + 0.8, 0.4), 50, C.gold)}
      <g opacity={ease(t, kCabang + 1.0, 0.5)}>{people(600, 9, "pa")}{people(1320, 9, "pb")}</g>
      {pl > 0 ? (
        <g>
          <ellipse cx={960} cy={790} rx={760} ry={190} fill="none" stroke={C.gold} strokeWidth={14} pathLength={1} strokeDasharray={`${pl} 1`} strokeLinecap="round" />
          <circle cx={960} cy={800} r={70 + glow * 8} fill="#FFE9A8" opacity={0.35 * pl} />
          <g opacity={pl}><Sandal x={960} y={800} s={1.3} /></g>
          {chip(960, 690, "MELINDUNGI NABI ﷺ", ease(t, kLindung + 0.8, 0.4), C.ink, C.gold, 34)}
        </g>
      ) : null}
      {lah > 0 ? (
        <g>
          <g transform={`translate(${1500 + lah * 300} ${820 - lah * 40})`} opacity={1}><Sosok x={0} y={0} s={0.9} fill="#9E1B22" /></g>
          <path d={`M1480 760 Q1620 ${700} ${1500 + lah * 300 - 40} 730`} fill="none" stroke={C.crimson} strokeWidth={8} strokeDasharray="16 12" opacity={lah} />
          {chip(1640, 630, "ABU LAHAB MEMISAHKAN DIRI", popAt(t, kLahab! + 0.6, 0.4), C.crimson, C.ivory, 30)}
        </g>
      ) : null}
    </Kertas>
  );
};

// =====================================================================
// 4. Piagam: lembaran perjanjian menggulung terbuka + larangan; mode rayap memakan semuanya kecuali Bismikallahumma
// =====================================================================
export const Piagam: React.FC<{
  id: string; at: number; until: number; items: { text: string; at: number }[]; kStamp?: number; stamp?: string;
  kMakan?: number; kSisa?: number; caption?: string;
}> = ({ id, at, until, items, kStamp, stamp = "KECUALI MENYERAHKAN NABI ﷺ", kMakan, kSisa, caption = "HANYA NAMA ALLAH YANG TERSISA" }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.5) return null;
  const o = ease(t, at, 0.35) * fadeOut(t, until);
  const unroll = ease(t, at + 0.1, 0.9);
  const X = 960, Y0 = 150, Wd = 820, Hmax = 760;
  const h = 40 + (Hmax - 40) * unroll;
  const left = X - Wd / 2;
  const eating = kMakan !== undefined;
  const holes = eating ? Array.from({ length: 70 }).map((_, i) => {
    const hx = left + 30 + random(`${id}hx${i}`) * (Wd - 60), hy = Y0 + 150 + random(`${id}hy${i}`) * (Hmax - 190);
    const st = kMakan! + random(`${id}hs${i}`) * ((kSisa ?? kMakan! + 4) - kMakan! - 0.6);
    const r = interpolate(t, [st, st + 1.2], [0, 40 + random(`${id}hr${i}`) * 55], { ...clamp, easing: OUT });
    return { hx, hy, r };
  }) : [];
  const sisa = kSisa === undefined ? 0 : ease(t, kSisa, 0.9);
  const termites = eating && t > kMakan! && sisa < 1 ? [0, 1, 2, 3].map((i) => {
    const sp = 0.25 + random(`${id}ts${i}`) * 0.2;
    const u = ((t - kMakan!) * sp + random(`${id}to${i}`)) % 1;
    const x = left + 60 + u * (Wd - 120);
    const y = Y0 + 220 + random(`${id}ty${i}`) * 420 + Math.sin((t + i) * 4) * 18;
    return { x, y, a: Math.cos((t + i) * 4) * 20 };
  }) : [];
  const stampP = kStamp === undefined ? 0 : popAt(t, kStamp, 0.4);
  const arScale = 1 + sisa * 0.45;
  const arColor = sisa > 0.3 ? C.gold : BROWN;
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 100%)" }} />
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", transform: `translateY(${sisa * 240}px)` }}>
        <defs>
          <mask id={`m-${id}`}>
            <rect x={0} y={0} width={1920} height={1080} fill="white" />
            {holes.map((hh, i) => hh.r > 0.5 ? <circle key={i} cx={hh.hx} cy={hh.hy} r={hh.r} fill="black" /> : null)}
            {sisa > 0 ? <rect x={left - 40} y={Y0 + 178} width={Wd + 80} height={Hmax} fill="black" opacity={sisa} /> : null}
          </mask>
          <mask id={`r-${id}`}>
            <rect x={0} y={0} width={1920} height={1080} fill="white" />
            {holes.map((hh, i) => hh.r > 8 ? <circle key={i} cx={hh.hx} cy={hh.hy} r={hh.r - 8} fill="black" /> : null)}
            {sisa > 0 ? <rect x={left - 40} y={Y0 + 186} width={Wd + 80} height={Hmax} fill="black" opacity={sisa} /> : null}
          </mask>
          <clipPath id={`c-${id}`}><rect x={left} y={Y0} width={Wd} height={h} /></clipPath>
        </defs>
        <g clipPath={`url(#c-${id})`}>
          {eating ? <rect x={left} y={Y0} width={Wd} height={Hmax} fill="#8E6234" mask={`url(#r-${id})`} /> : null}
          <g mask={`url(#m-${id})`}>
            <rect x={left} y={Y0} width={Wd} height={Hmax} fill="#F1E2BC" stroke={C.ink} strokeWidth={6} />
            <rect x={left + 18} y={Y0 + 18} width={Wd - 36} height={Hmax - 36} fill="none" stroke={BROWN} strokeWidth={3} strokeDasharray="10 8" opacity={0.6} />
            {items.map((it, i) => {
              const pi = popAt(t, it.at, 0.35);
              const yy = Y0 + 230 + i * 104;
              return (
                <g key={i} opacity={Math.min(1, pi * 1.4)}>
                  <g transform={`translate(${left + 90} ${yy - 14}) scale(${0.5 + 0.5 * pi})`}>
                    <circle r={30} fill={C.crimson} stroke={C.ink} strokeWidth={4} />
                    <path d="M-13 -13 L13 13 M13 -13 L-13 13" stroke={C.ivory} strokeWidth={7} strokeLinecap="round" />
                  </g>
                  <text x={left + 140} y={yy} fontFamily={BANGERS} fontSize={58} fill={C.ink} letterSpacing={2}>{it.text}</text>
                </g>
              );
            })}
            {[0, 1, 2].map((i) => <path key={i} d={`M${left + 70} ${Y0 + 660 + i * 26} q 40 -10 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0`} fill="none" stroke={BROWN} strokeWidth={3} opacity={0.45} />)}
          </g>
        </g>
        <g transform={`translate(${X} ${Y0 + 88}) scale(${arScale})`} opacity={interpolate(unroll, [0.15, 0.35], [0, 1], clamp)}>
          <text x={0} y={22} textAnchor="middle" direction="rtl" fontFamily={AMIRI} fontWeight={700} fontSize={64} fill={arColor}
            stroke={sisa > 0.3 ? C.ink : "none"} strokeWidth={sisa > 0.3 ? 5 : 0} paintOrder="stroke">{BISMIK}</text>
        </g>
        <rect x={left - 26} y={Y0 - 26} width={Wd + 52} height={34} rx={17} fill="#C9A06A" stroke={C.ink} strokeWidth={5} />
        <rect x={left - 26} y={Y0 + h - 8 - sisa * (Hmax - 196)} width={Wd + 52} height={34} rx={17} fill="#C9A06A" stroke={C.ink} strokeWidth={5} />
        {termites.map((tm, i) => (
          <g key={i} transform={`translate(${tm.x} ${tm.y}) rotate(${tm.a}) scale(2.2)`}>
            {[-6, 0, 6].map((lx) => <path key={lx} d={`M${lx} 0 l ${-4 + Math.sin(t * 30 + lx) * 2} -8 M${lx} 0 l ${-4 - Math.sin(t * 30 + lx) * 2} 8`} stroke={C.ink} strokeWidth={1.6} />)}
            <ellipse cx={-9} cy={0} rx={6} ry={4} fill="#F3E3C0" stroke={C.ink} strokeWidth={1.6} />
            <ellipse cx={0} cy={0} rx={5} ry={3.6} fill="#F3E3C0" stroke={C.ink} strokeWidth={1.6} />
            <ellipse cx={8} cy={0} rx={4} ry={3.4} fill="#C98A3A" stroke={C.ink} strokeWidth={1.6} />
          </g>
        ))}
      </svg>
      {kStamp !== undefined && stampP > 0 && sisa === 0 ? (
        <div style={{ position: "absolute", left: X, top: Y0 + Hmax - 40, transform: `translate(-50%, -50%) rotate(-7deg) scale(${1.6 - 0.6 * stampP})`, opacity: Math.min(1, stampP * 1.5) * (eating ? 1 - ease(t, kMakan!, 0.8) : 1),
          border: `8px solid ${C.crimson}`, borderRadius: 14, padding: "8px 26px 2px", fontFamily: `${BANGERS}, ${AMIRI}`, fontSize: 62, color: C.crimson, letterSpacing: 3,
          background: "rgba(255,246,224,0.85)", whiteSpace: "nowrap" }}>{stamp}</div>
      ) : null}
      {sisa > 0 ? (
        <div style={{ position: "absolute", left: X, top: Y0 + 330 + sisa * 240, transform: `translate(-50%, -50%) translateY(${(1 - sisa) * 30}px)`, opacity: sisa, fontFamily: BANGERS, fontSize: 64, letterSpacing: 3,
          color: C.ivory, WebkitTextStroke: `4px ${C.ink}`, paintOrder: "stroke fill", textShadow: `4px 4px 0 ${C.crimson}`, whiteSpace: "nowrap" }}>{caption}</div>
      ) : null}
    </AbsoluteFill>
  );
};

// =====================================================================
// 5. HargaNaik: label harga x1 -> x2 -> x5, bergetar, panah naik, koin jatuh
// =====================================================================
export const HargaNaik: React.FC<{ at: number; until: number; steps: { m: string; at: number }[]; x?: number; y?: number }> = ({ at, until, steps, x = 1480, y = 380 }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.45);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  let cur = 0;
  steps.forEach((s, i) => { if (t >= s.at) cur = i; });
  const since = t - steps[cur].at;
  const shake = since < 0.4 ? Math.sin(since * 60) * (1 - since / 0.4) * 10 : 0;
  const bump = since < 0.35 ? 1 + 0.25 * (1 - since / 0.35) : 1;
  const arrowH = 120 + cur * 110;
  return (
    <div style={{ ...full, opacity: o }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        {Array.from({ length: 14 }).map((_, i) => {
          const sp = 0.6 + random(`hc${i}`) * 0.6;
          const u = ((t - at) * sp + random(`ho${i}`)) % 1;
          return <Koin key={i} x={x - 300 + random(`hx${i}`) * 600} y={-40 + u * 1160} r={12 + random(`hr${i}`) * 8} o={0.9} />;
        })}
        <g transform={`translate(${x + 230} ${y + 170})`}>
          <rect x={-18} y={-arrowH} width={36} height={arrowH} fill={C.crimson} stroke={C.ink} strokeWidth={5} />
          <path d={`M-50 ${-arrowH} L0 ${-arrowH - 60} L50 ${-arrowH} Z`} fill={C.crimson} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${x + shake} ${y}) rotate(-8) scale(${(0.6 + 0.4 * p) * bump})`}>
          <path d="M-150 -90 H120 L170 0 L120 90 H-150 Z" fill={C.gold} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
          <circle cx={118} cy={0} r={14} fill="#FFF6E0" stroke={C.ink} strokeWidth={5} />
          <path d="M132 0 Q 200 -60 240 -20" fill="none" stroke={C.ink} strokeWidth={4} />
          <text x={-20} y={-34} textAnchor="middle" fontFamily={BANGERS} fontSize={40} fill={C.ink} letterSpacing={3}>HARGA</text>
          <text x={-20} y={62} textAnchor="middle" fontFamily={BANGERS} fontSize={110} fill={cur > 0 ? C.crimson : C.ink} letterSpacing={2}>{steps[cur].m}</text>
        </g>
      </svg>
    </div>
  );
};

// =====================================================================
// 6. StokMenipis: bar persediaan makanan turun ke nol dan berkedip
// =====================================================================
export const StokMenipis: React.FC<{ at: number; until: number; kHabis: number; x?: number; y?: number; label?: string }> = ({ at, until, kHabis, x = 1290, y = 860, label = "PERSEDIAAN MAKANAN" }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const p = popAt(t, at, 0.4);
  const o = Math.min(1, p * 1.4) * fadeOut(t, until);
  const f = interpolate(t, [at + 0.4, kHabis], [1, 0], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  const col = f > 0.5 ? "#5FA845" : f > 0.2 ? "#E8B33A" : C.crimson;
  const blink = f <= 0.001 ? (Math.sin(t * 14) > 0 ? 1 : 0.35) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 560, transform: `translateX(${(1 - p) * 60}px) rotate(-1deg)`, opacity: o,
      background: "rgba(20,16,12,0.9)", border: `5px solid ${C.gold}`, borderRadius: 16, padding: "12px 20px 16px", boxShadow: "0 0 30px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: READEX, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.gold }}>
        <span>{label}</span><span style={{ color: col, opacity: blink }}>{Math.round(f * 100)}%</span>
      </div>
      <div style={{ marginTop: 10, height: 44, borderRadius: 10, border: `4px solid ${C.ivory}`, background: "#2A2420", overflow: "hidden" }}>
        <div style={{ width: `${f * 100}%`, height: "100%", background: `repeating-linear-gradient(-45deg, ${col}, ${col} 16px, rgba(255,255,255,0.18) 16px, rgba(255,255,255,0.18) 26px)` }} />
      </div>
      {f <= 0.001 ? <div style={{ marginTop: 8, fontFamily: BANGERS, fontSize: 40, letterSpacing: 3, color: C.crimson, opacity: blink, textShadow: "0 2px 0 #000" }}>HABIS</div> : null}
    </div>
  );
};

// =====================================================================
// 7. DuaArus: harta Khadijah -> roti, harta Abu Lahab -> gembok; lalu NIAT BERBEDA
// =====================================================================
export const DuaArus: React.FC<{ at: number; until: number; kKiri: number; kKanan: number; kNiat: number }> = ({ at, until, kKiri, kKanan, kNiat }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.4) return null;
  const o = ease(t, at, 0.4) * fadeOut(t, until);
  const pl = ease(t, kKiri, 0.6), pr = ease(t, kKanan, 0.6), pn = popAt(t, kNiat, 0.45);
  const flow = (x0: number, x1: number, y: number, start: number, seed: string) => t < start ? null : Array.from({ length: 6 }).map((_, i) => {
    const u = ((t - start) * 0.55 + i / 6) % 1;
    const x = x0 + (x1 - x0) * u, yy = y - Math.sin(u * Math.PI) * 70;
    return <Koin key={seed + i} x={x} y={yy} r={14} o={Math.min(1, (t - start) * 2) * (u < 0.9 ? 1 : (1 - u) * 10)} />;
  });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
        <g opacity={pl} transform={`translate(${(1 - pl) * -80} 0)`}>
          <rect x={60} y={170} width={880} height={740} rx={24} fill="#F3D98A" stroke={C.ink} strokeWidth={7} />
          {lbl(500, 260, "KHADIJAH", 70, C.ivory)}
          <Peti x={230} y={560} s={1.6} lid={0.3} />
          {flow(300, 700, 520, kKiri + 0.3, "fl")}
          <Roti x={740} y={540} s={1.3} /><Roti x={700} y={610} s={1.1} /><Roti x={800} y={615} s={1.0} />
          {lbl(500, 800, "UNTUK MENYELAMATKAN", 50, C.ivory)}
        </g>
        <g opacity={pr} transform={`translate(${(1 - pr) * 80} 0)`}>
          <rect x={980} y={170} width={880} height={740} rx={24} fill="#3A4150" stroke={C.ink} strokeWidth={7} />
          {lbl(1420, 260, "ABU LAHAB", 70, "#FF9AA0")}
          <Pundi x={1150} y={560} s={1.7} />
          {flow(1230, 1630, 520, kKanan + 0.3, "fr")}
          <Gembok x={1690} y={560} s={2.2} />
          {lbl(1420, 800, "UNTUK MELAPARKAN", 50, "#FF9AA0")}
        </g>
      </svg>
      {pn > 0 ? (
        <div style={{ position: "absolute", left: 960, top: 540, transform: `translate(-50%, -50%) rotate(-5deg) scale(${0.4 + 0.6 * pn})`, opacity: Math.min(1, pn * 1.5), textAlign: "center" }}>
          <div style={{ fontFamily: BANGERS, fontSize: 40, color: C.ivory, letterSpacing: 4, WebkitTextStroke: `3px ${C.ink}`, paintOrder: "stroke fill" }}>SAMA-SAMA KELUAR HARTA</div>
          <div style={{ fontFamily: BANGERS, fontSize: 130, color: C.gold, letterSpacing: 4, WebkitTextStroke: `7px ${C.ink}`, paintOrder: "stroke fill", textShadow: `7px 7px 0 ${C.crimson}`, whiteSpace: "nowrap", lineHeight: 1 }}>NIAT BERBEDA</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// =====================================================================
// 8. TukarTempat: denah tenda dari atas, dua penanda bertukar diam-diam
// =====================================================================
export const TukarTempat: React.FC<{ at: number; until: number; kTukar: number; kAman?: number }> = ({ at, until, kTukar, kAman }) => {
  const t = useT();
  const q = ease(t, kTukar, 1.8);
  const A: P = [640, 600], B: P = [1280, 600];
  const nurPos: P = [A[0] + (B[0] - A[0]) * q, A[1] - Math.sin(q * Math.PI) * 170];
  const blkPos: P = [B[0] + (A[0] - B[0]) * q, B[1] + Math.sin(q * Math.PI) * 170];
  const moonU = interpolate(t, [at, until], [0, 1], clamp);
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  const am = kAman === undefined ? ease(t, kTukar + 2, 0.4) : ease(t, kAman, 0.4);
  return (
    <Kertas title="TEMPAT TIDUR DIPINDAH DIAM-DIAM" at={at} until={until} dark note="Denah tenda dilihat dari atas">
      <g transform={`translate(${300 + moonU * 1320} ${200 - Math.sin(moonU * Math.PI) * 60})`}>
        <circle r={40} fill="#FFF3C4" />
        <circle cx={18} cy={-10} r={36} fill="#24232B" />
      </g>
      <rect x={380} y={330} width={1160} height={560} rx={60} fill="#4A4338" stroke={C.ink} strokeWidth={8} />
      <rect x={380} y={330} width={1160} height={560} rx={60} fill="none" stroke="#8C7B5E" strokeWidth={4} strokeDasharray="20 14" />
      {[A, B].map(([x, y], i) => <rect key={i} x={x - 150} y={y - 90} width={300} height={180} rx={18} fill="#8A7458" stroke={C.ink} strokeWidth={5} />)}
      {q > 0 && q < 1 ? (
        <>
          <path d={`M${A[0]} ${A[1]} Q${(A[0] + B[0]) / 2} ${A[1] - 340} ${B[0]} ${B[1]}`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="14 12" opacity={0.8} />
          <path d={`M${B[0]} ${B[1]} Q${(A[0] + B[0]) / 2} ${B[1] + 340} ${A[0]} ${A[1]}`} fill="none" stroke="#9FB4C8" strokeWidth={5} strokeDasharray="14 12" opacity={0.8} />
        </>
      ) : null}
      <circle cx={nurPos[0]} cy={nurPos[1]} r={70 + glow * 8} fill="#FFE9A8" opacity={0.3} />
      <Sandal x={nurPos[0]} y={nurPos[1]} s={1.5} />
      <Selimut x={blkPos[0]} y={blkPos[1]} s={1.5} />
      {lbl(A[0], A[1] + 150, q < 0.5 ? "TERLIHAT SEMUA ORANG" : "KERABAT TIDUR DI SINI", 36, q < 0.5 ? C.ivory : "#BFD3E6")}
      {chip(B[0], B[1] + 150, "AMAN DARI PENGINTAI", am, C.gold, C.ink, 34)}
    </Kertas>
  );
};

// =====================================================================
// 9. JalurSelundup: kota -> lembah, karung bergerak, Abu Jahal menghadang
// =====================================================================
export const JalurSelundup: React.FC<{ at: number; until: number; kJalan: number; kHadang: number; kLewat?: number; kLewatDur?: number }> = ({ at, until, kJalan, kHadang, kLewat, kLewatDur = 1.6 }) => {
  const t = useT();
  const p0: P = [430, 720], p1: P = [760, 380], p2: P = [1160, 900], p3: P = [1500, 560];
  let u = interpolate(t, [kJalan, kHadang], [0, 0.5], clamp);
  if (kLewat !== undefined) u = Math.max(u, interpolate(t, [kLewat, kLewat + kLewatDur], [0.5, 1], clamp));
  const [sx, sy] = bez(p0, p1, p2, p3, u);
  const stop = t >= kHadang && (kLewat === undefined || t < kLewat);
  const jig = stop ? Math.sin(t * 40) * 4 : 0;
  const ph = popAt(t, kHadang, 0.35);
  const mid = bez(p0, p1, p2, p3, 0.5);
  const drawn = ease(t, at + 0.2, 0.9);
  return (
    <Kertas title="JALAN MENUJU LEMBAH" at={at} until={until} note="Ilustrasi sederhana, tidak sesuai skala">
      {[[260, 640], [340, 600], [300, 720], [380, 760], [220, 760], [420, 640]].map(([x, y], i) => <Rumah key={i} x={x} y={y} s={1.3} />)}
      {lbl(320, 860, "KOTA MAKKAH", 48, C.ivory)}
      <Gunung pts="1480,300 1620,180 1860,280 1860,900 1640,900 1580,720" />
      <Gunung pts="1420,820 1520,700 1600,760 1560,940" />
      {[[1600, 560], [1680, 620], [1640, 480]].map(([x, y], i) => <TendaKecil key={i} x={x} y={y} s={1.2} />)}
      {lbl(1660, 980, "SYI'B ABI THALIB", 44, C.gold)}
      <path d={`M${p0[0]} ${p0[1]} C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`} fill="none" stroke={BROWN} strokeWidth={10} strokeDasharray="22 18" strokeLinecap="round" pathLength={1}
        style={{ strokeDasharray: `${drawn} 1` }} opacity={0.85} />
      <path d={`M${p0[0]} ${p0[1]} C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`} fill="none" stroke="#F6EBD2" strokeWidth={4} strokeDasharray="10 22" opacity={drawn} />
      {ph > 0 ? (
        <g>
          <g opacity={Math.min(1, ph * 1.3)} transform={`translate(${mid[0] + 120} ${mid[1] + 40})`}><Sosok x={0} y={0} s={1.25} fill={OKER} /></g>
          <g transform={`translate(${mid[0] + 60} ${mid[1] - 30}) scale(${ph})`}>
            <circle r={44} fill={C.crimson} stroke={C.ink} strokeWidth={5} />
            <path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke={C.ivory} strokeWidth={10} strokeLinecap="round" />
          </g>
          {chip(mid[0] + 140, mid[1] - 120, "ABU JAHAL MENGHADANG", ph, C.crimson, C.ivory, 32)}
        </g>
      ) : null}
      {t >= kJalan - 0.1 ? <Karung x={sx + jig} y={sy - 30} s={1.5} rot={jig * 2} /> : null}
      {kLewat !== undefined ? chip(1500, 420, "TIDAK PERNAH CUKUP", popAt(t, kLewat + kLewatDur, 0.4), C.gold, C.ink, 34) : null}
    </Kertas>
  );
};

// =====================================================================
// 10. LimaNama: lima kartu bayangan membentuk lingkaran rencana
// =====================================================================
export const LimaNama: React.FC<{ at: number; until: number; names: { name: string; note?: string; at: number }[]; kLingkar: number; center?: string }> = ({
  at, until, names, kLingkar, center = "RENCANA MALAM HARI",
}) => {
  const t = useT();
  const R = 330, cx = 960, cy = 590;
  const pos = names.map((_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [cx + Math.cos(a) * R * 1.35, cy + Math.sin(a) * R] as P; });
  const pl = ease(t, kLingkar, 1.0);
  return (
    <Kertas title="LIMA ORANG YANG HATINYA BELUM MATI" at={at} until={until} dark>
      {pl > 0 ? <polygon points={pos.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.gold} strokeWidth={6} pathLength={1} strokeDasharray={`${pl} 1`} strokeLinejoin="round" /> : null}
      {pl > 0 ? lbl(cx, cy + 16, center, 50, C.gold, "middle", ease(t, kLingkar + 0.6, 0.4)) : null}
      {names.map((n, i) => {
        const p = popAt(t, n.at, 0.4);
        if (p <= 0) return null;
        const [x, y] = pos[i];
        return (
          <g key={i} opacity={Math.min(1, p * 1.4)} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}>
            <rect x={-190} y={-74} width={380} height={148} rx={18} fill="#F6EBD2" stroke={C.ink} strokeWidth={5} />
            <rect x={-176} y={-60} width={104} height={120} rx={12} fill="#3A3640" stroke={C.ink} strokeWidth={4} />
            <g opacity={0.85}><Sosok x={-124} y={52} s={0.95} fill="#15131A" /></g>
            <text x={-58} y={n.note ? -6 : 14} fontFamily={BANGERS} fontSize={n.name.length > 13 ? 34 : 40} fill={C.ink} letterSpacing={1.5}>{n.name}</text>
            {n.note ? <text x={-58} y={34} fontFamily={READEX} fontWeight={700} fontSize={21} fill={BROWN}>{n.note}</text> : null}
          </g>
        );
      })}
    </Kertas>
  );
};

// =====================================================================
// 11. LimaSuara: denah Ka'bah, lima titik suara bergantian, kerumunan ikut menyala, Abu Jahal meredup
// =====================================================================
export const LimaSuara: React.FC<{ at: number; until: number; voices: { name: string; at: number }[]; kAJ: number; kRamai: number; kRedup: number }> = ({
  at, until, voices, kAJ, kRamai, kRedup,
}) => {
  const t = useT();
  const cx = 960, cy = 600;
  const spots: P[] = [[560, 430], [1380, 420], [1480, 780], [480, 790], [1000, 930]];
  const aj: P = [960, 300];
  const crowd = Array.from({ length: 70 }).map((_, i) => {
    const a = random(`ca${i}`) * Math.PI * 2, rr = 0.55 + random(`cr${i}`) * 0.45;
    return { x: cx + Math.cos(a) * 620 * rr, y: cy + Math.sin(a) * 330 * rr, th: kRamai + random(`ct${i}`) * 2.4 };
  });
  const rings = (x: number, y: number, start: number, col: string) => t < start || t > start + 2.6 ? null : [0, 1, 2].map((i) => {
    const u = ((t - start) * 1.1 + i / 3) % 1;
    return <circle key={i} cx={x} cy={y} r={30 + u * 110} fill="none" stroke={col} strokeWidth={6 * (1 - u)} opacity={1 - u} />;
  });
  const red = ease(t, kRedup, 0.8);
  const ajOn = t >= kAJ;
  return (
    <Kertas title="SUARA DARI TEMPAT BERBEDA" at={at} until={until} dark note="Halaman Ka'bah dilihat dari atas">
      <ellipse cx={cx} cy={cy} rx={640} ry={350} fill="#3A3833" stroke="#5A564C" strokeWidth={4} />
      <ellipse cx={cx} cy={cy} rx={260} ry={150} fill="none" stroke="#5A564C" strokeWidth={3} strokeDasharray="12 10" />
      <Kabah x={cx} y={cy} s={2} />
      {crowd.map((c, i) => <circle key={i} cx={c.x} cy={c.y} r={9} fill={t >= c.th ? C.gold : "#8C877C"} stroke={C.ink} strokeWidth={2} opacity={t >= c.th ? 1 : 0.7} />)}
      {voices.map((v, i) => {
        const [x, y] = spots[i % spots.length];
        const on = t >= v.at;
        const p = popAt(t, v.at, 0.35);
        return (
          <g key={i}>
            {rings(x, y, v.at, C.ivory)}
            <circle cx={x} cy={y} r={on ? 22 : 14} fill={on ? C.ivory : "#BDB6A6"} stroke={C.ink} strokeWidth={4} />
            {chip(x, y - 56, v.name, p, C.ivory, C.ink, 30)}
          </g>
        );
      })}
      <g opacity={1 - red * 0.75} transform={`translate(${aj[0]} ${aj[1]}) scale(${1 - red * 0.4}) translate(${-aj[0]} ${-aj[1]})`}>
        {ajOn ? rings(aj[0], aj[1], kAJ, C.crimson) : null}
        <circle cx={aj[0]} cy={aj[1]} r={ajOn ? 24 : 14} fill={C.crimson} stroke={C.ink} strokeWidth={4} />
        {chip(aj[0], aj[1] - 58, "ABU JAHAL", popAt(t, kAJ, 0.35), C.crimson, C.ivory, 30)}
      </g>
      {chip(cx, 1000, "ORANG-ORANG MULAI SETUJU", ease(t, kRamai + 1.2, 0.4), C.gold, C.ink, 36)}
    </Kertas>
  );
};

// =====================================================================
// Fx ruang gambar
// =====================================================================
// daun kering berputar jatuh
export const Leaves: React.FC<{ t0: number; t1: number; n?: number; seed: string; x0?: number; x1?: number }> = ({ t0, t1, n = 16, seed, x0 = 0, x1 = 1920 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const o = win(t, t0, t1, 0.5, 0.5);
  return (
    <svg style={{ ...full, opacity: o }} viewBox="0 0 1920 1080">
      {Array.from({ length: n }).map((_, i) => {
        const sp = 0.07 + random(`${seed}s${i}`) * 0.07;
        const u = ((t - t0) * sp + random(`${seed}o${i}`)) % 1;
        const x = x0 + random(`${seed}x${i}`) * (x1 - x0) + Math.sin((t + i) * 1.6) * 60;
        const y = -40 + u * 1160;
        const rot = (t * (60 + random(`${seed}r${i}`) * 120) + i * 40) % 360;
        const sc = 0.7 + random(`${seed}z${i}`) * 0.8;
        const col = ["#8A6A3A", "#A47C3E", "#6F6A3A", "#B58B4E"][i % 4];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc} ${sc * (0.6 + 0.4 * Math.abs(Math.sin(t * 3 + i)))})`}>
            <path d="M0 -16 Q14 -4 0 16 Q-14 -4 0 -16 Z" fill={col} stroke={C.ink} strokeWidth={2} />
            <path d="M0 -14 V14" stroke={C.ink} strokeWidth={1.5} />
          </g>
        );
      })}
    </svg>
  );
};
// udara panas bergelombang (pita terang tipis yang naik dan bergelombang)
export const HeatHaze: React.FC<{ t0: number; t1: number; y0?: number; y1?: number; strength?: number }> = ({ t0, t1, y0 = 300, y1 = 1080, strength = 0.12 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const o = win(t, t0, t1, 0.6, 0.6);
  const bands = 7;
  return (
    <svg style={{ ...full, opacity: o, mixBlendMode: "screen" }} viewBox="0 0 1920 1080">
      <defs>
        <linearGradient id="hh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE2A8" stopOpacity={0} />
          <stop offset="0.5" stopColor="#FFE2A8" stopOpacity={strength} />
          <stop offset="1" stopColor="#FFE2A8" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={y0} width={1920} height={y1 - y0} fill="#FFB84D" opacity={strength * 0.35} />
      {Array.from({ length: bands }).map((_, i) => {
        const u = ((t - t0) * 0.08 + i / bands) % 1;
        const y = y1 - u * (y1 - y0);
        const pts = Array.from({ length: 25 }).map((__, j) => `${j * 80},${y + Math.sin(j * 0.9 + t * 2.2 + i) * 10}`);
        const pts2 = Array.from({ length: 25 }).map((__, j) => `${(24 - j) * 80},${y + 46 + Math.sin((24 - j) * 0.9 + t * 2.2 + i + 1) * 10}`);
        return <polygon key={i} points={[...pts, ...pts2].join(" ")} fill="url(#hh)" opacity={Math.sin(u * Math.PI)} />;
      })}
    </svg>
  );
};
// rayap kecil berjalan di area [x0..x1]x[y0..y1]
export const Termites: React.FC<{ t0: number; t1: number; n?: number; seed: string; x0: number; x1: number; y0: number; y1: number; size?: number }> = ({ t0, t1, n = 5, seed, x0, x1, y0, y1, size = 2.4 }) => {
  const t = useT();
  if (t < t0 - 0.1 || t > t1 + 0.1) return null;
  const o = win(t, t0, t1, 0.4, 0.4);
  return (
    <svg style={{ ...full, opacity: o }} viewBox="0 0 1920 1080">
      {Array.from({ length: n }).map((_, i) => {
        const sp = 0.05 + random(`${seed}s${i}`) * 0.06;
        const u = ((t - t0) * sp + random(`${seed}o${i}`)) % 1;
        const dir = random(`${seed}d${i}`) > 0.5 ? 1 : -1;
        const x = dir > 0 ? x0 + u * (x1 - x0) : x1 - u * (x1 - x0);
        const y = y0 + random(`${seed}y${i}`) * (y1 - y0) + Math.sin(t * 2 + i * 2) * 30;
        const ang = (dir > 0 ? 0 : 180) + Math.cos(t * 2 + i * 2) * 25;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${ang}) scale(${size})`}>
            {[-6, 0, 6].map((lx) => <path key={lx} d={`M${lx} 0 l ${-4 + Math.sin(t * 30 + lx + i) * 2} -8 M${lx} 0 l ${-4 - Math.sin(t * 30 + lx + i) * 2} 8`} stroke={C.ink} strokeWidth={1.6} />)}
            <ellipse cx={-9} cy={0} rx={6} ry={4} fill="#F3E3C0" stroke={C.ink} strokeWidth={1.6} />
            <ellipse cx={0} cy={0} rx={5} ry={3.6} fill="#F3E3C0" stroke={C.ink} strokeWidth={1.6} />
            <ellipse cx={8} cy={0} rx={4} ry={3.4} fill="#C98A3A" stroke={C.ink} strokeWidth={1.6} />
          </g>
        );
      })}
    </svg>
  );
};
