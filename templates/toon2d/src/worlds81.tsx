// Dunia #81 lima-beban. Objek utama: tumpukan 5 batu di punggung; tiap nomor satu dunia; di akhir batu turun satu per satu.
// ADAB: Nabi ﷺ & Abu Thalib tidak digambar (Makkah malam + rumah berlampu); bean tanpa wajah; tanpa silang/plus; bintang lingkaran; tanpa halo.
import React from "react";
import { random } from "remotion";
import { Bean, INK, mixH } from "./toon";
import { ramp, cl, lerp, pulse, BACK, EASE } from "./util";
import { FREDOKA } from "./ill";
import { GOLD, T, Pill } from "./scenes80";
import { World, Sky, Glow, Puffs, Ridge, peaks, Grass, Flowers, Stars, TreeS, Town } from "./worlds80";
const R = (s: string) => random(s);
export const ROBE = "#2f8f9f";
export const NAMES = ["BESOK", "DOSA|LAMA", "DI LUAR|BATAS", "HIDAYAH|ORANG", "HASIL"];
export const COL = ["#8a9ac8", "#8a6a8a", "#a8846a", "#c8646a", "#b89a4a"];

export const Rock: React.FC<{ x: number; y: number; r: number; n: number; rot?: number; hot?: number; label?: boolean; o?: number; known?: number }> = ({ x, y, r, n, rot = 0, hot = 0, label = true, o = 1, known = 1 }) => {
  const pts = new Array(10).fill(0).map((_, i) => { const a = (i / 10) * 6.283, k = r * (0.88 + 0.2 * R(`rk${n}${i}`)); return `${(Math.cos(a) * k).toFixed(1)},${(Math.sin(a) * k * 0.92).toFixed(1)}`; });
  const c = COL[n], ls = NAMES[n].split("|"), fs = r * (ls.some((l) => l.length > 6) ? 0.29 : 0.38);
  return <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    {hot > 0.01 && <Glow id={`rh${n}${Math.round(x)}`} x={0} y={0} r={r * 1.9} c="#ffd27a" o={hot} />}
    <path d={`M${pts.join(" L")} Z`} fill={mixH(c, "#1a1020", 0.35)} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M${pts.join(" L")} Z`} fill={mixH(c, "#ffffff", 0.06 + 0.2 * hot)} transform={`translate(${-r * 0.07} ${-r * 0.09}) scale(.86)`} />
    <path d={`M${-r * 0.5},${-r * 0.5} l${r * 0.24},${-r * 0.12} M${r * 0.3},${r * 0.48} l${r * 0.2},${-r * 0.14} l${r * 0.12},${r * 0.06}`} stroke={mixH(c, "#1a1020", 0.5)} strokeWidth={6} fill="none" strokeLinecap="round" />
    {label && known < 0.99 && <g transform={`rotate(${-rot}) scale(${Math.max(0.01, 1 - known)})`}><T x={0} y={r * 0.42} s={r * 1.2} c="#fff">?</T></g>}
    {label && known > 0.01 && <g transform={`rotate(${-rot}) scale(${known})`}>{ls.map((l, i) => <T key={i} x={0} y={fs * 0.36 + (i - (ls.length - 1) / 2) * fs * 1.05} s={fs}>{l}</T>)}</g>}
  </g>;
};
const SPOT: [number, number, number][] = [[-100, -140, 102], [-245, -200, 104], [-92, -335, 112], [-150, -545, 140], [-262, -390, 104]];
/** orang memikul tumpukan batu; have[i] 1 = masih dipikul; hot = batu yang disorot */
export const Carrier: React.FC<{ x: number; y: number; s: number; t: number; have: number[]; hot?: number; walk?: boolean; L?: "day" | "golden" | "night"; known?: number[] }> = ({ x, y, s, t, have, hot = -1, walk = true, L = "golden", known = [1, 1, 1, 1, 1] }) => {
  const load = have.reduce((a, b) => a + b, 0) / 5, sh = walk ? Math.sin(t * 7) * 5 : Math.sin(t * 2) * 2;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {load > 0.05 && <path d={`M${30 + 40 * load},-205 C-20,-330 -110,-380 -205,-330 L-190,-90 C-120,-60 -40,-90 ${10},-140`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" opacity={load} />}
    {load > 0.05 && <path d={`M${30 + 40 * load},-205 C-20,-330 -110,-380 -205,-330 L-190,-90 C-120,-60 -40,-90 ${10},-140`} fill="none" stroke="#c99a5a" strokeWidth={11} strokeLinecap="round" opacity={load} />}
    {[4, 1, 3, 0, 2].map((i) => have[i] > 0.01 && <Rock key={i} x={SPOT[i][0]} y={SPOT[i][1] + sh * (0.5 + i * 0.12)} r={SPOT[i][2]} n={i} rot={sh * 0.4 + (i % 2 ? 6 : -5)} hot={hot === i ? 0.75 + 0.25 * Math.sin(t * 5) : 0} o={have[i]} known={known[i]} />)}
    <Bean x={10} y={0} s={1} L={L} t={walk ? t * (1.1 - 0.35 * load) : t} seed={1} pose={walk ? "walk" : "stand"} lean={25 * load} hat="peci" robe={ROBE} still={!walk} />
    {load > 0.5 && [0, 1, 2].map((i) => { const q = (t * 1.1 + i / 3) % 1; return <path key={i} transform={`translate(${190 + q * 60} ${-330 - 30 * Math.sin(q * 3.1) + q * 80}) scale(${1 - q * 0.4})`} d="M0,-22 C9,-8 14,0 14,7 C14,16 7,21 0,21 C-7,21 -14,16 -14,7 C-14,0 -9,-8 0,-22 Z" fill="#bfe8ff" stroke={INK} strokeWidth={4} opacity={1 - q} />; })}
  </g>;
};
const slope = (x: number) => 1390 - (x - 440) * 0.2;

// 0. hook: mendaki dengan 5 batu
export const WClimb: React.FC<{ t: number; o: number; hot: number; n4: number; have: number[] }> = ({ t, o, hot, n4, have }) => { const sc = t * 70; return (
  <World o={o} z={1 + 0.012 * t} fy={1100}>
    <Sky id="q0" c={["#14163e", "#3a2f6e", "#8a4a7e", "#e0785a", "#f8b86a"]} />
    <Stars t={t} o={0.5} n={60} y1={600} seed="c0" /><Glow id="q0g" x={920} y={1010} r={480} c="#ffd79a" />
    <Puffs x={200 - t * 9} y={790} s={0.9} c="#c0708a" sh="#7a4070" seed="ca" o={0.8} /><Puffs x={900 - t * 12} y={860} s={0.7} c="#e08a7a" sh="#9a5078" seed="cb" o={0.8} />
    <path d={peaks(1120, 420, "c1", 5)} fill="#5a3a74" stroke={INK} strokeWidth={5} transform={`translate(${-sc * 0.06} 0)`} /><path d={peaks(1210, 280, "c2", 7)} fill="#46305f" stroke={INK} strokeWidth={5} transform={`translate(${-sc * 0.14} 0)`} />
    <Puffs x={150 - t * 14} y={1180} s={1.2} c="#a86a8a" sh="#5f3a68" seed="cc" o={0.6} /><Puffs x={860 - t * 18} y={1130} s={1} c="#b8788a" sh="#6a4070" seed="cd" o={0.6} />
    <path d={`M-200,${slope(-200)} L1300,${slope(1300)} L1300,2100 L-200,2100 Z`} fill="#6a4450" stroke={INK} strokeWidth={8} /><path d={`M-200,${slope(-200) + 46} L1300,${slope(1300) + 46} L1300,2100 L-200,2100 Z`} fill="#4a2e40" />
    {new Array(12).fill(0).map((_, i) => { const x = ((i * 130 - sc) % 1560 + 1560) % 1560 - 220; return <path key={i} d={`M${x},${slope(x) + 80 + (i % 4) * 110} l70,-14 l30,26 l-50,30 l-60,-8 Z`} fill="#3a2234" stroke={INK} strokeWidth={4} />; })}
    {new Array(7).fill(0).map((_, i) => { const q = (t * 0.7 + i / 7) % 1; return <circle key={i} cx={330 - q * 420} cy={slope(330 - q * 420) - 14 - 40 * Math.abs(Math.sin(q * 9)) * (1 - q)} r={12 - 6 * q} fill="#8a5a5a" stroke={INK} strokeWidth={4} />; })}
    <Carrier x={580} y={slope(580) + 4} s={0.95} t={t} have={have} hot={n4 > 0.3 ? 3 : hot} known={[0, 0, 0, 0, 0]} />
    <Grass y={1960} c="#1c1024" seed="cg" t={t} sc={sc} n={26} h={240} />
  </World>); };

// 1. besok: jalan berkabut, lentera hanya satu langkah
export const WBesok: React.FC<{ known: number; t: number; o: number; fog: number; lock: number; pack: number[]; worry: number; today: number; open: number }> = ({ known, t, o, fog, lock, pack, worry, today, open }) => (
  <World o={o} z={1.02 + 0.02 * Math.sin(t * 0.3)} fy={1150} dy={-70}>
    <Sky id="q1" c={[mixH("#0a1230", "#28407e", open), mixH("#1c2a58", "#8a7ac0", open), mixH("#3a4a7e", "#f0a88a", open), mixH("#5a6a94", "#ffe0a0", open)]} />
    <Stars t={t} o={0.8 - 0.4 * open} n={90} y1={800} seed="b1" /><Glow id="q1g" x={880} y={1040} r={560} c="#ffe0a0" o={open} />
    <path d={peaks(1130, 260, "b1", 6)} fill={mixH("#26305a", "#8a6a9a", open)} stroke={INK} strokeWidth={5} /><Ridge id="q1a" y={1190} a={30} s={3} c={mixH("#34426e", "#9a8a8a", open)} c2="#1c2444" />
    <path d={`M-200,1300 C200,1270 800,1280 1280,1250 L1280,2100 L-200,2100 Z`} fill={mixH("#2c3454", "#7a8a5a", open)} stroke={INK} strokeWidth={7} />
    <path d="M120,2100 C260,1700 340,1480 520,1390 C700,1310 820,1300 980,1262 L1060,1262 C980,1330 840,1380 740,1480 C640,1580 700,1800 760,2100 Z" fill={mixH("#5a5a7a", "#e0c08a", open)} stroke={INK} strokeWidth={6} />
    {[[90, 1290, 0.7], [700, 1276, 0.5], [1020, 1262, 0.6]].map(([x, y, s], i) => <TreeS key={i} x={x} y={y} s={s} c={mixH("#3a4a74", "#7ac07a", open)} c2={mixH("#26325a", "#4a9a5a", open)} t={t} seed={i} />)}
    {/* papan besok */}
    <g transform="translate(830 1280)" strokeLinejoin="round"><rect x={-11} y={-150} width={22} height={170} fill="#7a5230" stroke={INK} strokeWidth={6} /><path d="M-150,-290 L120,-290 L180,-220 L120,-150 L-150,-150 Z" fill="#c99a5a" stroke={INK} strokeWidth={8} /><text x={-8} y={-196} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={72} fill="#3a2010">BESOK</text></g>
    {/* hari ini: lingkaran tanah terang */}
    <g opacity={today}><ellipse cx={330} cy={1345} rx={300} ry={64} fill="#ffe9a8" opacity={0.55} /><path d="M250,-100 L410,-100 L630,1345 L30,1345 Z" fill="#fff0b8" opacity={0.2} /><Flowers y={1330} n={1} seed="z" k={0} />{[120, 200, 470, 540].map((x, i) => <g key={i} transform={`translate(${x} ${1350 + (i % 2) * 16}) scale(${today})`}><path d="M0,0 v-46" stroke="#2f8a4a" strokeWidth={7} /><circle cx={0} cy={-54} r={17} fill={["#ff9ab8", "#fff0b0", "#c8a0ff", "#ffb07a"][i]} stroke={INK} strokeWidth={4} /></g>)}</g>
    <Carrier x={340} y={1345} s={0.74} t={t} have={[1, 1, 1, 1, 1]} known={[known, 0, 0, 0, 0]} hot={0} walk={false} L="golden" />
    {/* lentera */}
    <g transform={`translate(440 ${1216 + 4 * Math.sin(t * 3)}) rotate(${6 * Math.sin(t * 2)})`}><Glow id="q1l" x={0} y={30} r={240} c="#ffd27a" o={0.85 + 0.1 * Math.sin(t * 9)} /><path d="M-16,-12 A16,16 0 0 1 16,-12" stroke={INK} strokeWidth={7} fill="none" /><rect x={-30} y={-10} width={60} height={78} rx={14} fill="#ffe39a" stroke={INK} strokeWidth={6} /><path d="M0,14 C16,32 12,50 0,52 C-12,50 -16,32 0,14 Z" fill="#ff8a2a" /></g>
    {/* kabut */}
    <g opacity={fog}>{[[880, 1080, 1.1], [1060, 1160, 1.2], [800, 1190, 0.8], [980, 1270, 1.2], [1090, 1000, 1], [930, 970, 0.8]].map(([x, y, s], i) => <Puffs key={i} x={x + 26 * Math.sin(t * 0.6 + i) + 520 * open} y={y} s={s} c="#8a96bc" sh="#5c688e" seed={"f" + i} o={0.9 - 0.5 * open} />)}{[[770, 1010], [900, 930], [1010, 1010]].map(([x, y], i) => <T key={i} x={x + 520 * open} y={y + 14 * Math.sin(t * 2 + i)} s={110} c="#dfe6ff" o={lock}>?</T>)}</g>
    {lock > 0.01 && <g transform={`translate(840 ${1190}) scale(${lock * (1 - open)})`} strokeLinejoin="round"><path d="M-44,-30 V-76 A44,44 0 0 1 44,-76 V-30" stroke={INK} strokeWidth={34} fill="none" /><path d="M-44,-30 V-76 A44,44 0 0 1 44,-76 V-30" stroke="#c8d0e0" strokeWidth={19} fill="none" /><rect x={-84} y={-36} width={168} height={138} rx={26} fill={GOLD} stroke={INK} strokeWidth={9} /><circle cx={0} cy={20} r={18} fill={INK} /><rect x={-8} y={24} width={16} height={42} fill={INK} /></g>}
    {/* bekal */}
    {[["daftar", 640, 730], ["bekal", 830, 760], ["rencana", 720, 900]].map(([l, x, y], i) => pack[i] > 0.01 && <g key={i} transform={`translate(${x} ${Number(y) + 8 * Math.sin(t * 2 + i)}) scale(${pack[i]})`} strokeLinejoin="round">{i === 0 ? <><rect x={-60} y={-72} width={120} height={140} rx={14} fill="#fff6e0" stroke={INK} strokeWidth={7} />{[0, 1, 2].map((k) => <g key={k}><circle cx={-32} cy={-34 + k * 36} r={10} fill="#5BE08A" stroke={INK} strokeWidth={4} /><line x1={-10} x2={38} y1={-34 + k * 36} y2={-34 + k * 36} stroke="#8a7a5a" strokeWidth={9} strokeLinecap="round" /></g>)}</> : i === 1 ? <><path d="M-56,-20 L56,-20 L70,62 L-70,62 Z" fill="#d07a4a" stroke={INK} strokeWidth={7} /><path d="M-28,-20 q28,-62 56,0" fill="none" stroke={INK} strokeWidth={9} /><rect x={-72} y={-26} width={144} height={22} rx={10} fill="#b85a34" stroke={INK} strokeWidth={6} /></> : <><path d="M-84,-50 L-28,-66 L28,-50 L84,-66 L84,52 L28,68 L-28,52 L-84,68 Z" fill="#b8e0a8" stroke={INK} strokeWidth={7} /><path d="M-28,-66 V52 M28,-50 V68" stroke={INK} strokeWidth={4} /><path d="M-60,30 q40,-60 70,-20 t60,-40" stroke="#e0503a" strokeWidth={8} fill="none" strokeDasharray="16 10" strokeLinecap="round" /></>}</g>)}
    {worry > 0.01 && <g transform={`translate(${430 + 260 * (1 - worry)} ${880 - 260 * (1 - worry)})`} opacity={worry}><Puffs x={0} y={0} s={0.62} c="#4a4468" sh="#2a2644" seed="wr" /><path d={`M-70,0 q20,-40 50,-6 t50,-10 t40,20`} stroke="#c8c0e8" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
    <Grass y={1960} c={mixH("#141a34", "#2a5a34", open)} seed="bg" t={t} n={28} h={230} />
  </World>);

// 2. dosa lama: rantai terbuka, hujan membersihkan, lalu samudra ampunan
export const WDosa: React.FC<{ known: number; t: number; o: number; light: number; wash: number; st: number[]; snap: number; hope: number }> = ({ known, t, o, light, wash, st, snap, hope }) => { const px = lerp(430, 720, hope); return (
  <World o={o} z={1.03} fy={1150} dy={-80}>
    <Sky id="q2" c={[mixH("#12101e", "#3a5aa0", hope), mixH("#2a2238", "#a88ab8", hope), mixH("#463650", "#f8b88a", hope), mixH("#5a4a5e", "#ffe4a8", hope)]} />
    <Glow id="q2g" x={960} y={1060} r={620} c="#ffe6b0" o={hope} />
    {light > 0.01 && <g opacity={light}><path d="M330,-60 L560,-60 L760,1400 L140,1400 Z" fill="#fff3c8" opacity={0.3} /><path d="M400,-60 L490,-60 L600,1400 L290,1400 Z" fill="#fffbe6" opacity={0.3} /></g>}
    <Puffs x={180 - 320 * hope} y={240} s={1.6} c="#4a4258" sh="#262034" seed="da" /><Puffs x={800 + 400 * hope} y={210} s={1.7} c="#443c52" sh="#221c30" seed="db" /><Puffs x={500 - 100 * light} y={120} s={1.3} c="#504660" sh="#2a2438" seed="dc" o={1 - 0.7 * hope} />
    <Town y={1260} c={mixH("#3a3048", "#b08a78", hope)} lit="#ffd08a" seed="d2" n={9} h={230} /><Ridge id="q2a" y={1280} a={12} s={2} c={mixH("#3c3346", "#8ab06a", hope)} c2="#1c1628" />
    <path d="M-200,1350 C300,1330 800,1330 1280,1350 L1280,2100 L-200,2100 Z" fill={mixH("#4a4256", "#c8a070", hope)} stroke={INK} strokeWidth={7} />
    {[[200, 1500, 170], [760, 1620, 220], [420, 1780, 260]].map(([x, y, r], i) => <g key={i} opacity={1 - hope}><ellipse cx={x} cy={y} rx={r} ry={r * 0.18} fill="#7a86a8" stroke={INK} strokeWidth={4} />{[0, 1].map((k) => { const q = (t * 0.9 + k / 2 + i * 0.3) % 1; return <ellipse key={k} cx={x + 30 * k} cy={y} rx={r * 0.7 * q} ry={r * 0.12 * q} fill="none" stroke="#dfe8ff" strokeWidth={4} opacity={1 - q} />; })}</g>)}
    {/* rantai + bola dosa */}
    <g transform={`translate(${lerp(430, 300, snap)} 0)`}>{new Array(7).fill(0).map((_, i) => { const q = cl(snap * 1.8 - i * 0.12); return <ellipse key={i} cx={-40 - i * 34} cy={1372 + (i % 2) * 4 + 60 * q} rx={22} ry={12} fill="none" stroke={mixH("#6a6a7a", "#3a3a48", q)} strokeWidth={11} transform={`rotate(${40 * q * (i % 2 ? 1 : -1)} ${-40 - i * 34} 1372)`} opacity={1 - hope} />; })}<Rock x={-285} y={1325} r={lerp(132, 92, snap)} n={1} known={known} o={1 - 0.9 * hope} /></g>
    {snap > 0 && snap < 1 && new Array(12).fill(0).map((_, i) => <circle key={i} cx={390 + Math.cos(i * 0.52) * 170 * snap} cy={1350 + Math.sin(i * 0.52) * 120 * snap} r={11 * (1 - snap)} fill={i % 2 ? GOLD : "#fff"} />)}
    <Bean x={px} y={1390} s={1.15} L="golden" t={t} seed={1} pose={hope > 0.1 ? "walk" : light > 0.4 && st[0] < 0.5 ? "up" : "chest"} lean={hope > 0.1 ? 2 : 9 * (1 - snap)} hat="peci" robe={mixH("#3a3642", "#f4f0e4", wash)} />
    {wash < 0.95 && [[-34, 1250], [22, 1300], [-8, 1200], [38, 1230]].map(([dx, y], i) => <ellipse key={i} cx={px + dx} cy={y + 90 * wash} rx={18} ry={13} fill="#14101c" opacity={0.75 * (1 - wash)} />)}
    <g opacity={1 - hope}>{new Array(80).fill(0).map((_, i) => { const q = (t * 1.6 + R("dr" + i)) % 1, x = R("dx" + i) * 1200 - 40; return <line key={i} x1={x - q * 60} x2={x - 16 - q * 60} y1={-60 + q * 1600} y2={10 + q * 1600} stroke={light > 0.4 ? "#fff3cc" : "#b8c8ee"} strokeWidth={4} strokeLinecap="round" opacity={0.6} />; })}</g>
    {st.map((k, i) => k > 0.01 && <Pill key={i} x={540} y={600 + i * 100} text={["sudah menyesal", "sudah berhenti", "hak orang dikembalikan"][i]} k={k} c={["#FFD9C8", "#FFF0B0", "#C8F4D0"][i]} size={46} />)}
    <g opacity={hope}>{[0, 1, 2].map((i) => <path key={i} d={`M${620 + i * 80 + t * 10 % 100},${820 + i * 34} q16,${-20 - 8 * Math.sin(t * 8 + i)} 32,0 q16,${-20 - 8 * Math.sin(t * 8 + i)} 32,0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}</g>
    <Grass y={1970} c={mixH("#16121e", "#3a6a34", hope)} seed="dg" t={t} n={26} h={210} />
  </World>); };
