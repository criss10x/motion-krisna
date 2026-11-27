// ================= DESAIN KARAKTER #63 prank-setahun (DIKUNCI) =================
// User 24 Nov: "buat masing masing karakter designnya konsisten ya".
// Warna, proporsi, dan aksesori tiap tokoh dikunci DI FILE INI. Adegan hanya boleh mengatur:
//   x, y (titik kaki), s (skala kamera/jarak), L (cahaya), t, pose, flip (arah hadap), o (opasitas),
//   aktif (rim menyala saat tokoh bicara), dan status cerita Suwaibith ("bekal" | "tangkap" | "bebas", ropeTo).
// Tinggi pada s = 1: Nu'aiman ±355 px, Suwaibith ±400 px, Pedagang ±415 px (perbandingan selalu sama).
// Semua tokoh TANPA WAJAH (kepala bean polos). Nabi ﷺ dan Abu Bakar TIDAK PERNAH digambar: pakai PintuCahaya / TendaKosong.
// Rambu: tongkat (mihjan pendek), tali, tiang tenda tidak boleh membentuk salib; tanpa halo, tanpa bintang segi enam.
import React from "react";
import { CINK, Light, lit, shd, dark, mixH } from "./toon";

// warna pembicara: rim siluet = balon = chip nama = caption
export const SPK = {
  NARATOR: { name: "Narator", col: "#FFE7A3", soft: "#FFFFFF" },
  NUAIMAN: { name: "Nu'aiman", col: "#FFA24A", soft: "#FFE6CC" },
  SUWAIBITH: { name: "Suwaibith", col: "#4FE0CF", soft: "#D6FBF6" },
  PEDAGANG: { name: "Pedagang", col: "#B98CFF", soft: "#EEE4FF" },
} as const;
export type SpkId = keyof typeof SPK;

type Spec = {
  k: number; // skala tinggi keseluruhan
  w: number; // lebar badan/jubah
  bulge: number; // jubah membulat (Nu'aiman)
  robe: string; sash: string; sashW: number; turban: string; skin: string;
  rim?: string; tail?: boolean; // tail = ujung kain kepala menjuntai (pedagang)
};
export const LOOK: Record<"NUAIMAN" | "SUWAIBITH" | "PEDAGANG", Spec> = {
  NUAIMAN: { k: 0.94, w: 1.16, bulge: 12, robe: "#D9733A", sash: "#8A4A22", sashW: 12, turban: "#F1E2BF", skin: "#D8A27A", rim: SPK.NUAIMAN.col },
  SUWAIBITH: { k: 1.06, w: 0.88, bulge: 0, robe: "#24807A", sash: "#145450", sashW: 6, turban: "#F7F4EC", skin: "#C98C5E", rim: SPK.SUWAIBITH.col },
  PEDAGANG: { k: 1.1, w: 1.2, bulge: 4, robe: "#553486", sash: "#2E1A4E", sashW: 16, turban: "#2C2636", skin: "#A86C45", rim: SPK.PEDAGANG.col, tail: true },
};
// figuran (tanpa suara, tanpa rim): warna netral/pudar supaya tidak tertukar dengan tokoh utama
const LAIN: Spec[] = [
  { k: 0.98, w: 1.04, bulge: 2, robe: "#7A6A96", sash: "#4A3E5E", sashW: 10, turban: "#E8DCC4", skin: "#B87A4E", tail: true },
  { k: 0.95, w: 1.08, bulge: 4, robe: "#8A6A4A", sash: "#5A4430", sashW: 10, turban: "#3A3346", skin: "#C98C5E", tail: true },
  { k: 1.0, w: 0.96, bulge: 0, robe: "#6E5A84", sash: "#43375A", sashW: 10, turban: "#D9CBB0", skin: "#9A6440", tail: true },
];
const NETRAL: Spec[] = [
  { k: 1.0, w: 1.0, bulge: 0, robe: "#E9DFC8", sash: "#B8A888", sashW: 6, turban: "#F6F1E6", skin: "#D8A27A" },
  { k: 0.98, w: 1.04, bulge: 2, robe: "#8C8F99", sash: "#5E616B", sashW: 6, turban: "#EADBB8", skin: "#C98C5E" },
  { k: 1.02, w: 0.98, bulge: 0, robe: "#9A7650", sash: "#6A5034", sashW: 6, turban: "#F6F1E6", skin: "#A86C45" },
  { k: 0.97, w: 1.02, bulge: 0, robe: "#C8AD7F", sash: "#8E7754", sashW: 6, turban: "#D9CBB0", skin: "#E6B98F" },
];

