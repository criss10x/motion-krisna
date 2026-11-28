// HUD khusus #70: hook per kalimat (frame 0), chip, penggaris kedalaman, HP CTA (layar = laut gelap + satu titik cahaya, SATU sosok saja).
// Teks Latin Fredoka, Arab Amiri (tanpa tanda waqf). Zona: judul y 290–640 · ilustrasi 640–1250 · pill ±1204 · caption 1300–1420 · x ≥ 940 & 480 px bawah tanpa teks.
import React from "react";
import { C } from "./env";
import { FREDOKA, ShareIcon } from "./ill";
import { inkText, INK } from "./toon";
import { ramp, win, pulse, BACK } from "./util";
import { YEL } from "./hud";
import { rich } from "./hud69";

const F: React.CSSProperties = { fontFamily: FREDOKA };

/** hook: kalimat 1 PENUH sejak frame 0, kalimat 2 menggantikannya */
export const Hook70: React.FC<{ t: number; s2: number; end: number; kapal: number; nggak: number }> = ({ t, s2, end, kapal, nggak }) => {
  const o1 = t < s2 ? 1 : 1 - ramp(t, s2, s2 + 0.12);
  const o2 = t < s2 ? 0 : ramp(t, s2, s2 + 0.12) * (1 - ramp(t, end - 0.25, end));
  const p2 = ramp(t, s2, s2 + 0.35, BACK);
  const k1 = pulse(t, kapal, 0.8), k2 = pulse(t, nggak, 0.9);
  const box: React.CSSProperties = { position: "absolute", top: 296, left: 75, width: 860, textAlign: "center", ...F, fontWeight: 700, fontSize: 64, lineHeight: 1.12, color: "#FFFFFF", textShadow: inkText(7) };
  return (
    <>
      {o1 > 0.01 && (
        <div style={{ ...box, opacity: o1 }}>
          {rich("Gimana buku dari|*padang pasir* tahu rahasia|yang cuma", YEL)}
          <div style={{ display: "inline-block", marginTop: 6, color: "#9fdcff", fontSize: 80, scale: String(1 + 0.1 * k1) }}>dilihat kapal selam?</div>
        </div>
      )}
      {o2 > 0.01 && (
        <div style={{ ...box, opacity: o2, scale: String(0.85 + 0.15 * p2), fontSize: 70 }}>
          {rich("Tetap di sini,|karena ini", YEL)}
          <div style={{ display: "inline-block", marginTop: 8, padding: "2px 30px 10px", borderRadius: 30, background: "rgba(6,10,30,0.8)", fontSize: 84, color: YEL, scale: String(1 + 0.12 * k2) }}>nggak masuk akal.</div>
        </div>
      )}
    </>
  );
};

/** chip label (teks Fredoka, kotak tinta) */
export const Tag: React.FC<{ x: number; y: number; o: number; text: string; bg?: string; size?: number }> = ({ x, y, o, text, bg = "#FFE7A3", size = 30 }) => o <= 0.01 ? null : (
  <div style={{ position: "absolute", left: x - 300, top: y, width: 600, display: "flex", justifyContent: "center", opacity: o, scale: String(0.8 + 0.2 * Math.min(1, o * 1.4)) }}>
    <div style={{ ...F, fontWeight: 700, fontSize: size, color: "#120A1A", background: bg, padding: "2px 20px 4px", borderRadius: 999, border: `4px solid ${INK}`, boxShadow: `0 5px 0 ${INK}`, whiteSpace: "nowrap" }}>{rich(text, "#120A1A")}</div>
  </div>
);

/** penggaris kedalaman di kanan (label di kiri garis, x ≤ 900) */
export const DEPTH: [number, number][] = [[0, 560], [30, 700], [100, 860], [200, 1040], [300, 1220]];
export const depthY = (m: number) => {
  for (let i = 1; i < DEPTH.length; i++) {
    const [m0, y0] = DEPTH[i - 1], [m1, y1] = DEPTH[i];
    if (m <= m1) return y0 + (y1 - y0) * (m - m0) / (m1 - m0);
  }
  return DEPTH[DEPTH.length - 1][1] + (m - 300) * 1.2;
};
export const Gauge: React.FC<{ t: number; a: number; b: number; hot300: number }> = ({ t, a, b, hot300 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const k = ramp(t, hot300, hot300 + 0.4, BACK), pk = pulse(t, hot300 + 0.4, 1.0);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <line x1={912} y1={DEPTH[0][1]} x2={912} y2={1250} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <line x1={912} y1={DEPTH[0][1]} x2={912} y2={1250} stroke="#e6fbff" strokeWidth={6} strokeLinecap="round" />
        {DEPTH.map(([m, y]) => <line key={m} x1={890} y1={y} x2={934} y2={y} stroke={m === 300 && k > 0 ? "#ff8a7a" : "#e6fbff"} strokeWidth={7} strokeLinecap="round" />)}
        {k > 0 && <line x1={60} y1={DEPTH[4][1]} x2={880} y2={DEPTH[4][1]} stroke="#ff8a7a" strokeWidth={4} strokeDasharray="18 14" opacity={0.8 * k} />}
      </svg>
      {DEPTH.map(([m, y]) => (
        <div key={m} style={{ position: "absolute", left: 680, width: 196, top: y - 22, textAlign: "right", ...F, fontWeight: 700, fontSize: m === 300 ? 40 + 6 * pk : 30,
          color: m === 300 && k > 0 ? "#ffb4a8" : "#e6fbff", textShadow: inkText(4) }}>{m} m</div>
      ))}
    </div>
  );
};

/** HP CTA: layar = laut gelap + satu titik cahaya; tombol kirim; pesawat kertas terbang keluar (TANPA sosok kedua) */
export const Phone70: React.FC<{ t: number; a: number; b: number; kirim: number; fly: number; px: number; py0: number }> = ({ t, a, b, kirim, fly, px, py0 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const sl = ramp(t, a, a + 0.45, BACK);
  const py = py0 + (1 - sl) * 300;
  const btn = pulse(t, kirim, 0.6);
  const fp = ramp(t, fly, fly + 1.0, (x) => x);
  const sx = px + 105, sy = py + 372, tx = 1000, ty = 520;
  const fx = sx + (tx - sx) * fp, fy = sy + (ty - sy) * fp - Math.sin(Math.PI * fp) * 160;
  const lightY = 120 + 30 * Math.sin(t * 1.5);
  return (
    <>
      <div style={{ position: "absolute", left: px, top: py, width: 210, height: 430, borderRadius: 34, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}, 0 0 0 3px #5a5470 inset`, opacity: o }}>
        <div style={{ position: "absolute", left: 12, top: 30, width: 174, height: 300, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #123a6e, #0a2146 45%, #02050f)" }}>
          <svg width={174} height={300} viewBox="0 0 174 300">
            <path d="M0,60 C30,50 60,70 90,60 C120,50 150,68 174,58" stroke="#bff4ff" strokeWidth={3} fill="none" opacity={0.7} />
            <path d="M0,170 C40,140 70,200 110,165 C140,140 160,170 174,160" stroke="#7fe6ff" strokeWidth={3} fill="none" opacity={0.6} />
            <circle cx={87} cy={lightY + 60} r={40} fill="#fff1c0" opacity={0.25} />
            <circle cx={87} cy={lightY + 60} r={9} fill="#fff6d8" />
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

export const _U = [C];