export const WOcean: React.FC<{ t: number; o: number; toss: number; cmp: number }> = ({ t, o, toss, cmp }) => { const rx = lerp(330, 700, toss), ry = lerp(1080, 1150, toss) - 300 * Math.sin(Math.PI * toss); return (
  <World o={o} z={1.02 + 0.04 * cmp} fy={1000}>
    <Sky id="qo" c={["#2a4a9a", "#8aa0d8", "#ffc8a0", "#fff0c0"]} /><Glow id="qog" x={760} y={900} r={620} c="#fff3c8" /><circle cx={820} cy={860} r={104} fill="#fff6d0" />
    <Puffs x={200 + t * 3 % 60} y={760} s={0.8} c="#fff0e0" sh="#f0b8a8" seed="oc" /><Puffs x={520} y={690} s={0.5} c="#fff0e0" sh="#f0b8a8" seed="od" />
    <rect x={-300} y={930} width={1700} height={1300} fill="#2f7ac8" /><rect x={-300} y={930} width={1700} height={200} fill="#6ab0e0" opacity={0.6} />
    {new Array(15).fill(0).map((_, r) => { const k = r / 14, y = 950 + 900 * k ** 1.5; return <path key={r} d={`M${-300 + (t * 40 * (0.4 + k)) % 200},${y} ` + new Array(12).fill(0).map(() => `q${40 + 30 * k},${-10 - 22 * k} ${80 + 60 * k},0`).join(" ")} stroke={r % 2 ? "#a8dcf8" : "#1c5aa8"} strokeWidth={4 + 7 * k} fill="none" opacity={0.6} strokeLinecap="round" />; })}
    <path d="M620,935 L960,935 L1100,1500 L420,1500 Z" fill="#fff3c8" opacity={0.25} />
    {toss >= 1 && [0, 1, 2].map((i) => { const q = cl(cmp * 1.6 - i * 0.2); return <ellipse key={i} cx={700} cy={1160} rx={40 + 420 * q} ry={9 + 70 * q} fill="none" stroke="#fff6d8" strokeWidth={8} opacity={1 - q} />; })}
    {toss < 1 && <Rock x={rx} y={ry} r={44} n={1} rot={toss * 400} label={false} />}
    <path d="M-200,1330 C40,1290 260,1300 420,1350 C520,1390 470,1500 380,1640 L300,2100 L-200,2100 Z" fill="#c8a070" stroke={INK} strokeWidth={8} /><path d="M-200,1400 C40,1360 240,1370 380,1420 C420,1480 380,1600 330,1720 L260,2100 L-200,2100 Z" fill="#a87e54" />
    <Bean x={220} y={1335} s={1.0} L="golden" t={t} seed={1} pose={toss > 0.05 ? "point" : "chest"} hat="peci" robe="#f4f0e4" />
  </World>); };

