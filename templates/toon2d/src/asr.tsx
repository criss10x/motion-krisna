// Kartu QS Al-'Asr 103:3 untuk adegan CTA "kirim/share" (aturan user sejak #92, 5 Des 2026).
// Sorotan: "saling menasihati untuk kebenaran" dan "untuk kesabaran" (lafaz: وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ).
// Teks Arab dicek dari api.alquran.cloud (quran-simple). Pakai: <AsrCard t={t} a={kKirim - 0.1} b={END} y={520} />
import React from "react";
import { interpolate } from "remotion";
import { FREDOKA, AMIRI } from "./ill";

const INK = "#0b0a0c";
const cl = (v: number) => Math.max(0, Math.min(1, v));
const win = (t: number, a: number, b: number, f = 0.3) => { const g = Math.min(f, (b - a) / 2 - 1e-3); return g <= 1e-3 ? 0 : interpolate(t, [a - g, a, b - g, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); };

const Hl: React.FC<{ p: number; c?: string; children: React.ReactNode }> = ({ p, c = "#ffd84a", children }) => (
  <span style={{ backgroundImage: `linear-gradient(${c}, ${c})`, backgroundRepeat: "no-repeat", backgroundSize: `${100 * cl(p)}% 100%`, backgroundPosition: "right", borderRadius: 10, padding: "0 6px" }}>{children}</span>
);
const HlL: React.FC<{ p: number; c?: string; children: React.ReactNode }> = ({ p, c = "#ffe27a", children }) => (
  <span style={{ backgroundImage: `linear-gradient(${c}, ${c})`, backgroundRepeat: "no-repeat", backgroundSize: `${100 * cl(p)}% 100%`, backgroundPosition: "left", borderRadius: 8, padding: "0 4px", fontWeight: 700 }}>{children}</span>
);

export const AsrCard: React.FC<{ t: number; a: number; b: number; y?: number; w?: number }> = ({ t, a, b, y = 520, w = 920 }) => {
  const o = win(t, a, b, 0.3); if (o <= 0.01) return null;
  const h1 = (t - a - 0.35) / 0.6, h2 = (t - a - 0.95) / 0.6;
  return <div style={{ position: "absolute", left: (1080 - w) / 2, top: y, width: w, opacity: o, scale: String(0.92 + 0.08 * cl((t - a) / 0.4)), transformOrigin: "50% 0%" }}>
    <div style={{ borderRadius: 30, background: "rgba(255,248,234,.97)", border: `5px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, padding: "10px 28px 14px", textAlign: "center" }}>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 46, color: "#2a5a44", direction: "rtl", lineHeight: 1.75 }}>
        إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ <Hl p={h1}>وَتَوَاصَوْا بِالْحَقِّ</Hl> <Hl p={h2}>وَتَوَاصَوْا بِالصَّبْرِ</Hl>
      </div>
      <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 31, color: "#2a2440", lineHeight: 1.3, marginTop: 2 }}>
        “…kecuali orang-orang yang beriman dan beramal saleh, serta <HlL p={h1}>saling menasihati untuk kebenaran</HlL> dan <HlL p={h2}>saling menasihati untuk kesabaran</HlL>.”
      </div>
      <div style={{ fontFamily: FREDOKA, fontWeight: 600, fontSize: 24, color: "#6a5a4a", marginTop: 6 }}>QS Al-'Asr 103:3</div>
    </div></div>;
};