// =================== pose ===================
type Arm = [number, number, number, number]; // siku dx,dy lalu tangan dx,dy (relatif bahu)
type P = { L: Arm; R: Arm; fL?: boolean; fR?: boolean; rot?: number; bob?: number; jx?: number; legA?: number; sit?: boolean };
const HANG: Arm = [-16, 58, -18, 116], HANGR: Arm = [16, 58, 18, 116];
const wob = (t: number, f: number, a: number, ph = 0) => Math.sin(t * f + ph) * a;

export type PoseN = "diam" | "bicara" | "jalan" | "tunjuk" | "tawa" | "lapar" | "bisik";
export type PoseS = "diam" | "bicara" | "tolak" | "panik" | "jalan" | "lega";
export type PoseP = "diam" | "bicara" | "santai" | "jalan" | "tunjuk";
export type PoseX = "diam" | "jalan" | "tunjuk" | "tawa" | "duduk" | "duduktawa";

const walkP = (t: number, ph: number): P => {
  const k = Math.sin(t * 7 + ph);
  return { L: [-10 - k * 8, 58, -8 - k * 22, 116], R: [10 + k * 8, 58, 8 + k * 22, 116], legA: k * 14, bob: -Math.abs(Math.cos(t * 7 + ph)) * 6 };
};
const laughP = (t: number, ph: number): P => ({ L: [-34, 52, 6, 78], R: [34, 52, -6, 80], fL: true, rot: -9 + wob(t, 24, 3, ph), bob: -Math.abs(Math.sin(t * 12 + ph)) * 9 });

// =================== penggambar dasar (dipakai semua tokoh) ===================
type Mode = "rim" | "main";
type Extra = (m: Mode, ink: number, col: (c: string) => string) => React.ReactNode;
const RIM = 7; // tebal rim (unit karakter)