// 3. di luar kemampuan: mendorong gunung vs batu yang sanggup
export const WGunung: React.FC<{ t: number; o: number; push: number; light: number; small: number; free: number }> = ({ t, o, push, light, small, free }) => { const px = lerp(330, 250, small); return (
  <World o={o} z={1.02} fy={1150} dx={push * 3 * Math.sin(t * 40)} dy={-70}>
    <Sky id="q3" c={[mixH("#2a5a9a", "#3a7ac0", free), "#7ab0d0", "#f0d8a8", "#ffe8b8"]} /><Glow id="q3g" x={180} y={620} r={420} c="#fff0c0" o={0.5 + 0.5 * light} />
    <Puffs x={200 + t * 5 % 90} y={720} s={0.8} c="#ffffff" sh="#d0dcec" seed="ma" /><path d={peaks(1150, 200, "m3", 7)} fill="#8aa0b8" stroke={INK} strokeWidth={4} /><Ridge id="q3a" y={1220} a={26} s={4} c="#a8b86a" c2="#5a7a4a" />
    {/* gunung raksasa */}
    <g transform={`translate(${6 * push * Math.sin(t * 30)} 0)`} strokeLinejoin="round"><path d="M430,1400 C440,1180 520,980 600,820 L690,640 L760,600 L840,480 L930,520 L1010,420 L1400,600 L1400,1400 Z" fill="#8a6a58" stroke={INK} strokeWidth={10} /><path d="M690,640 L760,600 L840,480 L930,520 L1010,420 L1400,600 L1400,1400 L880,1400 C820,1200 780,1000 800,860 C770,800 720,720 690,640 Z" fill="#6a4e44" /><path d="M840,480 L930,520 L1010,420 L1120,480 L1040,600 L980,560 L900,640 L860,560 Z" fill="#f4f0ea" stroke={INK} strokeWidth={6} /><path d="M600,900 l60,110 l-30,90 l80,120 M760,820 l30,140 l70,60 l-20,160 M960,760 l40,180 l-50,120 l70,180" stroke="#4a342e" strokeWidth={9} fill="none" /><T x={800} y={1010} s={96} o={1 - 0.75 * free}>DI LUAR</T><T x={800} y={1116} s={96} o={1 - 0.75 * free}>BATASMU</T></g>
    <path d="M-200,1385 C300,1370 800,1380 1280,1390 L1280,2100 L-200,2100 Z" fill="#b89a5a" stroke={INK} strokeWidth={7} /><path d="M-200,1450 C300,1430 800,1440 1280,1450 L1280,2100 L-200,2100 Z" fill="#8a7a44" />
    {small < 0.1 ? <Bean x={380} y={1392} s={1.1} L="day" t={t} seed={1} pose="point" lean={16 + 4 * push * Math.sin(t * 9)} hat="peci" robe={ROBE} /> : <Bean x={px} y={1392} s={1.1} L="day" t={t} seed={1} pose={small > 0.4 ? "chest" : "stand"} lean={0} hat="peci" robe={ROBE} />}
    {push > 0.2 && [0, 1, 2].map((i) => { const q = (t * 1.5 + i / 3) % 1; return <path key={i} transform={`translate(${330 - q * 70} ${1010 - q * 40 + i * 16}) scale(${1 - q * 0.4})`} d="M0,-22 C9,-8 14,0 14,7 C14,16 7,21 0,21 C-7,21 -14,16 -14,7 C-14,0 -9,-8 0,-22 Z" fill="#bfe8ff" stroke={INK} strokeWidth={4} opacity={push * (1 - q)} />; })}
    {light > 0.01 && <path d="M80,-60 L360,-60 L560,1390 L-60,1390 Z" fill="#fff6cc" opacity={0.28 * light} />}
    {/* batu yang sanggup: disusun jadi anak tangga */}
    {[0, 1, 2, 3].map((i) => { const k = ramp(small, 0.2 + i * 0.18, 0.4 + i * 0.18, BACK); return k > 0.01 && <g key={i} transform={`translate(${430 + i * 100} ${1388}) scale(1 ${k})`}><rect x={-50} y={-70 - i * 62} width={100} height={70 + i * 62} rx={10} fill={["#f0c878", "#e8b860", "#e0a850", "#d89a44"][i]} stroke={INK} strokeWidth={7} /><path d={`M-36,${-50 - i * 62} h50`} stroke="#fff0c8" strokeWidth={8} strokeLinecap="round" /></g>; })}
    {free > 0.01 && <g opacity={free}>{new Array(18).fill(0).map((_, i) => { const q = (t * 0.25 + R("fr" + i)) % 1; return <circle key={i} cx={480 + R("fx" + i) * 600} cy={1350 - q * 900} r={5 + 7 * R("fz" + i)} fill="#fff6d0" opacity={Math.sin(q * 3.14)} />; })}</g>}
    <Flowers y={1500} n={8} seed="mf" k={0.4 + 0.6 * free} h={70} /><Grass y={1970} c="#4a5a28" seed="mg" t={t} n={30} h={220} />
  </World>); };

