// HUD khusus #66: hook per kalimat (frame 0), judul coret satu garis, kartu ayat dengan sorotan, panel enam langkah (TEKS saja),
// pill Arab, kartu kirim. Zona: judul y 290–640 · dunia 480–1180 · pill 1204 · caption 1300–1420 · x ≥ 940 & 480 px bawah kosong.
import React from "react";
import { C } from "./env";
import { AMIRI, FREDOKA, ShareIcon } from "./ill";
import { inkText, INK } from "./toon";
import { ramp, win, pulse, BACK } from "./util";
import { YEL, RED, GREEN } from "./hud";

const F: React.CSSProperties = { fontFamily: FREDOKA };
const rich = (s: string, hi: string) =>
  s.split("|").map((line, li) => (
    <div key={li}>
      {line.split("*").map((seg, i) => (i % 2 ? <span key={i} style={{ color: hi }}>{seg}</span> : <React.Fragment key={i}>{seg}</React.Fragment>))}
    </div>
  ));

/** hook: kalimat 1 PENUH sejak frame 0 (tanpa animasi masuk), kalimat 2 menggantikannya */
export const Hook66: React.FC<{ t: number; s2: number; satu: number; end: number }> = ({ t, s2, satu, end }) => {
  const o1 = t < s2 ? 1 : 1 - ramp(t, s2, s2 + 0.12);
  const o2 = t < s2 ? 0 : ramp(t, s2, s2 + 0.12) * (1 - ramp(t, end - 0.25, end));
  const p2 = ramp(t, s2, s2 + 0.35, BACK);
  const k = pulse(t, satu, 0.9);
  const box: React.CSSProperties = { position: "absolute", top: 300, left: 75, width: 860, textAlign: "center", ...F, fontWeight: 700, fontSize: 78, lineHeight: 1.12, color: "#FFFFFF", textShadow: inkText(7) };
  return (
    <>
      {o1 > 0.01 && <div style={{ ...box, opacity: o1 }}>{rich("Setan tidak akan|*langsung* menggodamu|untuk berzina.", YEL)}</div>}
      {o2 > 0.01 && (
        <div style={{ ...box, opacity: o2, scale: String(0.85 + 0.15 * p2) }}>
          {rich("Ia hanya menggodamu|untuk *mendekat.*", YEL)}
          <div style={{ display: "inline-block", marginTop: 10, padding: "6px 30px 12px", borderRadius: 30, background: "rgba(10,8,24,0.8)", opacity: ramp(t, satu - 0.1, satu + 0.15),
            scale: String(1 + 0.1 * k), color: "#FF8A7A" }}>Satu langkah saja.</div>
        </div>
      )}
    </>
  );
};

/** "Allah tidak hanya berfirman: jangan berzina" → coret SATU garis */
export const StrikeTitle: React.FC<{ t: number; a: number; b: number; strike: number }> = ({ t, a, b, strike }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  const s = ramp(t, strike, strike + 0.35);
  return (
    <div style={{ position: "absolute", top: 300, left: 75, width: 860, textAlign: "center", opacity: o, scale: String(0.85 + 0.15 * p) }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 52, color: "#fff", textShadow: inkText(6) }}>Allah tidak hanya berfirman:</div>
      <div style={{ position: "relative", display: "inline-block", marginTop: 8, ...F, fontWeight: 700, fontSize: 84, color: s > 0.5 ? "#bdb4c8" : YEL, textShadow: inkText(7) }}>
        "jangan berzina"
        <div style={{ position: "absolute", left: -10, top: "52%", height: 12, width: `calc(${s * 100}% + ${20 * s}px)`, background: RED, borderRadius: 6, border: `3px solid ${INK}` }} />
      </div>
    </div>
  );
};

