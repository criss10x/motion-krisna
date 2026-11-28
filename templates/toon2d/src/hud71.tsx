// HUD khusus #71: hook per kalimat (frame 0), penghitung angka, kartu Arab-arti, HP CTA (layar = timbangan miring, SATU sosok saja).
// Teks Latin Fredoka, Arab Amiri (tanpa tanda waqf). Zona: judul y 290–640 · ilustrasi 640–1250 · pill ±1204 · caption 1300–1420 · x ≥ 940 & 480 px bawah tanpa teks.
import React from "react";
import { C } from "./env";
import { AMIRI, FREDOKA, ShareIcon } from "./ill";
import { inkText, INK } from "./toon";
import { ramp, win, pulse, BACK } from "./util";
import { YEL } from "./hud";
import { rich } from "./hud69";

const F: React.CSSProperties = { fontFamily: FREDOKA };

/** hook: kalimat 1 PENUH sejak frame 0 */
export const Hook71: React.FC<{ t: number; end: number; khamr: number; haram: number }> = ({ t, end, khamr, haram }) => {
  const o = 1 - ramp(t, end - 0.2, end);
  if (o <= 0.01) return null;
  const k1 = pulse(t, khamr, 0.8), k2 = pulse(t, haram, 0.9);
  return (
    <div style={{ position: "absolute", top: 292, left: 75, width: 860, textAlign: "center", ...F, fontWeight: 700, fontSize: 62, lineHeight: 1.12, color: "#FFFFFF", textShadow: inkText(7), opacity: o }}>
      <div>Kenapa Al-Qur'an menyebut</div>
      <div><span style={{ display: "inline-block", marginRight: 14, color: "#d6b8ff", scale: String(1 + 0.12 * k1) }}>khamr</span>punya <span style={{ color: "#7CF0A8" }}>manfaat</span>...</div>
      <div>tapi tetap <span style={{ display: "inline-block", marginLeft: 14, color: YEL, scale: String(1 + 0.1 * k2) }}>mengharamkannya?</span></div>
    </div>
  );
};

/** penghitung angka besar (format Indonesia) */
export const Counter: React.FC<{ t: number; a: number; b: number; from: number; to: number; dur: number; top: number; label: string; size?: number; color?: string }> = ({ t, a, b, from, to, dur, top, label, size = 120, color = "#ff8a7a" }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + dur, (x) => 1 - Math.pow(1 - x, 3));
  const v = Math.round(from + (to - from) * p);
  const s = v.toLocaleString("id-ID");
  const done = pulse(t, a + dur, 0.7);
  return (
    <div style={{ position: "absolute", top, left: 75, width: 860, textAlign: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, lineHeight: 1, color, textShadow: inkText(8), scale: String(1 + 0.12 * done), fontVariantNumeric: "tabular-nums" }}>{s}</div>
      <div style={{ ...F, fontWeight: 700, fontSize: 40, color: "#fff", textShadow: inkText(5), marginTop: 10 }}>{rich(label, YEL)}</div>
    </div>
  );
};

/** kartu Arab = arti (besar, di tengah) */
export const ArabMeaning: React.FC<{ t: number; a: number; b: number; top: number; ar: string; text: string; sub?: string }> = ({ t, a, b, top, ar, text, sub }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  return (
    <div style={{ position: "absolute", top, left: 140, width: 800, padding: "18px 30px 24px", borderRadius: 30, background: "rgba(10,8,26,0.9)", border: `2px solid ${C.goldHi}`,
      boxShadow: `0 0 40px ${C.gold}55`, textAlign: "center", opacity: o, scale: String(0.85 + 0.15 * p), boxSizing: "border-box" }}>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 88, lineHeight: 1.5, color: C.goldHi, direction: "rtl", textShadow: `0 0 22px ${C.gold}88` }}>{ar}</div>
      <div style={{ ...F, fontWeight: 700, fontSize: 50, color: "#fff", textShadow: inkText(5) }}>{text}</div>
      {sub && <div style={{ ...F, fontWeight: 600, fontSize: 26, color: C.gold, marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

/** HP CTA: layar = timbangan miring kecil; tombol kirim; pesawat kertas terbang keluar (TANPA sosok kedua) */
export const Phone71: React.FC<{ t: number; a: number; b: number; kirim: number; fly: number; px: number; py0: number }> = ({ t, a, b, kirim, fly, px, py0 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const sl = ramp(t, a, a + 0.45, BACK);
  const py = py0 + (1 - sl) * 300;
  const btn = pulse(t, kirim, 0.6);
  const fp = ramp(t, fly, fly + 1.0, (x) => x);
  const sx = px + 105, sy = py + 372, tx = 1000, ty = 520;
  const fx = sx + (tx - sx) * fp, fy = sy + (ty - sy) * fp - Math.sin(Math.PI * fp) * 160;
  const tl = 12 + 2 * Math.sin(t * 2);
  return (
    <>
      <div style={{ position: "absolute", left: px, top: py, width: 210, height: 430, borderRadius: 34, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}, 0 0 0 3px #5a5470 inset`, opacity: o }}>
        <div style={{ position: "absolute", left: 12, top: 30, width: 174, height: 300, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #3a2a5a, #7a4a5a 60%, #b07050)" }}>
          <svg width={174} height={300} viewBox="0 0 174 300">
            <g transform="translate(87 120) scale(0.22)">
              <path d="M-160,330 L-8,8 M160,330 L8,8" stroke="#e2b04a" strokeWidth={18} fill="none" strokeLinecap="round" />
              <g transform={`rotate(${tl})`}><rect x={-312} y={-14} width={624} height={28} rx={14} fill="#e2b04a" /></g>
              {[-1, 1].map((sg) => {
                const th = (tl * Math.PI) / 180, ex = sg * 300 * Math.cos(th), ey = sg * 300 * Math.sin(th);
                return <path key={sg} d={`M${ex - 128},${ey + 184} C${ex - 110},${ey + 240} ${ex + 110},${ey + 240} ${ex + 128},${ey + 184} Z`} fill={sg > 0 ? "#ff8a7a" : "#7CF0A8"} />;
              })}
              <rect x={-210} y={326} width={420} height={48} rx={14} fill="#8a5a34" />
            </g>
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
          <g transform={`translate(${fx} ${fy}) rotate(${-20 + 30 * fp}) scale(${1.3 - 0.5 * fp})`}>
            <path d="M-30,10 L34,-18 L4,26 L-4,12 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {new Array(6).fill(0).map((_, i) => {
            const q = Math.max(0, fp - i * 0.04);
            const qx = sx + (tx - sx) * q, qy = sy + (ty - sy) * q - Math.sin(Math.PI * q) * 160;
            return <circle key={i} cx={qx} cy={qy} r={5 - i * 0.6} fill={YEL} opacity={0.7 - i * 0.1} />;
          })}
        </svg>
      )}
    </>
  );
};