// 4. rumah orang yang dicintai
const HouseL: React.FC<{ x: number; y: number; s: number; t: number; warm: number; shake: number }> = ({ x, y, s, t, warm, shake }) => <g transform={`translate(${x + shake * 5 * Math.sin(t * 45)} ${y}) scale(${s})`} strokeLinejoin="round"><Glow id="hlg" x={60} y={-200} r={460} c="#ffcf7a" o={0.25 + 0.6 * warm} /><rect x={-260} y={-330} width={520} height={330} fill={mixH("#7a5a78", "#e8c090", warm)} stroke={INK} strokeWidth={9} /><path d="M-310,-322 L-170,-500 L170,-500 L310,-322 Z" fill={mixH("#5a3050", "#b8584a", warm)} stroke={INK} strokeWidth={9} /><path d="M-240,-410 H240 M-200,-460 H200" stroke={INK} strokeWidth={4} opacity={0.4} /><rect x={80} y={-250} width={130} height={110} rx={10} fill={mixH("#ffc46a", "#fff0b0", warm)} stroke={INK} strokeWidth={8} /><rect x={80} y={-250} width={130} height={30} rx={8} fill="#c0583a" stroke={INK} strokeWidth={5} /><rect x={-170} y={-220} width={150} height={220} rx={12} fill="#5a3424" stroke={INK} strokeWidth={9} /><rect x={-150} y={-200} width={110} height={80} rx={8} fill="none" stroke="#7a4a30" strokeWidth={7} /><rect x={-150} y={-100} width={110} height={80} rx={8} fill="none" stroke="#7a4a30" strokeWidth={7} />{warm > 0.3 && <rect x={-166} y={-12} width={142} height={10} fill="#fff0b0" opacity={warm} />}<rect x={-190} y={-6} width={190} height={26} rx={8} fill="#8a6a6a" stroke={INK} strokeWidth={6} /></g>;
export const WRumah: React.FC<{ known: number; t: number; o: number; love: number; push: number; give: number; pray: number; warm: number; z: number; load: number }> = ({ known, t, o, love, push, give, pray, warm, z, load }) => (
  <World o={o} z={z} fx={560} fy={1180} dy={-115}>
    <Sky id="q4" c={["#080c2c", "#1a1c54", mixH("#3a2c6a", "#6a4a7a", warm), mixH("#5a4478", "#b87a7a", warm)]} /><Stars t={t} o={0.9} n={120} y1={1000} seed="r4" />
    <g transform="translate(930 760)"><Glow id="q4m" x={0} y={0} r={260} c="#dfe6ff" o={0.7} /><path d="M30,-70 A76,76 0 1 0 30,70 A86,86 0 0 1 30,-70 Z" fill="#f4f1dc" stroke={INK} strokeWidth={5} /></g>
    <path d={peaks(1160, 220, "r4", 6)} fill="#241f54" stroke={INK} strokeWidth={5} /><Town y={1250} c="#3a2f64" lit="#ffc86a" seed="r5" n={11} h={130} /><Ridge id="q4a" y={1270} a={16} s={2} c="#40386e" c2="#1a1640" />
    <TreeS x={990} y={1330} s={1.2} c="#4a5a8a" c2="#2c3a68" t={t} seed={2} /><HouseL x={700} y={1350} s={0.92} t={t} warm={warm} shake={push} />
    <path d="M-200,1350 C300,1336 800,1340 1280,1352 L1280,2100 L-200,2100 Z" fill={mixH("#3a3260", "#5a4a68", warm)} stroke={INK} strokeWidth={7} /><path d="M520,1356 L660,1356 C600,1480 520,1700 560,2100 L60,2100 C240,1800 440,1520 520,1356 Z" fill={mixH("#5a5078", "#a88a7a", warm)} stroke={INK} strokeWidth={5} />
    {[860, 940, 1020].map((x, i) => <g key={i} transform={`translate(${x} 1380)`}><path d="M0,0 v-50" stroke="#2c5a4a" strokeWidth={7} /><circle cx={0} cy={-58} r={18} fill={["#c87aa8", "#e0b05a", "#a88ad8"][i]} stroke={INK} strokeWidth={4} /></g>)}
    {load > 0.5 ? <Carrier x={380} y={1372} s={0.72} t={t} have={[1, 1, 1, 1, 1]} known={[1, 1, 1, known, 0]} hot={3} walk={false} L="golden" /> : <Bean x={push > 0.05 ? 470 : 360} y={1372} s={0.95} L="golden" t={t} seed={1} pose={pray > 0.3 ? "up" : push > 0.05 || give > 0.05 ? "point" : "stand"} lean={push * 3} hat="peci" robe={ROBE} />}
    {love > 0.01 && <g transform={`translate(700 ${800 + 10 * Math.sin(t * 3)}) scale(${love * (1 + 0.06 * Math.sin(t * 6))})`}><Glow id="q4h" x={0} y={0} r={200} c="#ff9ab0" o={0.7} /><path d="M0,74 C-112,0 -130,-74 -74,-108 C-38,-130 -8,-108 0,-82 C8,-108 38,-130 74,-108 C130,-74 112,0 0,74 Z" fill="#ff6a86" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M-64,-74 C-50,-92 -30,-92 -18,-78" stroke="#ffd0d8" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
    {give > 0.01 && <g transform={`translate(${lerp(440, 512, give)} ${lerp(1230, 1345, give)})`}><Glow id="q4l" x={0} y={-30} r={230} c="#ffd27a" o={0.9} /><path d="M-16,-70 A16,16 0 0 1 16,-70" stroke={INK} strokeWidth={7} fill="none" /><rect x={-28} y={-68} width={56} height={70} rx={12} fill="#ffe39a" stroke={INK} strokeWidth={6} /><path d="M0,-46 C14,-30 11,-14 0,-12 C-11,-14 -14,-30 0,-46 Z" fill="#ff8a2a" /></g>}
    {pray > 0.01 && <g opacity={pray}><path d="M560,-60 L840,-60 L900,1300 L500,1300 Z" fill="#fff3c8" opacity={0.22} />{new Array(22).fill(0).map((_, i) => { const q = (t * 0.4 + R("pr" + i)) % 1; return <circle key={i} cx={lerp(360, 700, q) + 30 * Math.sin(t * 2 + i) + (R("pz" + i) - 0.5) * 160} cy={1120 - 900 * q} r={5 + 7 * R("ps" + i)} fill={i % 2 ? GOLD : "#fffbe0"} opacity={Math.sin(q * 3.14)} />; })}</g>}
    {push > 0.3 && [0, 1, 2].map((i) => <path key={i} d={`M${520 + i * 18},${1120 - i * 46} l${-34},${-20}`} stroke="#ffd27a" strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 18 + i)} />)}
    <Grass y={1970} c="#120f30" seed="rg" t={t} n={28} h={230} />
  </World>);