type Seg = { t: string; hi?: boolean | "red" | "gold"; at?: number };
/** kartu ayat dengan sorotan PER KATA/FRASA (inline-block, tidak patah di akhir baris). hi: true/"red" = merah, "gold" = emas. */
export const AyatCard: React.FC<{ t: number; a: number; b: number; label: string; ar: Seg[]; tr: Seg[]; hiAt: number; top?: number; arSize?: number; trSize?: number; col?: string }> = ({
  t, a, b, label, ar, tr, hiAt, top = 296, arSize = 52, trSize = 32, col = C.goldHi,
}) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  const hiS = (seg: Seg, arabic: boolean): React.CSSProperties | undefined => {
    if (!seg.hi) return undefined;
    const at = seg.at ?? hiAt;
    const h = ramp(t, at - 0.1, at + 0.3);
    const gold = seg.hi === "gold";
    const fg = gold ? (arabic ? "#FFF1B8" : "#FFE27A") : (arabic ? "#FFB4A8" : YEL);
    const bg = gold ? `rgba(255,214,110,${0.3 * h})` : `rgba(255,90,74,${0.28 * h})`;
    return { display: "inline-block", color: h > 0.5 ? fg : undefined, background: bg, borderRadius: 10, padding: "0 8px", margin: "0 2px",
      boxShadow: gold && h > 0.5 ? `0 0 ${14 * h}px rgba(255,214,110,0.55)` : undefined, fontWeight: arabic ? undefined : 700, lineHeight: arabic ? 1.45 : 1.15 };
  };
  return (
    <div style={{ position: "absolute", left: 95, top, width: 830, opacity: o, scale: String(0.9 + 0.1 * p), padding: "14px 26px 18px", borderRadius: 30,
      background: "rgba(10,8,26,0.9)", border: `2px solid ${col}`, boxShadow: `0 0 34px ${C.gold}44`, boxSizing: "border-box", textAlign: "center" }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: C.gold, marginBottom: 2 }}>{label}</div>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: arSize, lineHeight: 1.65, color: C.goldHi, direction: "rtl", textShadow: `0 0 18px ${C.gold}66` }}>
        {ar.map((s, i) => <span key={i} style={hiS(s, true)}>{s.t}</span>)}
      </div>
      <div style={{ ...F, fontWeight: 600, fontSize: trSize, lineHeight: 1.3, color: C.text, marginTop: 4 }}>
        {tr.map((s, i) => <span key={i} style={hiS(s, false)}>{s.t}</span>)}
      </div>
    </div>
  );
};

/** panel enam langkah: TEKS saja (tanpa ikon mata/bibir/hati, tanpa pasangan digambar) */
export const STEPS = ["pandangan", "pesan", "berpegangan tangan", "berduaan", "pelukan", "ciuman"];
export const StepsPanel: React.FC<{ t: number; a: number; b: number; at: number[] }> = ({ t, a, b, at }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const cur = at.filter((x) => t >= x - 0.05).length - 1;
  return (
    <div style={{ position: "absolute", left: 95, top: 292, width: 830, opacity: o, padding: "16px 20px 18px", borderRadius: 30, background: "rgba(10,8,26,0.86)",
      border: "2px solid #ff6a6a88", boxShadow: "0 0 30px #ff3a4a33", boxSizing: "border-box" }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "#ff9a8a", textAlign: "center", marginBottom: 10 }}>SELANGKAH DEMI SELANGKAH</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 12, columnGap: 14 }}>
        {STEPS.map((s, i) => {
          const on = ramp(t, at[i] - 0.1, at[i] + 0.15);
          const p = ramp(t, at[i] - 0.1, at[i] + 0.35, BACK);
          const isCur = i === cur;
          const heat = i / 5;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.18 + 0.82 * on, scale: String(0.9 + 0.1 * p) }}>
              <div style={{ width: 46, height: 46, flexShrink: 0, borderRadius: 23, background: on > 0.5 ? `rgb(${255},${Math.round(110 - 60 * heat)},${Math.round(110 - 60 * heat)})` : "#3a3350",
                border: `4px solid ${INK}`, ...F, fontWeight: 700, fontSize: 26, lineHeight: "38px", textAlign: "center", color: "#1A1020" }}>{i + 1}</div>
              <div style={{ ...F, fontWeight: 700, fontSize: 36, color: isCur ? "#FFFFFF" : "#e8dcea", whiteSpace: "nowrap", textShadow: isCur ? "0 0 16px #ff6a6a" : "none" }}>{s}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** pill dengan potongan Arab (Amiri) + teks */
export const ArabPill: React.FC<{ t: number; a: number; b: number; ar?: string; text: string; top?: number; color?: string; size?: number }> = ({ t, a, b, ar, text, top = 1204, color = C.goldHi, size = 30 }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.35, BACK);
  return (
    <div style={{ position: "absolute", top, left: 75, width: 860, display: "flex", justifyContent: "center", opacity: o, scale: String(0.85 + 0.15 * p) }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, color, padding: "6px 26px", borderRadius: 999, background: "rgba(8,8,24,0.9)", border: `2px solid ${color}88`, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 14 }}>
        {ar && <span style={{ fontFamily: AMIRI, fontSize: size * 1.25, lineHeight: 1.2, direction: "rtl" }}>{ar}</span>}
        <span>{text}</span>
      </div>
    </div>
  );
};

