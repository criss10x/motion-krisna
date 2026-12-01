// #82 sembilan-penghapus. Script Inggris user (1 Des), naskah v1 disetujui. Objek utama: pohon daun kering = dosa.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ramp, win, lerp, pulse, BACK, EASE } from "./util";
import { INK, inkText } from "./toon";
import { EndCard } from "./hud";
import { AMIRI, ShareIcon } from "./ill";
import { Chip } from "./hud78";
import cues from "../public/cues.json";
import { F, SV, T, Pill, GOLD, GOLDHI, CREAM } from "./scenes80";
import { Vignette } from "./worlds80";
import { WTree, WDuri, WKamar, WDemam, WTungku, WWudhu, WMasjid, WAamiin, WSalam, WMakan, WRezeki, WBaik, WTobat, DosaTree, Leaf } from "./worlds82";

const WD = cues.words as { w: string; s: number; e: number }[];
const ws = (i: number) => WD[i].s;
const SC = cues.scenes.map((s) => s.start);
const END = SC[SC.length - 1];
const [, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12] = SC;
/** takarir karaoke per ±4 kata */
const CHUNKS = (() => { const r: number[][] = []; let c: number[] = [];
  WD.forEach((w, i) => { c.push(i); const gap = i + 1 < WD.length ? WD[i + 1].s - w.e : 9; if (c.length >= 4 || /[.?!,]$/.test(w.w) || gap > 0.45 || SC.some((s) => i + 1 < WD.length && s > w.s && s <= WD[i + 1].s)) { r.push(c); c = []; } }); return r; })();
const Caps: React.FC<{ t: number }> = ({ t }) => {
  if (t >= END || t < 0.2) return null;
  const i = CHUNKS.findIndex((c, k) => t >= ws(c[0]) - 0.08 && (k + 1 >= CHUNKS.length || t < ws(CHUNKS[k + 1][0]) - 0.08));
  if (i < 0) return null; const c = CHUNKS[i];
  if (t > WD[c[c.length - 1]].e + 0.7) return null;
  return <div style={{ position: "absolute", left: 0, top: 1366, width: 1080, display: "flex", justifyContent: "center" }}>
    <div style={{ ...F, fontWeight: 700, fontSize: 40, background: "rgba(8,6,20,0.82)", borderRadius: 18, padding: "8px 24px", whiteSpace: "nowrap" }}>
      {c.filter((k) => WD[k].w).map((k) => <span key={k} style={{ color: t >= ws(k) - 0.05 ? (t < WD[k].e + 0.05 ? GOLD : "#fff") : "#8a88a8", marginRight: 10 }}>{WD[k].w}</span>)}
    </div></div>;
};