// 4b. Makkah malam (tanpa sosok)
export const WMakkah: React.FC<{ t: number; o: number; lamp: number; beam: number; z: number }> = ({ t, o, lamp, beam, z }) => (
  <World o={o} z={z} fx={540} fy={1200} dy={-70}>
    <Sky id="q5" c={["#060a28", "#14184c", "#2c2a6a", "#6a4a7a", "#a86a6a"]} /><Stars t={t} o={1} n={150} y1={1080} seed="mk5" />
    {beam > 0.01 && <g opacity={beam}><path d="M440,-60 L640,-60 L720,1260 L360,1260 Z" fill="#fff3c8" opacity={0.28} /><path d="M500,-60 L580,-60 L620,1260 L460,1260 Z" fill="#fffbe6" opacity={0.25} /></g>}
    <path d={peaks(1180, 320, "mk", 5)} fill="#2a2252" stroke={INK} strokeWidth={6} /><path d={peaks(1220, 190, "ml", 7)} fill="#3a2c5a" stroke={INK} strokeWidth={5} />
    <Town y={1260} c="#6a4a5a" lit="#ffc86a" seed="mk1" n={12} h={120} /><Ridge id="q5a" y={1275} a={8} s={3} c="#8a6a64" c2="#4a3448" />
    <g transform="translate(540 1300)" strokeLinejoin="round"><path d="M-120,-230 L-60,-262 L156,-262 L120,-230 Z" fill="#2a2634" stroke={INK} strokeWidth={6} /><path d="M120,-230 L156,-262 L156,-26 L120,10 Z" fill="#0e0c14" stroke={INK} strokeWidth={6} /><rect x={-120} y={-230} width={240} height={240} fill="#1a1820" stroke={INK} strokeWidth={6} /><rect x={-120} y={-178} width={240} height={26} fill={GOLD} stroke={INK} strokeWidth={3} /><path d="M120,-178 L156,-206 L156,-180 L120,-152 Z" fill="#c8962a" /></g>
    <path d="M-200,1310 C300,1300 800,1300 1280,1312 L1280,2100 L-200,2100 Z" fill="#7a5c5c" stroke={INK} strokeWidth={7} /><path d="M-200,1390 C300,1372 800,1376 1280,1390 L1280,2100 L-200,2100 Z" fill="#5a4250" />
    <g transform="translate(905 1330)" strokeLinejoin="round"><Glow id="q5l" x={0} y={-90} r={300} c="#ffcf7a" o={lamp} /><rect x={-120} y={-190} width={240} height={190} fill="#a87a64" stroke={INK} strokeWidth={8} /><rect x={-132} y={-206} width={264} height={26} fill="#bf9074" stroke={INK} strokeWidth={6} /><rect x={-40} y={-124} width={74} height={124} fill="#4a2c20" stroke={INK} strokeWidth={6} /><rect x={62} y={-140} width={38} height={44} rx={8} fill={mixH("#4a3040", "#ffe39a", lamp)} stroke={INK} strokeWidth={5} /></g>
    {[[90, 1330, 0.9], [230, 1320, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><rect x={-100} y={-160} width={200} height={160} fill="#8a6458" stroke={INK} strokeWidth={8} /><rect x={-110} y={-174} width={220} height={22} fill="#a07a68" stroke={INK} strokeWidth={6} /><rect x={-26} y={-90} width={52} height={90} fill="#3a2420" stroke={INK} strokeWidth={5} /></g>)}
    {new Array(26).fill(0).map((_, i) => { const q = (t * 0.2 + R("du" + i)) % 1; return <circle key={i} cx={R("dux" + i) * 1080 + 30 * Math.sin(t + i)} cy={1700 - q * 900} r={3 + 4 * R("dur" + i)} fill="#ffe9b8" opacity={0.7 * Math.sin(q * 3.14)} />; })}
  </World>);

// 5. hasil: melangkah dan menanam, hasil di luar tangan
export const WLadang: React.FC<{ t: number; o: number; firm: number; tawakal: number; step: number; grow: number }> = ({ t, o, firm, tawakal, step, grow }) => { const x = lerp(170, 520, step); return (
  <World o={o} z={1.02} fy={1150} dx={-40 * step} dy={-115}>
    <Sky id="q6" c={["#2f86c8", "#7ac0e0", mixH("#d8ecd0", "#ffe4a0", grow), mixH("#fff4d0", "#ffd27a", grow)]} /><Glow id="q6g" x={880} y={640} r={480} c="#fff3b0" o={0.6 + 0.4 * grow} /><circle cx={890} cy={640} r={80} fill="#fff3a8" stroke="#ffc84a" strokeWidth={8} />
    <Puffs x={200 + t * 6 % 120} y={700} s={0.8} c="#ffffff" sh="#cfe0f0" seed="la" /><Puffs x={640} y={800} s={0.6} c="#ffffff" sh="#cfe0f0" seed="lb" />
    <path d={peaks(1130, 200, "l6", 6)} fill="#7ab0b8" stroke={INK} strokeWidth={4} /><Ridge id="q6a" y={1150} a={30} s={1} c="#8ad08a" c2="#4a9a5a" /><Ridge id="q6b" y={1210} a={18} s={5} c="#a0d46a" c2="#4a9a4a" />
    {[60, 180, 940, 1040].map((tx, i) => <TreeS key={i} x={tx} y={1240} s={0.6 + 0.1 * (i % 2)} c="#8ad88a" c2="#4aa864" t={t} seed={i} />)}
    <path d="M-200,1290 C300,1276 800,1280 1280,1290 L1280,2100 L-200,2100 Z" fill="#9a6a3c" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4].map((r) => <path key={r} d={`M-200,${1345 + r * 120} C300,${1325 + r * 120} 800,${1330 + r * 120} 1280,${1345 + r * 120}`} stroke="#6a4424" strokeWidth={16 + r * 8} fill="none" />)}
    {/* tanaman tumbuh: hasil */}
    {[0, 1].map((r) => new Array(9).fill(0).map((_, i) => { const k = cl(grow * 1.8 - i * 0.07 - r * 0.15), px = 40 + i * 128 + r * 50, py = 1330 + r * 175; const h = (30 + 170 * k) * (1 + 0.25 * r); return <g key={`${r}${i}`} transform={`translate(${px} ${py}) rotate(${4 * Math.sin(t * 2 + i)})`}><path d={`M0,0 C4,${-h * 0.4} -4,${-h * 0.7} 0,${-h}`} stroke="#3a8a3a" strokeWidth={9} fill="none" />{[0.35, 0.6].map((q, j) => <path key={j} d={`M0,${-h * q} q${j ? 34 : -34},-24 ${j ? 58 : -58},4 q${j ? -30 : 30},20 ${j ? -58 : 58},-4`} fill="#5ab85a" stroke={INK} strokeWidth={4} opacity={cl(k * 3)} />)}{k > 0.5 && <g transform={`translate(0 ${-h}) scale(${cl((k - 0.5) * 2)})`}>{[0, 1, 2, 3, 4].map((g) => <ellipse key={g} cx={(g % 2 ? 11 : -11)} cy={-g * 15} rx={11} ry={17} fill={GOLD} stroke={INK} strokeWidth={4} />)}</g>}</g>; }))}
    {/* jejak kaki */}
    {new Array(10).fill(0).map((_, i) => { const k = ramp(step, i / 11, i / 11 + 0.08, BACK); return k > 0.01 && <ellipse key={i} cx={170 + i * 38} cy={1416 + (i % 2) * 26} rx={22 * k} ry={10 * k} fill="#4a2c14" />; })}
    <Bean x={x} y={1410} s={1.12} L="day" t={t} seed={1} pose={tawakal > 0.3 && step < 0.02 ? "up" : step > 0.02 && step < 0.98 ? "walk" : firm > 0.3 ? "chest" : "stand"} hat="peci" robe={ROBE} />
    {tawakal > 0.01 && <path d="M60,-60 L320,-60 L520,1420 L-120,1420 Z" fill="#fff6cc" opacity={0.3 * tawakal * (1 - 0.6 * step)} />}
    {grow > 0.02 && grow < 0.75 && new Array(40).fill(0).map((_, i) => { const q = (t * 1.5 + R("lr" + i)) % 1, rx = R("lx" + i) * 1180; return <line key={i} x1={rx} x2={rx - 8} y1={700 + q * 640} y2={740 + q * 640} stroke="#e8f8ff" strokeWidth={5} strokeLinecap="round" opacity={0.7 * Math.sin((grow / 0.75) * 3.14)} />; })}
    <Grass y={1980} c="#2a5a24" seed="lg" t={t} n={30} h={190} />
  </World>); };