/** chip yang menempel di layar (posisi dihitung dari dunia oleh pemanggil) */
export const ScreenChip: React.FC<{ x: number; y: number; o: number; text: string; bg?: string; size?: number }> = ({ x, y, o, text, bg = GREEN, size = 32 }) => {
  if (o <= 0.01) return null;
  const w = text.length * size * 0.55 + 50;
  const cx = Math.max(60 + w / 2, Math.min(920 - w / 2, x));
  return (
    <div style={{ position: "absolute", left: cx - 300, top: y, width: 600, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, color: "#120A1A", background: bg, padding: "4px 20px", borderRadius: 999, border: `4px solid ${INK}`, boxShadow: `0 5px 0 ${INK}`, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

/** CTA: kirim ke teman + hadis menunjukkan kebaikan (HR Muslim 1893) */
export const ShareCard66: React.FC<{ t: number; a: number; b: number; beat: number; line2: number }> = ({ t, a, b, beat, line2 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const k = pulse(t, beat, 0.8);
  return (
    <div style={{ position: "absolute", top: 296, left: 95, width: 830, padding: "18px 28px", borderRadius: 30, background: "rgba(10,10,34,0.92)",
      border: `2px solid ${C.gold}`, boxShadow: `0 0 ${20 + 30 * k}px ${C.gold}66`, opacity: o, scale: String(0.9 + 0.1 * ramp(t, a, a + 0.4, BACK)), boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 62, height: 62, flexShrink: 0, scale: String(1 + 0.2 * k) }}><ShareIcon /></div>
        <div style={{ ...F, fontWeight: 700, fontSize: 46, color: C.text }}>Kirim ke <span style={{ color: C.goldHi }}>temanmu.</span></div>
      </div>
      <div style={{ ...F, fontWeight: 600, fontSize: 33, lineHeight: 1.25, color: C.text, marginTop: 10, opacity: ramp(t, line2 - 0.1, line2 + 0.3) }}>
        Siapa yang menunjukkan kebaikan, ia mendapat <span style={{ color: C.goldHi, fontWeight: 700 }}>pahala seperti orang yang mengamalkannya.</span>
      </div>
    </div>
  );
};

/** HP CTA #66: layar = adegan video ini sendiri (SATU tokoh bean di tepi jurang + batu pijakan emas), tanpa sosok kedua. */
export const Phone66: React.FC<{ t: number; a: number; b: number; kirim: number; target: readonly [number, number]; fly: number; px: number; py0: number }> = ({ t, a, b, kirim, target, fly, px, py0 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const sl = ramp(t, a, a + 0.45, BACK);
  const py = py0 + (1 - sl) * 300;
  const btn = pulse(t, kirim, 0.6);
  const fp = ramp(t, fly, fly + 0.85, (x) => x);
  const sx = px + 105, sy = py + 372;
  const fx = sx + (target[0] - sx) * fp, fy = sy + (target[1] - sy) * fp - Math.sin(Math.PI * fp) * 200;
  return (
    <>
      <div style={{ position: "absolute", left: px, top: py, width: 210, height: 430, borderRadius: 34, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}, 0 0 0 3px #5a5470 inset`, opacity: o }}>
        <div style={{ position: "absolute", left: 12, top: 30, width: 174, height: 300, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #1a1a4a, #6a4a7e 58%, #e8946a)" }}>
          <svg width={174} height={300} viewBox="0 0 174 300">
            {/* dataran → tepi jurang di kanan, pendar merah di bawah */}
            <rect x={128} y={205} width={60} height={100} fill="#7a1424" />
            <path d="M0,200 L90,200 C105,202 118,206 128,212 L126,232 L132,250 L124,270 L130,300 L0,300 Z" fill="#4a3d5a" stroke="#0b0a0c" strokeWidth={3} strokeLinejoin="round" />
            {[62, 80, 98, 114].map((x, i) => <ellipse key={i} cx={x} cy={201 + i * 2.5} rx={8} ry={3} fill="#ffd77a" stroke="#0b0a0c" strokeWidth={1.5} />)}
            <g transform="translate(34 199) scale(0.2)">
              <path d="M-30,-246 L30,-246 C50,-180 60,-92 64,-26 L-64,-26 C-60,-92 -50,-180 -30,-246 Z" fill="#3a8a8a" stroke="#0b0a0c" strokeWidth={10} />
              <path d="M0,-350 C38,-352 56,-322 54,-294 C52,-262 30,-244 0,-244 C-30,-244 -52,-262 -54,-294 C-56,-322 -38,-352 0,-350 Z" fill="#c98c5e" stroke="#0b0a0c" strokeWidth={10} />
              <path d="M-46,-322 L-42,-362 C-20,-370 20,-370 42,-362 L46,-322 C20,-330 -20,-330 -46,-322 Z" fill="#1c1a24" />
            </g>
            <circle cx={87} cy={110} r={28} fill="rgba(255,255,255,0.85)" />
            <path d="M80,96 L102,110 L80,124 Z" fill="#14121e" />
          </svg>
          <div style={{ position: "absolute", left: 0, top: 8, width: 174, textAlign: "center", ...F, fontWeight: 700, fontSize: 17, color: "#fff", textShadow: "0 2px 4px #000" }}>Muslim Leveling</div>
        </div>
        <div style={{ position: "absolute", left: 47, top: 348, width: 104, height: 52, borderRadius: 26, background: YEL, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center",
          scale: String(1 + 0.25 * btn), boxShadow: `0 0 ${10 + 30 * btn}px ${YEL}` }}>
          <div style={{ width: 34, height: 34 }}><ShareIcon c={INK} /></div>
        </div>
      </div>
      {fp > 0 && fp < 1 && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${fx} ${fy}) rotate(${-20 + 40 * fp}) scale(${1.2 - 0.5 * fp})`}>
            <path d="M-30,10 L34,-18 L4,26 L-4,12 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {new Array(6).fill(0).map((_, i) => {
            const q = Math.max(0, fp - i * 0.04);
            const tx = sx + (target[0] - sx) * q, ty = sy + (target[1] - sy) * q - Math.sin(Math.PI * q) * 200;
            return <circle key={i} cx={tx} cy={ty} r={5 - i * 0.6} fill={YEL} opacity={0.7 - i * 0.1} />;
          })}
        </svg>
      )}
    </>
  );
};