/** judul di atas dunia ilustrasi */
const Ti: React.FC<{ t: number; a: number; b: number; y?: number; s?: number; children: React.ReactNode }> = ({ t, a, b, y = 350, s = 66, children }) => {
  const o = win(t, a, b, 0.22); if (o <= 0.01) return null;
  return <div style={{ position: "absolute", left: 60, top: y, width: 960, textAlign: "center", ...F, fontWeight: 700, fontSize: s, lineHeight: 1.14, color: "#fff", textShadow: inkText(8), opacity: o, scale: String(0.84 + 0.16 * ramp(t, a, a + 0.4, BACK)) }}>{children}</div>;
};
const Nomor: React.FC<{ t: number; a: number; b: number; n: number; text: React.ReactNode; c: string }> = ({ t, a, b, n, text, c }) => {
  const o = win(t, a, b, 0.22); if (o <= 0.01) return null; const p = ramp(t, a, a + 0.45, BACK);
  return <div style={{ position: "absolute", left: 60, top: 322, width: 960, display: "flex", alignItems: "center", justifyContent: "center", gap: 28, opacity: o, scale: String(0.7 + 0.3 * p) }}>
    <div style={{ flex: "none", width: 150, height: 150, borderRadius: 75, background: c, border: `9px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...F, fontWeight: 700, fontSize: 104, color: "#fff", textShadow: inkText(7) }}>{n}</div>
    <div style={{ ...F, fontWeight: 700, fontSize: 66, lineHeight: 1.08, color: "#fff", textShadow: inkText(8) }}>{text}</div></div>;
};
/** kartu ayat kecil: Arab + arti inti */
const Ayat: React.FC<{ t: number; a: number; b: number; ar: React.ReactNode; id?: React.ReactNode; y?: number; size?: number }> = ({ t, a, b, ar, id, y = 330, size = 50 }) => {
  const o = win(t, a, b, 0.25); if (o <= 0.01) return null;
  return <div style={{ position: "absolute", left: 70, top: y, width: 940, padding: "14px 26px 22px", boxSizing: "border-box", borderRadius: 34, background: "rgba(10,8,30,.88)", border: `4px solid ${GOLDHI}`, textAlign: "center", opacity: o, scale: String(0.88 + 0.12 * ramp(t, a, a + 0.4, BACK)) }}>
    <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: size, lineHeight: 1.6, direction: "rtl", color: GOLDHI }}>{ar}</div>{id && <div style={{ ...F, fontWeight: 700, fontSize: 38, lineHeight: 1.22, color: "#fff" }}>{id}</div>}</div>;
};
const C9 = ["#d0603a", "#5a6ab0", "#d8503a", "#2f8fb0", "#c88a2a", "#2f8a6a", "#b8703a", "#b8584a", "#8a5aa8"];
const DOA: [string, number][] = [["الْحَمْدُ", 118], ["لِلَّهِ", 119], ["الَّذِي", 120], ["أَطْعَمَنِي", 121], ["هَذَا", 122], ["وَرَزَقَنِيهِ", 123], ["مِنْ", 124], ["غَيْرِ", 125], ["حَوْلٍ", 126], ["مِنِّي", 127], ["وَلَا", 128], ["قُوَّةٍ", 129]];
const DONE = [24, 41, 47, 63, 80, 102, 111, 151, 160].map((i) => ws(i));
/** deret 9 daun: hitungan penonton */
const Row: React.FC<{ t: number }> = ({ t }) => { const o = ramp(t, S2 - 0.2, S2 + 0.3) * (1 - ramp(t, S11 - 0.3, S11)); if (o <= 0.01) return null; return <SV o={o}>{DONE.map((d, i) => { const k = ramp(t, d, d + 0.45, BACK), on = t >= SC[i + 2] - 0.1 && t < SC[i + 3] - 0.1, x = 110 + i * 62; return <g key={i}><circle cx={x} cy={284} r={on ? 29 : 25} fill={k > 0.5 ? GOLD : "rgba(14,10,30,.85)"} stroke={on ? "#fff" : INK} strokeWidth={on ? 5 : 4} />{k < 0.99 && <Leaf x={x} y={284 + 22 + 120 * k} s={0.66} rot={k * 160} c="#c8602c" o={1 - k} />}{k > 0.2 && <path d={`M${x - 12},285 l9,10 l16,-20`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k} />}</g>; })}</SV>; };
export const SembilanPenghapus: React.FC = () => {
  const { fps } = useVideoConfig(); const t = useCurrentFrame() / fps;
  const pop = (i: number, d = 0.38) => ramp(t, ws(i) - 0.1, ws(i) - 0.1 + d, BACK);
  const on = (a: number, b: number, f = 0.3) => (a === 0 ? 1 : ramp(t, a - f / 2, a + f / 2)) * (t > b + f / 2 + 0.02 ? 0 : 1);
  const lin = (x: number) => x, TK = ws(49) - 0.12, RZ = ws(139) - 0.15, MK = ws(147) - 0.15;
  const G = "#B8F4C8";
  return (
    <AbsoluteFill style={{ backgroundColor: "#08061a", overflow: "hidden" }}>
      <Audio src={staticFile("narasi.wav")} />
      <WTree t={t} o={on(0, S2)} z={1.0 + 0.012 * t + 0.16 * ramp(t, S1, S1 + 1.2, EASE)} dy={10} shed={0.05 + 0.3 * ramp(t, 0.3, S2, lin)} gust={pulse(t, ws(1), 1.4) + pulse(t, ws(8), 1)} />
      <WDuri t={t} o={on(S2, S3)} prick={ramp(t, ws(20), ws(22) + 0.6, lin)} shed={ramp(t, ws(23), ws(27) + 0.2, lin)} heal={ramp(t, ws(24), ws(26))} />
      <WKamar t={t} o={on(S3, S4)} think={ramp(t, ws(29) - 0.1, ws(35), lin)} sad={ramp(t, ws(36), ws(39))} shed={ramp(t, ws(40), ws(43) + 0.4, lin)} dawn={ramp(t, ws(40) - 0.1, ws(43) + 0.4, EASE)} />
      <WDemam t={t} o={on(S4, TK)} heat={ramp(t, ws(45) - 0.2, ws(46) + 0.4, EASE)} shed={ramp(t, ws(46), TK + 0.2, lin)} />
      <WTungku t={t} o={on(TK, S5)} blow={0.5 + 0.5 * Math.sin(t * 6)} pure={ramp(t, ws(52), ws(55) + 0.3, lin)} />
      <WWudhu t={t} o={on(S5, S6)} parts={[59, 60, 62].map((i) => pop(i))} flow={ramp(t, ws(57) - 0.2, ws(57) + 0.3)} clean={ramp(t, ws(63), ws(65) + 0.5, lin)} />
      <WMasjid t={t} o={on(S6, S7)} home={pop(71) * (1 - ramp(t, ws(74) - 0.1, ws(74) + 0.2))} walk={ramp(t, ws(74), ws(82), lin)} erase={ramp(t, ws(79), ws(81) + 0.5, lin)} rise={ramp(t, ws(83), ws(85) + 0.4, EASE)} />
      <WAamiin t={t} o={on(S7, S8)} say={ramp(t, ws(88) - 0.1, ws(88) + 0.4)} angel={ramp(t, ws(96) - 0.15, ws(97) + 0.3)} meet={ramp(t, ws(98), ws(99), EASE)} shed={ramp(t, ws(99), ws(102) + 0.4, lin)} />
      <WSalam t={t} o={on(S8, S9)} near={ramp(t, S8, ws(105), EASE)} shake={ramp(t, ws(104), ws(105)) * (1 - ramp(t, ws(112), ws(113)))} shed={ramp(t, ws(109), ws(111) + 0.5, lin)} part={ramp(t, ws(112), ws(113) + 0.5, EASE)} />
      <WMakan t={t} o={on(S9, RZ)} eat={ramp(t, S9, ws(117), lin)} doa={ramp(t, ws(117), ws(118)) * (1 - 0.8 * ramp(t, ws(136) - 0.2, ws(136)))} hi={ramp(t, ws(136), ws(137))} shed={0} />
      <WRezeki t={t} o={on(RZ, MK)} rain={ramp(t, ws(139), ws(140)) * (1 - ramp(t, ws(142), ws(144)))} grow={ramp(t, ws(140), ws(144), lin)} small={ramp(t, ws(142) - 0.2, ws(144), EASE)} />
      <WMakan t={t} o={on(MK, S10)} eat={1} doa={1} hi={0} shed={ramp(t, ws(148), ws(151) + 0.5, lin)} />
      <WBaik t={t} o={on(S10, S11)} bad={ramp(t, S10 + 0.1, S10 + 0.5, BACK)} good={ramp(t, ws(153) - 0.1, ws(155), EASE)} wipe={ramp(t, ws(159) - 0.1, ws(162) + 0.4, lin)} />
      <WTobat t={t} o={on(S11, S12)} z={1 + 0.12 * ramp(t, ws(168) - 0.2, ws(170), EASE) - 0.12 * ramp(t, ws(171) - 0.2, ws(172), EASE)} shed={lerp(0.42, 1.04, ramp(t, S11, ws(167), lin))} rock={ramp(t, ws(166), ws(168))} pulse={win(t, ws(168), ws(171) - 0.2, 0.2)} sujud={ramp(t, ws(171) - 0.1, ws(172) + 0.3, lin)} drop={[0, 1, 2, 3].map((i) => ramp(t, ws(174) + i * 0.16, ws(174) + i * 0.16 + 0.75, lin))} green={ramp(t, ws(175), S12 + 0.1, EASE)} />
      {t > S12 - 0.2 && <WTobat t={t} o={on(S12, END)} z={1.02} shed={1.04} rock={0} pulse={0} sujud={0} drop={[1, 1, 1, 1]} green={1} px={900} />}
      <Vignette /><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,4,24,.42) 0%, rgba(6,4,24,.2) 24%, rgba(6,4,24,0) 40%)" }} />

      <div style={{ position: "absolute", top: 320, left: 50, width: 980, textAlign: "center", ...F, fontWeight: 700, color: "#fff", textShadow: inkText(9), fontSize: 80, lineHeight: 1.06, opacity: 1 - ramp(t, S1 - 0.15, S1 + 0.05) }}>Dosamu <span style={{ color: "#FFB27A", fontSize: 104 }}>berguguran</span><br />setiap hari,<br />tanpa kamu <span style={{ color: GOLD }}>sadari.</span></div>
      <Ti t={t} a={S1 + 0.02} b={ws(10) - 0.1} s={74}>Ini <span style={{ color: GOLD, fontSize: 120 }}>9</span> caranya</Ti>
      <Ti t={t} a={ws(10) - 0.05} b={S2 - 0.05} s={72}>Coba hitung, hari ini<br />kamu dapat <span style={{ color: GOLD }}>berapa?</span></Ti>
      <SV o={win(t, S1 + 0.1, S2 - 0.02, 0.2)}>{C9.map((c, i) => { const k = ramp(t, ws(8) + i * 0.17, ws(8) + i * 0.17 + 0.4, BACK), x = 300 + (i % 3) * 250, y = 800 + Math.floor(i / 3) * 190 + 10 * Math.sin(t * 2 + i); return <g key={i} transform={`translate(${x} ${y}) scale(${k}) rotate(${4 * Math.sin(t * 1.6 + i)})`}><Leaf x={0} y={84} s={2.7} rot={0} c={mixLeaf(i)} ink={3} /><T x={0} y={30} s={92}>{i + 1}</T></g>; })}</SV>
      <Row t={t} />

      <Nomor t={t} a={S2 + 0.05} b={S3 - 0.1} n={1} text="Rasa sakit" c={C9[0]} />
      <SV o={win(t, ws(23) - 0.1, S3 - 0.1, 0.2)}><Pill x={360} y={640} text="sebagian dosa dihapus" k={pop(24)} c={G} size={44} /></SV>
      <Chip t={t} a={ws(20)} b={S3 - 0.1} text="HR Bukhari 5640" y={1290} size={28} />

      <Nomor t={t} a={S3 + 0.05} b={S4 - 0.1} n={2} text={<>Cemas<br />dan sedih</>} c={C9[1]} />
      <Chip t={t} a={ws(32)} b={S4 - 0.1} text="HR Bukhari 5641" y={1290} size={28} />

      <Nomor t={t} a={S4 + 0.05} b={TK - 0.05} n={3} text="Demam" c={C9[2]} />
      <Ti t={t} a={TK + 0.05} b={S5 - 0.1} s={62}>Seperti tungku membersihkan<br /><span style={{ color: "#FFC06A" }}>kotoran besi</span></Ti>
      <Chip t={t} a={ws(46)} b={S5 - 0.1} text="HR Muslim 2575" y={1290} size={28} />

      <Nomor t={t} a={S5 + 0.05} b={S6 - 0.1} n={4} text="Wudhu" c={C9[3]} />
      <SV o={win(t, ws(63) - 0.1, S6 - 0.1, 0.2)}><Pill x={540} y={640} text="keluar bersama air" k={pop(63)} c="#D8F4FF" size={46} /></SV>
      <Chip t={t} a={ws(58)} b={S6 - 0.1} text="HR Muslim 244" y={1290} size={28} />

      <Nomor t={t} a={S6 + 0.05} b={ws(78) - 0.15} n={5} text={<>Berjalan<br />ke masjid</>} c={C9[4]} />
      <Ti t={t} a={ws(78) - 0.1} b={S7 - 0.1} s={62}><span style={{ color: "#FFB0A0" }}>1 langkah</span> menghapus dosa<div style={{ opacity: ramp(t, ws(82) - 0.1, ws(82) + 0.2) }}><span style={{ color: GOLD }}>1 langkah</span> mengangkat derajat</div></Ti>
      <SV o={win(t, ws(71) - 0.1, ws(78) - 0.15, 0.2)}><Pill x={700} y={1010} text="wudhu di rumah" k={pop(71) * (1 - ramp(t, ws(74) - 0.1, ws(74) + 0.2))} c="#D8F4FF" size={40} /><Pill x={420} y={700} text="untuk shalat wajib" k={pop(76)} c={GOLD} size={44} /></SV>
      <Chip t={t} a={ws(70)} b={S7 - 0.1} text="HR Muslim 666" y={1290} size={28} />

      <Nomor t={t} a={S7 + 0.05} b={ws(99) - 0.15} n={6} text={<>Aamiin<br />di belakang imam</>} c={C9[5]} />
      <Ti t={t} a={ws(99) - 0.1} b={S8 - 0.1}>Dosamu yang lalu<br /><span style={{ color: G }}>diampuni</span></Ti>
      <SV o={win(t, ws(96) - 0.1, ws(99), 0.2)}><Pill x={800} y={610} text="aamiin para malaikat" k={pop(97)} c={GOLDHI} size={32} /></SV>
      <Chip t={t} a={ws(92)} b={S8 - 0.1} text="HR Bukhari 780" y={1290} size={28} />

      <Nomor t={t} a={S8 + 0.05} b={ws(109) - 0.15} n={7} text={<>Bersalaman<br />saat bertemu</>} c={C9[6]} />
      <Ti t={t} a={ws(109) - 0.1} b={S9 - 0.1}>Kalian berdua <span style={{ color: G }}>diampuni</span><div style={{ opacity: ramp(t, ws(112) - 0.1, ws(112) + 0.2) }}>sebelum berpisah</div></Ti>
      <Chip t={t} a={ws(105)} b={S9 - 0.1} text="HR Abu Dawud 5212 (Al-Albani: shahih) · sesama jenis atau mahram" y={1290} size={25} />

      <Nomor t={t} a={S9 + 0.05} b={ws(117) - 0.15} n={8} text={<>Sehabis makan,<br />baca ini</>} c={C9[7]} />
      <Ayat t={t} a={ws(117) - 0.05} b={ws(130) - 0.1} size={62} ar={<>{DOA.slice(0, 5).map(([w, i]) => <span key={i} style={{ color: t >= ws(i) - 0.06 ? (t < WD[i].e ? "#fff" : GOLD) : "#9a8a6a" }}>{w} </span>)}<br />{DOA.slice(5, 12).map(([w, i]) => <span key={i} style={{ color: t >= ws(i) - 0.06 ? (t < WD[i].e ? "#fff" : GOLD) : "#9a8a6a" }}>{w} </span>)}</>} />
      <Ayat t={t} a={ws(130) - 0.05} b={ws(147) - 0.2} size={44} ar={<>الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا<br />وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ</>} id={t < ws(139) - 0.15 ? <>Segala puji bagi Allah<br /><span style={{ color: GOLD, opacity: t > ws(136) - 0.1 ? 1 : 0 }}>yang memberiku makanan ini</span></> : <><span style={{ color: GOLD }}>dan merezekikannya kepadaku</span><br /><span style={{ opacity: t > ws(142) - 0.1 ? 1 : 0 }}>tanpa daya dan kekuatan dariku</span></>} />
      <Ti t={t} a={ws(147) - 0.1} b={S10 - 0.1}>Dosamu yang lalu<br /><span style={{ color: G }}>diampuni</span></Ti>
      <Chip t={t} a={ws(118)} b={S10 - 0.1} text="HR Tirmidzi 3458 (hasan)" y={1290} size={28} />

      <Nomor t={t} a={S10 + 0.05} b={ws(158) - 0.15} n={9} text={<>1 kebaikan setelah<br />1 keburukan</>} c={C9[8]} />
      <Ti t={t} a={ws(158) - 0.1} b={S11 - 0.1}>Yang <span style={{ color: GOLD }}>baik</span> menghapus<br />yang <span style={{ color: "#C8B0E0" }}>buruk</span></Ti>
      <Chip t={t} a={ws(154)} b={S11 - 0.1} text="HR Tirmidzi 1987 (hasan) · QS Hud 11:114" y={1290} size={28} />

      <Ti t={t} a={S11 + 0.05} b={ws(168) - 0.15}>Semua ini membersihkan<br /><span style={{ color: "#FFC06A" }}>dosa-dosa kecil</span></Ti>
      <Ti t={t} a={ws(168) - 0.1} b={ws(171) - 0.15} s={72}>Untuk yang <span style={{ color: "#FF9A8A", fontSize: 110 }}>besar…</span></Ti>
      <Ti t={t} a={ws(171) - 0.1} b={S12 - 0.05}>Kembalilah <span style={{ color: GOLD }}>kepada Allah</span><div style={{ opacity: ramp(t, ws(174) - 0.1, ws(174) + 0.2) }}>dan <span style={{ color: G }}>mintalah ampun</span></div></Ti>
      <Chip t={t} a={S11 + 0.3} b={ws(171) - 0.15} text="HR Muslim 233 · QS An-Nisa 4:31" y={1290} size={28} />
      <Chip t={t} a={ws(171)} b={S12 - 0.1} text="QS Az-Zumar 39:53" y={530} size={28} />

      <Ti t={t} a={S12 + 0.05} b={END + 0.1} s={62}>Save, dan kirim ke seseorang<br />yang <span style={{ color: GOLD }}>merasa jauh dari Allah</span></Ti>
      {t > S12 - 0.1 && t < END + 0.4 && (() => { const k = ramp(t, S12, S12 + 0.4, BACK), fp = ramp(t, ws(181), ws(181) + 1.1, lin), y = 960 + (1 - k) * 400, sv = ramp(t, ws(177), ws(177) + 0.3, BACK); return <>
        <SV><g transform={`translate(235 ${y})`}><rect x={-140} y={-270} width={280} height={560} rx={44} fill="#14121e" stroke={INK} strokeWidth={9} /><rect x={-118} y={-238} width={236} height={400} rx={20} fill="#7a3f5a" /><DosaTree x={10} y={140} s={0.28} t={t} shed={0.3} /><T x={0} y={-168} s={40}>9 cara</T><rect x={-104} y={188} width={128} height={74} rx={37} fill={GOLD} stroke={INK} strokeWidth={6} /><g transform={`translate(78 225) scale(${1 + 0.3 * pulse(t, ws(177), 0.5)})`}><path d="M-24,-34 H24 V34 L0,14 L-24,34 Z" fill={sv > 0.5 ? GOLD : "#fff"} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>
          {fp > 0 && fp < 1 && <g transform={`translate(${lerp(330, 900, fp)} ${lerp(1120, 720, fp)}) scale(1.5)`}><path d="M-30,10 L34,-18 L4,26 L-4,12 Z" fill="#fff" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>}</SV>
        <div style={{ position: "absolute", left: 173, top: y + 203, width: 44, height: 44, scale: String(1 + 0.2 * pulse(t, ws(181), 0.6)) }}><ShareIcon c={INK} /></div></>; })()}
      <div style={{ position: "absolute", right: 150, top: 256, display: "flex", alignItems: "center", gap: 8, opacity: ramp(t, 1.8, 2.4) * (1 - ramp(t, END - 0.3, END)) }}>
        <Img src={staticFile("logo.png")} style={{ width: 28, height: 28 }} /><div style={{ ...F, fontWeight: 700, fontSize: 20, color: CREAM, textShadow: "0 2px 8px #000" }}>Muslim Leveling</div></div>
      <Caps t={t} />
      {t > END - 0.05 && <AbsoluteFill style={{ opacity: ramp(t, END, END + 0.4) }}><EndCard t={t} end={END} /></AbsoluteFill>}
    </AbsoluteFill>
  );
};
const mixLeaf = (i: number) => ["#c8602c", "#a8462c", "#d07a2c", "#8e4a2a", "#b8552e"][i % 5];