// 6. puncak: lima batu dilepas, fajar
export const WPuncak: React.FC<{ t: number; o: number; drop: number[]; dawn: number; rise: number }> = ({ t, o, drop, dawn, rise }) => { const have = drop.map((d) => (d > 0.02 ? 0 : 1)); const cx = 560, cy = 1330, s = 0.86, ease = 1 - cl(drop.reduce((a, b) => a + (b > 0.02 ? 1 : 0), 0) / 5); return (
  <World o={o} z={1.06 - 0.06 * dawn} fx={540} fy={1200}>
    <Sky id="q7" c={[mixH("#1a1c4e", "#3a78c8", dawn), mixH("#4a3a7a", "#9ac0e8", dawn), mixH("#a8587a", "#ffd0a0", dawn), mixH("#e8906a", "#fff0c0", dawn)]} />
    <Stars t={t} o={0.6 * (1 - dawn)} n={60} y1={700} seed="p7" /><Glow id="q7g" x={900} y={lerp(1180, 900, dawn)} r={680} c="#fff0b8" o={0.5 + 0.5 * dawn} /><circle cx={910} cy={lerp(1260, 900, dawn)} r={118} fill="#fff6cc" stroke="#ffcf6a" strokeWidth={9} />
    <path d={peaks(1230, 260, "p1", 6)} fill={mixH("#5a4274", "#8aa8c8", dawn)} stroke={INK} strokeWidth={5} /><path d={peaks(1300, 170, "p2", 8)} fill={mixH("#46305f", "#6a94a8", dawn)} stroke={INK} strokeWidth={5} />
    {[[100, 1290, 1.3], [460, 1340, 1.5], [860, 1310, 1.4], [1060, 1350, 1.2], [250, 1410, 1.5]].map(([x, y, z], i) => <Puffs key={i} x={x + 22 * Math.sin(t * 0.4 + i)} y={y} s={z} c={mixH("#b87a90", "#ffffff", dawn)} sh={mixH("#7a4a74", "#d8dcec", dawn)} seed={"pc" + i} o={0.92} />)}
    {/* batu jatuh ke bawah awan */}
    {drop.map((d, i) => d > 0.02 && d < 1 && <Rock key={i} x={cx + SPOT[i][0] * s - 330 * d - 40 * i * d} y={cy + SPOT[i][1] * s - 160 * Math.sin(Math.min(1, d * 1.6) * 3.14 * 0.5) * (1 - d) + 1150 * d * d} r={SPOT[i][2] * s} n={i} rot={-260 * d} />)}
    <path d="M330,2100 C360,1800 380,1500 420,1370 C450,1310 560,1320 700,1318 C860,1316 1000,1330 1080,1380 L1300,1480 L1300,2100 Z" fill={mixH("#6a4450", "#a89a6a", dawn)} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M420,1420 C460,1370 700,1370 1000,1400 L1300,1540 L1300,2100 L380,2100 Z" fill={mixH("#4a2e40", "#7a8a4a", dawn)} /><path d="M470,1500 l70,120 l-40,120 M760,1460 l50,160 l-30,140 M980,1520 l40,140" stroke={mixH("#2c1a28", "#5a6a34", dawn)} strokeWidth={9} fill="none" />
    <Flowers y={1480} n={7} seed="pf" k={dawn * 0.9} h={56} />
    {ease > 0.01 ? <Carrier x={cx} y={cy} s={s} t={t} have={have} walk={false} /> : <Bean x={cx} y={cy} s={lerp(0.86, 0.98, rise)} L="golden" t={t} seed={1} pose={rise > 0.4 ? "up" : "stand"} hat="peci" robe={ROBE} />}
    <g opacity={dawn}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${140 + i * 74 + (t * 24) % 200},${800 + (i % 3) * 40} q18,${-22 - 9 * Math.sin(t * 8 + i)} 36,0 q18,${-22 - 9 * Math.sin(t * 8 + i)} 36,0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />)}{new Array(14).fill(0).map((_, i) => { const q = (t * 0.18 + R("pp" + i)) % 1; return <ellipse key={i} cx={1100 - q * 1200} cy={760 + R("py" + i) * 560 + 40 * Math.sin(t + i)} rx={11} ry={6} transform={`rotate(${t * 50 + i * 30} ${1100 - q * 1200} ${760 + R("py" + i) * 560})`} fill={i % 2 ? "#ffc8d8" : "#fff6d0"} opacity={Math.sin(q * 3.14)} />; })}</g>
  </World>); };
export const _w81 = [pulse, EASE];