const Figure: React.FC<{
  spec: Spec; x: number; y: number; s: number; L: Light; t: number; p: P; flip?: boolean; o?: number; aktif?: boolean;
  back?: Extra; mid?: Extra; front?: Extra;
}> = ({ spec, x, y, s, L, t, p, flip = false, o = 1, aktif = false, back, mid, front }) => {
  const { w, bulge } = spec;
  const ink = 6;
  const shL = [-30 * w, -232] as const, shR = [30 * w, -232] as const;
  const armD = (sh: readonly [number, number], a: Arm) => `M${sh[0]},${sh[1]} L${sh[0] + a[0]},${sh[1] + a[1]} L${sh[0] + a[2]},${sh[1] + a[3]}`;
  const hand = (sh: readonly [number, number], a: Arm) => [sh[0] + a[2], sh[1] + a[3]] as const;
  const [hlx, hly] = hand(shL, p.L), [hrx, hry] = hand(shR, p.R);
  const legA = p.legA ?? 0;
  const sit = !!p.sit;
  const yb = sit ? -110 : -26; // ujung bawah jubah (duduk: lebih pendek, tertutup pangkuan)
  const rb = `M${-30 * w},-246 L${30 * w},-246 C${50 * w + bulge},-180 ${60 * w + bulge * 1.4},-92 ${64 * w},${yb} L${-64 * w},${yb} C${-60 * w - bulge * 1.4},-92 ${-50 * w - bulge},-180 ${-30 * w},-246 Z`;
  const rbShade = `M${12 * w},-244 L${30 * w},-246 C${50 * w + bulge},-180 ${60 * w + bulge * 1.4},-92 ${64 * w},${yb} L${26 * w},${yb} C${26 * w},-100 ${22 * w},-180 ${12 * w},-244 Z`;
  const head = "M0,-350 C38,-352 56,-322 54,-294 C52,-262 30,-244 0,-244 C-30,-244 -52,-262 -54,-294 C-56,-322 -38,-352 0,-350 Z";
  const turb = "M-60,-300 C-66,-352 -32,-378 0,-378 C32,-378 66,-352 60,-300 C30,-314 -30,-314 -60,-300 Z";
  const tailD = "M-40,-318 C-64,-300 -70,-266 -64,-232 L-46,-236 C-50,-266 -44,-296 -30,-312 Z";
  const draw = (m: Mode) => {
    const R = m === "rim";
    const rc = spec.rim ?? "#fff";
    const sw = R ? ink + RIM * 2 : ink;
    const F = (c: string) => (R ? rc : c);
    const S = R ? rc : CINK;
    const armEl = (sh: readonly [number, number], a: Arm, hx: number, hy: number) => (
      <>
        <path d={armD(sh, a)} stroke={S} strokeWidth={sw} fill="none" />
        <circle cx={hx} cy={hy} r={R ? 8 + RIM : 8} fill={S} />
      </>
    );
    return (
      <>
        {back?.(m, sw, F)}
        {spec.tail && <path d={tailD} fill={F(lit(spec.turban, L))} stroke={S} strokeWidth={sw} />}
        {/* kaki */}
        {!sit && <>
          <path d={`M-14,-30 L${-18 - legA},-2 M14,-30 L${18 + legA},-2`} stroke={S} strokeWidth={sw} fill="none" />
          <ellipse cx={-22 - legA} cy={-2} rx={R ? 13 + RIM : 13} ry={R ? 7 + RIM : 7} fill={S} />
          <ellipse cx={22 + legA} cy={-2} rx={R ? 13 + RIM : 13} ry={R ? 7 + RIM : 7} fill={S} />
        </>}
        {!p.fL && armEl(shL, p.L, hlx, hly)}
        {/* jubah dua nada + sabuk */}
        <path d={rb} fill={F(lit(spec.robe, L))} stroke={S} strokeWidth={sw} />
        {!R && <path d={rbShade} fill={shd(spec.robe, L)} />}
        {!R && <path d={`M${-52 * w - bulge * 0.6},-122 Q0,-108 ${52 * w + bulge * 0.6},-122`} stroke={lit(spec.sash, L)} strokeWidth={spec.sashW} fill="none" />}
        {sit && <>
          <path d={`M${-90 * w},-100 C${-94 * w},-146 ${-40 * w},-164 0,-158 C${40 * w},-164 ${94 * w},-146 ${90 * w},-100 C${60 * w},-96 ${-60 * w},-96 ${-90 * w},-100 Z`} fill={F(lit(spec.robe, L))} stroke={S} strokeWidth={sw} />
          {!R && <path d={`M${20 * w},-156 C${60 * w},-160 ${92 * w},-144 ${90 * w},-100 C${70 * w},-98 ${44 * w},-97 ${24 * w},-97 C${40 * w},-112 ${36 * w},-142 ${20 * w},-156 Z`} fill={shd(spec.robe, L)} />}
        </>}
        {mid?.(m, sw, F)}
        {/* kepala bean TANPA WAJAH + sorban */}
        <path d={head} fill={F(lit(spec.skin, L))} stroke={S} strokeWidth={sw} />
        {!R && <path d="M20,-345 C44,-336 56,-318 54,-294 C52,-262 32,-246 8,-244 C30,-262 36,-300 20,-345 Z" fill={shd(spec.skin, L)} opacity={0.75} />}
        <path d={turb} fill={F(lit(spec.turban, L))} stroke={S} strokeWidth={sw} />
        {!R && <>
          <path d="M18,-374 C46,-364 64,-338 60,-300 C48,-306 36,-309 26,-310 C38,-330 36,-354 18,-374 Z" fill={shd(spec.turban, L)} />
          <path d="M-56,-322 C-20,-342 24,-344 58,-326 M-50,-342 C-16,-360 22,-362 50,-348" stroke={dark(lit(spec.turban, L), 0.72)} strokeWidth={3.5} fill="none" />
        </>}
        {p.fL && armEl(shL, p.L, hlx, hly)}
        {armEl(shR, p.R, hrx, hry)}
        {front?.(m, sw, F)}
      </>
    );
  };
  const sk = s * spec.k;
  const fid = React.useId().replace(/:/g, "");
  return (
    <g transform={`translate(${x + (p.jx ?? 0) * sk} ${y}) scale(${flip ? -sk : sk} ${sk})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={2} rx={66 * spec.w} ry={11} fill="rgba(18,12,40,0.32)" />
      <defs><filter id={`g${fid}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={9} /></filter></defs>
      <g transform={`translate(0 ${(p.bob ?? 0) + (sit ? 100 : 0)}) rotate(${p.rot ?? 0} 0 0)`}>
        {spec.rim && aktif && <g opacity={0.45 + 0.2 * Math.sin(t * 6)} filter={`url(#g${fid})`}>{draw("rim")}</g>}
        {spec.rim && <g opacity={0.95}>{draw("rim")}</g>}
        {draw("main")}
      </g>
    </g>
  );
};

type Base = { x: number; y: number; s: number; L: Light; t: number; flip?: boolean; o?: number; aktif?: boolean };

// =================== NU'AIMAN: si jahil (oranye, pendek-bulat, kantong kecil di pinggang) ===================
export const Nuaiman: React.FC<Base & { pose?: PoseN }> = ({ pose = "diam", t, ...b }) => {
  const sp = LOOK.NUAIMAN;
  const w = sp.w;
  let p: P = { L: HANG, R: HANGR, bob: Math.sin(t * 2.2) * 2 };
  if (pose === "bicara") p = { L: HANG, R: [40, 22, 66, -16 + wob(t, 9, 6)], bob: Math.sin(t * 2.2) * 2 };
  if (pose === "jalan") p = walkP(t, 0.4);
  if (pose === "tunjuk") p = { L: HANG, R: [52, 4, 104, -6], bob: Math.sin(t * 2.2) * 2 };
  // menahan tawa: tangan kanan menutup bagian bawah kepala, tangan kiri di perut, badan berguncang
  if (pose === "tawa") p = { L: [-18, 50, 30 * w + 2, 84], fL: true, R: [44, 20, 34 - 30 * w, -26], rot: -4 + wob(t, 22, 2.5), bob: -Math.abs(Math.sin(t * 11)) * 4 };
  if (pose === "lapar") p = { L: [-18, 50, 30 * w + 4, 86], fL: true, R: [18, 50, -30 * w - 4, 86], rot: 3, bob: Math.sin(t * 2.2) * 1.5 };
  if (pose === "bisik") p = { L: HANG, R: [46, -6, 58 - 30 * w, -58], rot: 6, bob: Math.sin(t * 2.2) * 1.5 };
  const pouch: Extra = (m, sw, F) => (
    <g>
      <path d={`M${36 * w},-124 L${44 * w},-104`} stroke={m === "rim" ? F("") : CINK} strokeWidth={m === "rim" ? sw : 3.5} fill="none" />
      <ellipse cx={46 * w} cy={-86} rx={m === "rim" ? 15 + RIM : 15} ry={m === "rim" ? 18 + RIM : 18} fill={F(lit("#8A5A2E", b.L))} stroke={m === "rim" ? F("") : CINK} strokeWidth={m === "rim" ? 0 : 4} />
      {m === "main" && <path d={`M${46 * w - 12},-96 Q${46 * w},-90 ${46 * w + 12},-96`} stroke={lit("#5A3A1E", b.L)} strokeWidth={4} fill="none" />}
    </g>
  );
  const fx: Extra = (m) => m === "main" && pose === "tawa" ? (
    <g stroke={CINK} strokeWidth={4} fill="none" opacity={0.85}>
      <path d={`M${-74 * w},-262 q-10,10 0,20 M${-86 * w},-270 q-14,16 0,32`} />
      <path d={`M${74 * w},-286 q10,10 0,20 M${86 * w},-294 q14,16 0,32`} />
    </g>
  ) : null;
  return <Figure spec={sp} t={t} p={p} {...b} mid={pouch} front={fx} />;
};

// =================== SUWAIBITH: penjaga bekal (teal, tinggi-ramping, karung bekal) ===================
export type Status = "bekal" | "tangkap" | "bebas";
export const Suwaibith: React.FC<Base & { pose?: PoseS; status?: Status; ropeTo?: [number, number]; ropeSlip?: number }> = ({ pose = "diam", status = "bekal", ropeTo = [140, -150], ropeSlip = 0, t, ...b }) => {
  const sp = LOOK.SUWAIBITH;
  const w = sp.w;
  const hug: P = { L: [-22, 44, -34 + 30 * w, 82], fL: true, R: [26, 44, 50 - 30 * w, 82], bob: Math.sin(t * 2.2 + 1) * 2 };
  let p: P = status === "bekal" ? hug : { L: HANG, R: HANGR, bob: Math.sin(t * 2.2 + 1) * 2 };
  if (pose === "bicara") p = status === "bekal" ? { ...hug, R: [44, 10, 70, -26 + wob(t, 9, 6, 1)], fR: true } : { L: HANG, R: [44, 10, 70, -26 + wob(t, 9, 6, 1)], bob: Math.sin(t * 2.2 + 1) * 2 };
  // menolak tegas: telapak ke depan
  if (pose === "tolak") p = { L: status === "bekal" ? [-6, 56, 14, 100] : HANG, fL: status === "bekal", R: [50, -4, 92, -30], bob: 0, rot: -3 };
  if (pose === "jalan") p = status === "bekal" ? { ...walkP(t, 1.1), L: hug.L, R: hug.R, fL: true } : walkP(t, 1.1);
  // panik: tangan ke atas meronta, badan bergetar
  if (pose === "panik") p = { L: [-40, -36 + wob(t, 17, 8), -56 + wob(t, 19, 10), -96 + wob(t, 15, 12)], R: [40, -36 + wob(t, 16, 8, 2), 56 + wob(t, 21, 10, 1), -96 + wob(t, 14, 12, 3)], rot: wob(t, 23, 3), jx: wob(t, 31, 3), bob: -Math.abs(Math.sin(t * 13)) * 5 };
  if (pose === "lega") p = { L: [-30, 40, -10, 70], R: [30, 40, 10, 70], fL: true, bob: Math.sin(t * 2.2 + 1) * 2 };
  const hx = pose === "tolak" ? -30 * w + 14 : 8, hy = pose === "tolak" ? -96 : -150;
  const sack: Extra = (m, sw, F) => status !== "bekal" ? null : (
    <g transform={`translate(${hx} ${hy})`}>
      <path d="M-30,-26 C-46,10 -42,44 0,46 C42,44 46,10 30,-26 Z" fill={F(lit("#B08350", b.L))} stroke={m === "rim" ? F("") : CINK} strokeWidth={m === "rim" ? sw : 5} />
      {m === "main" && <path d="M12,-24 C26,6 26,36 4,44 C30,42 40,10 30,-26 Z" fill={shd("#B08350", b.L)} />}
      <path d="M-16,-28 L16,-28 L11,-44 L-11,-44 Z" fill={F(lit("#B08350", b.L))} stroke={m === "rim" ? F("") : CINK} strokeWidth={m === "rim" ? sw : 4} />
      {m === "main" && <>
        <ellipse cx={0} cy={-29} rx={19} ry={5} fill={lit("#5A3A1E", b.L)} />
        <path d="M-9,-44 Q0,-58 9,-44" stroke={CINK} strokeWidth={3.5} fill={lit("#C99A62", b.L)} />
        <path d="M-18,4 Q0,10 18,4 M-14,22 Q0,27 14,22" stroke={dark(lit("#B08350", b.L), 0.75)} strokeWidth={3} fill="none" />
      </>}
    </g>
  );
  const rope: Extra = (m, sw) => status !== "tangkap" || ropeSlip >= 0.999 ? null : (
    <g fill="none" transform={`translate(0 ${90 * ropeSlip})`} opacity={1 - ropeSlip}>
      {/* lingkar tali longgar di bahu (bukan jerat); ujungnya SELALU turun ke samping-bawah (ropeTo y > -215),
          jadi tidak pernah bersilang dengan lengan yang terangkat */}
      {(() => {
        const ex = 33 * w, ey = -230;
        const ty = Math.max(ropeTo[1], -215);
        const arc = `M${-36 * w},-240 C${-34 * w},-186 ${30 * w},-188 ${ex},${ey}`;
        const end = `M${ex},${ey} C${ex + 14},${ey + 18} ${(ex + ropeTo[0]) / 2},${ty + 4} ${ropeTo[0]},${ty}`;
        if (m === "rim") return <path d={`${arc} ${end}`} stroke={SPK.SUWAIBITH.col} strokeWidth={sw + 4} />;
        return <>
          <path d={`${arc} ${end}`} stroke={CINK} strokeWidth={13} />
          <path d={`${arc} ${end}`} stroke={lit("#D9B36C", b.L)} strokeWidth={8} />
          <path d={`${arc} ${end}`} stroke={lit("#F2D9A0", b.L)} strokeWidth={3} strokeDasharray="5 9" />
        </>;
      })()}
    </g>
  );
  const sweat: Extra = (m) => m === "main" && pose === "panik" ? (
    <g fill="#bfe9ff" stroke={CINK} strokeWidth={3}>
      {[[-70, -330, 1], [72, -318, 0.9], [-62, -284, 0.8]].map(([x, y, k], i) => (
        <path key={i} d={`M${x},${y - 16 * k} C${x + 9 * k},${y - 2 * k} ${x + 9 * k},${y + 8 * k} ${x},${y + 8 * k} C${x - 9 * k},${y + 8 * k} ${x - 9 * k},${y - 2 * k} ${x},${y - 16 * k} Z`} />
      ))}
    </g>
  ) : null;
  const both: Extra = (m, sw, F) => <>{sack(m, sw, F)}{rope(m, sw, F)}</>;
  // karung di depan badan, lengan memeluk di atasnya; tali di atas jubah
  return <Figure spec={sp} t={t} p={p} {...b} mid={both} front={sweat} />;
};

// =================== PEDAGANG (juru bicara): ungu, paling besar, tongkat unta pendek (mihjan) ===================
// Mihjan (مِحْجَن) = tongkat unta Badui yang pendek dan ramping, setinggi dada (gagang ±0,64 tinggi badan), gagang lengkung kecil
// seperti tongkat jalan, dipegang tangan KIRI di ujung atas. Tongkat selalu di sisi belakang dan di LUAR siluet jubah, jadi tidak
// pernah memotong sabuk, lengan, atau tali (tali dipegang tangan kanan/depan). Di adegan: jangan biarkan garis latar
// (cakrawala, tepi tenda, pagar) melintang di belakang tongkat; ujung bawahnya menyentuh tanah.
export const Pedagang: React.FC<Base & { pose?: PoseP }> = ({ pose = "diam", t, ...b }) => {
  const sp = LOOK.PEDAGANG;
  const w = sp.w;
  const cx = -(64 * w + 16); // poros tongkat (di luar ujung bawah jubah ±64w)
  const gy = -226; // titik genggam di ujung atas
  const grip: Arm = [-22, 56, cx + 30 * w, gy + 232]; // siku turun ke samping, tangan naik ke gagang
  let p: P = { L: grip, R: HANGR, bob: Math.sin(t * 2 + 2) * 1.5 };
  if (pose === "bicara") p = { L: grip, R: [30, 50, 46, 60 + wob(t, 8, 5)], bob: Math.sin(t * 2 + 2) * 1.5 };
  if (pose === "santai") p = { L: grip, R: [40, 44, 8, 82], rot: -2, bob: 0 };
  if (pose === "tunjuk") p = { L: grip, R: [52, 4, 104, -6], bob: Math.sin(t * 2 + 2) * 1.5 };
  if (pose === "jalan") p = { ...walkP(t, 2.3), L: grip };
  const cane: Extra = (m, sw, F) => {
    const d = `M${cx},2 L${cx},${gy} C${cx},${gy - 20} ${cx - 24},${gy - 24} ${cx - 26},${gy - 6}`;
    if (m === "rim") return <path d={d} stroke={F("")} strokeWidth={8 + RIM * 2} fill="none" />;
    return <>
      <path d={d} stroke={CINK} strokeWidth={10} fill="none" />
      <path d={d} stroke={lit("#8A5A2E", b.L)} strokeWidth={5} fill="none" />
    </>;
  };
  return <Figure spec={sp} t={t} p={p} {...b} back={cane} />;
};

// =================== figuran ===================
const xPose = (pose: PoseX, t: number, ph: number): P => {
  if (pose === "jalan") return walkP(t, ph);
  if (pose === "tunjuk") return { L: HANG, R: [52, 4, 104, -6], bob: Math.sin(t * 2.2 + ph) * 2 };
  if (pose === "tawa") return laughP(t, ph);
  if (pose === "duduk") return { L: [-40, 52, -50, 102], R: [40, 52, 50, 102], fL: true, sit: true, bob: Math.sin(t * 2.2 + ph) * 1.5 };
  if (pose === "duduktawa") return { ...laughP(t, ph), sit: true };
  return { L: HANG, R: HANGR, bob: Math.sin(t * 2.2 + ph) * 2 };
};
/** pedagang lain (tanpa suara, tanpa rim), v = 0..2 */
export const PedagangLain: React.FC<Base & { v?: number; pose?: PoseX }> = ({ v = 0, pose = "diam", t, ...b }) => (
  <Figure spec={LAIN[v % LAIN.length]} t={t} p={xPose(pose, t, v * 1.3)} {...b} aktif={false} />
);
/** sahabat lain di lingkaran payoff (netral, tanpa rim), v = 0..3 */
export const Sahabat: React.FC<Base & { v?: number; pose?: PoseX }> = ({ v = 0, pose = "duduk", t, ...b }) => (
  <Figure spec={NETRAL[v % NETRAL.length]} t={t} p={xPose(pose, t, v * 1.7)} {...b} aktif={false} />
);
/** Nu'aiman / Suwaibith versi duduk & tertawa untuk lingkaran payoff (desain sama) */
export const DudukTokoh: React.FC<Base & { who: "NUAIMAN" | "SUWAIBITH"; tawa?: boolean }> = ({ who, tawa = false, t, ...b }) => (
  <Figure spec={LOOK[who]} t={t} p={xPose(tawa ? "duduktawa" : "duduk", t, who === "NUAIMAN" ? 0.3 : 2.1)} {...b} />
);

/** karung bekal Suwaibith sebagai properti lepas (jatuh di tanah / ilustrasi kartu) — desain sama dengan yang dipeluknya */
export const Karung: React.FC<{ x: number; y: number; s: number; L: Light; rot?: number; o?: number }> = ({ x, y, s, L, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-30,-26 C-46,10 -42,44 0,46 C42,44 46,10 30,-26 Z" fill={lit("#B08350", L)} stroke={CINK} strokeWidth={5} />
    <path d="M12,-24 C26,6 26,36 4,44 C30,42 40,10 30,-26 Z" fill={shd("#B08350", L)} />
    <path d="M-16,-28 L16,-28 L11,-44 L-11,-44 Z" fill={lit("#B08350", L)} stroke={CINK} strokeWidth={4} />
    <ellipse cx={0} cy={-29} rx={19} ry={5} fill={lit("#5A3A1E", L)} />
    <path d="M-9,-44 Q0,-58 9,-44" stroke={CINK} strokeWidth={3.5} fill={lit("#C99A62", L)} />
    <path d="M-18,4 Q0,10 18,4 M-14,22 Q0,27 14,22" stroke={dark(lit("#B08350", L), 0.75)} strokeWidth={3} fill="none" />
  </g>
);

// =================== penanda tokoh yang TIDAK digambar ===================
/** Abu Bakar ra: tenda kosong (tanpa sosok), opsional jejak kaki menjauh. Tiang tidak menonjol di puncak (tanpa bentuk X/salib). */
export const TendaKosong: React.FC<{ x: number; y: number; s: number; L: Light; jejak?: number }> = ({ x, y, s, L, jejak = 0 }) => {
  const cv = "#E8D2A8";
  const steps = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={180} ry={16} fill="rgba(18,12,40,0.3)" />
      <path d="M-160,0 L0,-210 L160,0 Z" fill={lit(cv, L)} stroke={INKT} strokeWidth={6} />
      <path d="M0,-210 L160,0 L60,0 Z" fill={shd(cv, L)} />
      <path d="M-44,0 L0,-128 L44,0 Z" fill={mixH("#2a1c22", "#000000", 0.2)} stroke={INKT} strokeWidth={5} />
      <path d="M0,-128 L44,0 L84,0 Z" fill={lit(mixH(cv, "#c9a46a", 0.4), L)} stroke={INKT} strokeWidth={4} />
      <path d="M-150,0 L-176,8 M150,0 L176,8" stroke={INKT} strokeWidth={5} />
      {steps.map((i) => {
        const o = Math.max(0, Math.min(1, jejak * 7 - i)) * (1 - i * 0.09);
        if (o <= 0.01) return null;
        const px = 110 + i * 62, py = 26 + Math.sin(i * 0.9) * 10;
        return (
          <g key={i} opacity={o} transform={`translate(${px} ${py}) rotate(78)`}>
            <ellipse cx={i % 2 ? -10 : 10} cy={0} rx={7} ry={12} fill={dark(lit("#d9b98a", L), 0.62)} />
          </g>
        );
      })}
    </g>
  );
};
const INKT = "#0b0a0c";
/** Nabi Muhammad ﷺ: TIDAK digambar dan tidak disuarakan; hanya ambang pintu bercahaya lembut (bukan lingkaran/halo). */
export const PintuCahaya: React.FC<{ x: number; y: number; s: number; L: Light; glow?: number; t: number }> = ({ x, y, s, L, glow = 1, t }) => {
  const door = "M-62,0 L-62,-196 Q-62,-262 0,-262 Q62,-262 62,-196 L62,0 Z";
  const g = glow * (0.9 + 0.1 * Math.sin(t * 2));
  const id = `pc${Math.round(x)}_${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF8E1" />
          <stop offset="1" stopColor="#FFD98A" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7A3" stopOpacity={0.75 * g} />
          <stop offset="1" stopColor="#FFE7A3" stopOpacity={0} />
        </linearGradient>
        <filter id={`${id}b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={16} /></filter>
      </defs>
      {/* dinding bata lumpur */}
      <path d="M-200,0 L-200,-310 L200,-310 L200,0 Z" fill={lit("#C8A06E", L)} stroke={INKT} strokeWidth={6} />
      <path d="M90,-310 L200,-310 L200,0 L90,0 Z" fill={shd("#C8A06E", L)} opacity={0.8} />
      <path d="M-200,-310 L200,-310" stroke={lit("#7A5A36", L)} strokeWidth={14} />
      {[[-170, -250], [-130, -160], [120, -230], [150, -120], [-160, -70]].map(([a, c], i) => (
        <path key={i} d={`M${a},${c} l40,0`} stroke={dark(lit("#C8A06E", L), 0.78)} strokeWidth={4} />
      ))}
      {/* cahaya: mengikuti bentuk pintu, lalu tumpah ke tanah */}
      <path d={door} fill="#FFE7A3" opacity={0.85 * g} filter={`url(#${id}b)`} />
      <path d="M-62,0 L62,0 L170,90 L-170,90 Z" fill={`url(#${id}f)`} />
      <path d={door} fill={`url(#${id}d)`} stroke={INKT} strokeWidth={6} />
    </g>
  );
};
