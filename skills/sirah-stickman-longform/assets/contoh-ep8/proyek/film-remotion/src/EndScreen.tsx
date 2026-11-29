// End screen 20 dtk: area kiri & kanan untuk elemen video YouTube, tengah untuk tombol subscribe.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { BANGERS, READEX, C, Grain, useT } from "./Fx";
import { AMIRI } from "./Kit";

export const END_SCREEN = 20;
// --- GANTI per episode ---
const NEXT_TITLE = "TAHUN KESEDIHAN";
const NEXT_Q = "Saat Nabi ﷺ kehilangan dua orang yang paling melindunginya";
const BG = "img/seg12/06-teaser.jpg";
const SOURCES = "Sumber: QS. Al-Insyirah 5–6 · HR. Bukhari 1590 · Muslim 1314, 2564, 2967 · Tirmidzi 2398 · Musnad Ahmad 24864 · Sirah Ibnu Hisyam · Thabaqat Ibnu Sa'd";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Slot: React.FC<{ x: number; label: string; at: number }> = ({ x, label, at }) => {
  const t = useT();
  const p = interpolate(t, [at, at + 0.6], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: 470, width: 560, height: 315, border: `4px dashed rgba(255,213,74,${0.75 * p})`, borderRadius: 14,
      background: `rgba(0,0,0,${0.35 * p})`, transform: `scale(${0.94 + 0.06 * p})`, opacity: p }}>
      <div style={{ position: "absolute", top: -54, left: 0, right: 0, textAlign: "center", fontFamily: READEX, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.gold,
        textShadow: "0 2px 0 #000" }}>{label}</div>
    </div>
  );
};

export const EndScreen: React.FC = () => {
  const t = useT();
  const fadeIn = interpolate(t, [0, 0.8], [1, 0], clamp);
  const fadeOut = interpolate(t, [END_SCREEN - 1.2, END_SCREEN], [0, 1], clamp);
  const title = interpolate(t, [0.4, 1.1], [0, 1], clamp);
  const zoom = 1.08 + 0.04 * (t / END_SCREEN);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Img src={staticFile(BG)} style={{ width: 1920, height: 1080, objectFit: "cover", transform: `scale(${zoom})`, filter: "blur(6px) brightness(0.45) saturate(0.9)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.6) 100%)" }} />
      <div style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", opacity: title, transform: `translateY(${(1 - title) * 20}px)` }}>
        <div style={{ fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 30, letterSpacing: 10, color: C.gold }}>KISAH HIDUP NABI ﷺ · BERIKUTNYA</div>
        <div style={{ fontFamily: BANGERS, fontSize: 120, letterSpacing: 4, color: C.ivory, WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke fill", textShadow: `6px 6px 0 ${C.crimson}` }}>
          {NEXT_TITLE}
        </div>
        <div style={{ fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 500, fontSize: 32, color: C.ivory, opacity: 0.9 }}>{NEXT_Q}</div>
      </div>
      <Slot x={110} label="TONTON JUGA" at={1.2} />
      <Slot x={1250} label="VIDEO TERBARU" at={1.5} />
      <div style={{ position: "absolute", left: 960 - 75, top: 570, width: 150, height: 150, borderRadius: 75, overflow: "hidden", border: `5px solid ${C.gold}`,
        opacity: interpolate(t, [1.8, 2.4], [0, 1], clamp), background: "#111" }}>
        <Img src={staticFile("logo.png")} style={{ width: 150, height: 150 }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 735, textAlign: "center", fontFamily: READEX, fontWeight: 700, fontSize: 28, letterSpacing: 4, color: C.ivory,
        opacity: interpolate(t, [2.0, 2.6], [0, 1], clamp) }}>SUBSCRIBE<br />Muslim Leveling</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, textAlign: "center", fontFamily: READEX, fontWeight: 500, fontSize: 26, color: C.ivory, opacity: 0.75 * title }}>
        {SOURCES}
      </div>
      <Grain />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: Math.max(fadeIn, fadeOut) }} />
      <Audio src={staticFile("audio/end.wav")} />
    </AbsoluteFill>
  );
};
