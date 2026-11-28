// #71 timbangan-khamr v1. Naskah v1 DISETUJUI 28 Nov (terjemahan setia script user + 12b + CTA). Visual DIPERBANYAK (user):
// beat visual tiap ±1,5–2,5 dtk, tiap frasa/kata kunci punya gambar; kamera ringan (zoom/pan/whip).
// ADAB: tidak ada orang minum/mabuk; khamr = kendi berlabel; judi = anak panah undian; Nabi ﷺ & Allah tidak digambar; bean tanpa wajah.
// Tanpa salib (timbangan berkaki segitiga, tanpa jarum ke atas), tanpa bintang 4/6 (kilau bintang 5), tanpa halo/mata/wajah.
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { Vignette, Hourglass } from "./env";
import { ramp, win, lerp, pulse, cl, BACK } from "./util";
import { TM, K, EV, WORDS, STARTS, END } from "./tm";
import { SkyBG, Bean, INK, FxText, Dome } from "./toon";
import { Title, makeGroups, Captions, Progress, Watermark, EndCard, Pill } from "./hud";
import { AyatCard } from "./hud66";
import { Timeline } from "./hud69";
import { Glow } from "./scenes68";
import { FREDOKA } from "./ill";
import { Hook71, Counter, ArabMeaning, Phone71 } from "./hud71";
import {
  SV, SChip, Glint, Scale, panXY, Jug, Shards, Azlam, Stage, MadinahStreet, CityNight, Globe, Flask, RiskGraph, BeanGrid,
  Crescent, Rug, Padlock, Tasbih, BrickWall, MosqueFront, Clock, Curtains, AlleyMap, MushafIcon, SoftRays, Balloon, GOODC, BADC, WINE,
} from "./scenes71";

const GROUPS = makeGroups(WORDS, 0);
const S = TM.S;
const X = 0.45;
const Layer: React.FC<{ t: number; a: number; b: number; children: React.ReactNode; first?: boolean; last?: boolean; slideIn?: boolean; slideOut?: boolean }> = ({ t, a, b, children, first, last, slideIn, slideOut }) => {
  const pin = first ? 1 : ramp(t, a - X / 2, a + X / 2, (x) => x);
  const pout = last ? 0 : ramp(t, b - X / 2, b + X / 2, (x) => x);
  const o = (slideIn ? 1 : pin) * (slideOut ? 1 : 1 - pout);
  if (o <= 0.005 || (slideIn && pin <= 0.001) || (slideOut && pout >= 0.999)) return null;
  const dx = (slideIn ? (1 - ramp(t, a - 0.25, a + 0.2, (x) => x * x * (3 - 2 * x))) * 1100 : 0) - (slideOut ? ramp(t, b - 0.25, b + 0.2, (x) => x * x * (3 - 2 * x)) * 1100 : 0);
  return <AbsoluteFill style={{ opacity: o, transform: dx ? `translateX(${dx}px)` : undefined }}>{children}</AbsoluteFill>;
};
/** kamera ringan: fokus (ox,oy) dibawa ke (tx,ty) layar dengan zoom z */
const Cam: React.FC<{ z: number; ox?: number; oy?: number; tx?: number; ty?: number; children: React.ReactNode }> = ({ z, ox = 540, oy = 900, tx, ty, children }) => (
  <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, transform: `translate(${(tx ?? ox) - ox}px, ${(ty ?? oy) - oy}px) scale(${z})` }}>{children}</AbsoluteFill>
);
const breathe = (t: number, a: number, b: number, k = 0.04) => 1 + k * ramp(t, a, b, (x) => x);
/** garis kecepatan saat whip */
const Whip: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const o = win(t, at - 0.22, at + 0.28, 0.2);
  if (o <= 0.01) return null;
  return (
    <SV o={o}>
      {new Array(14).fill(0).map((_, i) => <rect key={i} x={-200 + ((i * 173) % 900)} y={300 + i * 95} width={500 + (i % 3) * 200} height={6 + (i % 2) * 4} rx={4} fill="#ffffff" opacity={0.35} />)}
    </SV>
  );
};
const Dim: React.FC<{ k: number; c?: string }> = ({ k, c = "6,4,20" }) => <AbsoluteFill style={{ background: `rgba(${c},${k})` }} />;
/** stempel SVG (persegi panjang miring + teks) */
const SStamp: React.FC<{ x: number; y: number; t: number; at: number; text: string; color?: string; size?: number }> = ({ x, y, t, at, text, color = "#ff5a4a", size = 54 }) => {
  if (t < at) return null;
  const p = ramp(t, at, at + 0.28, BACK);
  const w = text.length * size * 0.62 + 50, h = size * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(-10) scale(${1.6 - 0.6 * p})`} opacity={ramp(t, at, at + 0.12)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="rgba(20,6,10,0.82)" stroke={color} strokeWidth={8} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={size} fill={color} letterSpacing={4}>{text}</text>
    </g>
  );
};
/** tangga 3 langkah (dipakai adegan 9, 11, 12) */
const Stairs: React.FC<{ t: number; lit1: number; lit2: number; lit3: number; lock: number; lockOpen: number; ref3: number; glow3?: number; chip9?: number }> = ({ t, lit1, lit2, lit3, lock, lockOpen, ref3, glow3 = 0, chip9 = 0 }) => {
  const steps = [[150, 130, lit1, "2:219"], [410, 250, lit2, "4:43"], [670, 370, lit3, "5:90–91"]] as const;
  return (
    <SV>
      {steps.map(([sx, sh, l, ref], i) => {
        const k = ramp(t, EV.stair9 + i * 0.12, EV.stair9 + i * 0.12 + 0.4, BACK);
        const h = sh * Math.min(1, k);
        const col = l > 0.5 ? (i === 2 ? "#e9b84a" : "#7fc8a0") : "#4a4670";
        return (
          <g key={i}>
            {i === 2 && glow3 > 0.01 && <Glow x={sx + 120} y={1180 - sh - 60} r={260} o={glow3} id="g3st" c="#ffe7a3" />}
            <rect x={sx} y={1180 - h + 8} width={240} height={h} rx={14} fill={INK} />
            <rect x={sx} y={1180 - h} width={240} height={h} rx={14} fill={col} stroke={INK} strokeWidth={6} />
            <rect x={sx + 12} y={1180 - h + 10} width={216} height={14} rx={7} fill="#ffffff" opacity={0.25} />
            {k > 0.6 && <text x={sx + 120} y={1180 - h + 90} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={70} fill="#ffffff" stroke={INK} strokeWidth={3}>{i + 1}</text>}
            {k > 0.6 && (i < 2 || ref3 > 0) && <SChip x={sx + 120} y={1180 - h + 140} text={ref} bg="#fff3dc" size={26} o={i < 2 ? 1 : ref3} />}
          </g>
        );
      })}
      {/* ikon di atas anak tangga */}
      <g opacity={ramp(t, EV.stair9 + 0.3, EV.stair9 + 0.6)}>
        <Scale t={t} x={270} y={1180 - 130 - 110} s={0.24} tilt={14} labL={0} labR={0} />
      </g>
      <Rug x={530} y={1180 - 250 - 6} s={0.55} o={ramp(t, EV.stair9 + 0.4, EV.stair9 + 0.7)} glow={lit2 * 0.6} />
      <Padlock x={790} y={1180 - 370 - 6} s={0.8} open={lockOpen} o={lock} />
      {chip9 > 0.01 && <SChip x={530} y={760} text="jangan shalat saat mabuk" bg="#bff0d4" size={28} o={chip9} />}
    </SV>
  );
};

export const TimbanganKhamr: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // ---------- kemiringan timbangan per adegan ----------
  const tilt1 = -5 * ramp(t, EV.coins1, EV.coins1 + 0.5) + 17 * ramp(t, EV.stone1 + 0.3, EV.stone1 + 0.9, BACK);
  const tilt3 = 8 * ramp(t, EV.stone3 + 0.35, EV.stone3 + 0.9, BACK) - 2 * ramp(t, EV.coin3c + 0.3, EV.coin3c + 0.8) + 8 * ramp(t, EV.stone3b + 0.35, EV.stone3b + 0.9, BACK) + 2 * ramp(t, EV.lift3, EV.lift3 + 0.6);
  const shake3 = 2.5 * Math.sin(t * 40) * pulse(t, EV.label3, 0.5);
  const tilt45 = 16 + 1.5 * ramp(t, EV.place5 + 0.4, EV.place5 + 0.9, BACK) - 3 * ramp(t, EV.left5, EV.left5 + 0.4) * (1 - ramp(t, EV.right5, EV.right5 + 0.3)) + 2 * ramp(t, EV.lock5, EV.lock5 + 0.4, BACK);
  const tilt14 = 16 + 4 * ramp(t, EV.drop14, EV.drop14 + 0.5, BACK) + 3 * ramp(t, EV.tilt15, EV.tilt15 + 0.6, BACK) + 1.2 * Math.sin(t * 1.3) * 0.3;
  const coinsBase = [{ at: -1 }, { at: -1 }, { at: -1 }, { at: -1 }];
  const stonesBase = [{ at: -1, big: true }, { at: -1 }, { at: -1 }];

  // zoom adegan 4 (ke piring manfaat) lalu keluar lagi di adegan 5
  const z45 = 1 + 0.75 * ramp(t, EV.zoom4, EV.zoom4 + 1.2, (x) => x * x * (3 - 2 * x)) * (1 - ramp(t, EV.zoomOut5 - 0.1, EV.zoomOut5 + 1.0, (x) => x * x * (3 - 2 * x)));
  const [plx, ply] = panXY(540, 780, 0.8, 16, 0);
  const zp = (z45 - 1) / 0.75;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0716", overflow: "hidden" }}>
      <Audio src={staticFile("narasi.wav")} />

      {/* ===== 1 HOOK: timbangan + kendi; koin manfaat, batu dosa, stempel ===== */}
      <Layer t={t} a={0} b={S.S2} first>
        <Cam z={breathe(t, 0, S.S2, 0.07)} oy={900}>
          <Stage floor={1080} />
          <SV>
            <Scale t={t} x={540} y={740} s={0.88} tilt={tilt1} coins={[{ at: EV.coins1 }, { at: EV.coins1 + 0.15 }, { at: EV.coins1 + 0.3 }]} stones={[{ at: EV.stone1, big: true }]}
              labL={ramp(t, EV.coins1 + 0.2, EV.coins1 + 0.5)} labR={ramp(t, EV.stone1 + 0.3, EV.stone1 + 0.6)} glowL={0.6 * pulse(t, EV.coins1 + 0.4, 1)} glowR={0.7 * pulse(t, EV.stone1 + 0.5, 1)} />
            <Jug x={540} y={1250} s={1.0} glow={0.4 + 0.6 * pulse(t, EV.jugGlow, 1.2)} />
            <SStamp x={540} y={1130} t={t} at={EV.stamp1} text="HARAM" />
          </SV>
        </Cam>
      </Layer>

      {/* ===== 2 orang bertanya → jawaban turun → surat kedua ===== */}
      <Layer t={t} a={S.S2} b={S.S3}>
        <Cam z={breathe(t, S.S2, S.S3, 0.05)} oy={1000}>
          <SkyBG L="golden" hor={1150} />
          <MadinahStreet t={t} L="golden" />
          <SV>
            <SoftRays x={540} y={-40} o={ramp(t, EV.beam2, EV.beam2 + 0.6)} t={t} len={1100} />
            <MushafIcon x={540} y={lerp(420, 760, ramp(t, EV.mushaf2, EV.mushaf2 + 0.8))} s={0.95} o={ramp(t, EV.mushaf2, EV.mushaf2 + 0.4)} glow={1} t={t} />
            {[180, 360, 540, 720, 880].map((bx, i) => <Bean key={i} x={bx} y={1190} s={0.55} L="golden" t={t} seed={i * 2 + 1} hat={i % 2 ? "peci" : "turban"} pose={i === 2 ? "up" : "stand"} />)}
            {[[360, EV.q1], [720, EV.q2], [180, EV.q3], [880, EV.q4]].map(([bx, at], i) => (
              <Balloon key={i} x={bx === 880 ? 860 : bx} y={900 - (i % 2) * 30} text="?" o={ramp(t, at, at + 0.2) * (1 - ramp(t, EV.mushaf2 + 0.4, EV.mushaf2 + 0.8))} s={ramp(t, at, at + 0.3, BACK)} size={46} />
            ))}
            <SChip x={540} y={870} text="surat ke-2 · Al-Baqarah" bg="#FFE7A3" size={32} o={ramp(t, EV.chip2, EV.chip2 + 0.3)} s={0.8 + 0.2 * ramp(t, EV.chip2, EV.chip2 + 0.4, BACK)} />
          </SV>
        </Cam>
      </Layer>

      {/* ===== 3 QS 2:219 — mushaf, lalu kartu ayat + timbangan per frasa ===== */}
      <Layer t={t} a={S.S3} b={S.S4}>
        <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.card3 - 0.3, EV.card3 + 0.2) }}>
          <Cam z={breathe(t, S.S3, EV.card3, 0.08)} oy={820}>
            <AbsoluteFill style={{ background: "linear-gradient(180deg,#120c2a,#2a1d4a 60%,#3a2a4e)" }} />
            <SV>
              <SoftRays x={540} y={820} o={0.4 + 0.6 * ramp(t, EV.rays3, EV.rays3 + 0.6)} t={t} n={11} len={700} />
              <MushafIcon x={540} y={840} s={1.35} o={1} glow={0.6 + 0.4 * ramp(t, EV.rays3, EV.rays3 + 0.5)} t={t < EV.pill3 ? t : 0} />
            </SV>
          </Cam>
        </AbsoluteFill>
        {t > EV.card3 - 0.4 && (
          <AbsoluteFill style={{ opacity: ramp(t, EV.card3 - 0.3, EV.card3 + 0.2) }}>
            <Stage floor={1150} />
            <SV>
              <Scale t={t} x={540} y={870} s={0.74} tilt={tilt3 + shake3}
                coins={[{ at: EV.coin3a }, { at: EV.coin3b }, { at: EV.coin3c }]} stones={[{ at: EV.stone3, big: true }, { at: EV.stone3b }]}
                labL={ramp(t, EV.coin3a, EV.coin3a + 0.3)} labR={ramp(t, EV.stone3 + 0.3, EV.stone3 + 0.6)} heavy={ramp(t, EV.label3, EV.label3 + 0.3)}
                glowL={0.5 * pulse(t, EV.coin3c + 0.3, 1.0)} glowR={0.7 * pulse(t, EV.stone3 + 0.4, 1.0) + 0.6 * pulse(t, EV.stone3b + 0.4, 1.0)} />
              <g transform={`translate(0 ${-30 * (1 - ramp(t, EV.jug3, EV.jug3 + 0.35, BACK))})`}><Jug x={120} y={1240} s={0.75} o={ramp(t, EV.jug3, EV.jug3 + 0.2)} glow={0.7 * pulse(t, EV.jug3, 1.2)} /></g>
              <g transform={`translate(0 ${-30 * (1 - ramp(t, EV.arrows3, EV.arrows3 + 0.35, BACK))})`}><Azlam x={885} y={1240} s={0.68} t={t} o={ramp(t, EV.arrows3, EV.arrows3 + 0.2)} spin={pulse(t, EV.arrows3, 1.6)} /></g>
              {[0, 1, 2].map((i) => {
                const at = [EV.coin3a, EV.coin3b, EV.coin3c][i] + 0.45;
                const [px, py] = panXY(540, 870, 0.74, tilt3, 0);
                return <Glint key={i} x={px - 50 + i * 50} y={py - 60} r={18} o={pulse(t, at, 0.5)} />;
              })}
            </SV>
          </AbsoluteFill>
        )}
        <Title t={t} a={S.S3} b={EV.card3 - 0.05} top={300} text="Dalam surat *Al-Baqarah*|ayat 219" size={72} />
        <Pill t={t} a={EV.pill3} b={EV.card3 - 0.05} top={1150} size={34}>QS. Al-Baqarah: 219</Pill>
        <AyatCard t={t} a={EV.card3} b={S.S4 - 0.05} hiAt={K.dosa3} label="FIRMAN ALLAH · QS AL-BAQARAH: 219" arSize={40} trSize={28} top={290}
          ar={[{ t: "يَسْأَلُونَكَ عَنِ " }, { t: "الْخَمْرِ", hi: "red", at: K.khamr3 }, { t: " وَ" }, { t: "الْمَيْسِرِ", hi: "red", at: K.judi }, { t: " قُلْ فِيهِمَا " }, { t: "إِثْمٌ كَبِيرٌ", hi: "red", at: K.dosa3 },
            { t: " وَ" }, { t: "مَنَافِعُ", hi: "gold", at: K.manfaat3 }, { t: " لِلنَّاسِ وَإِثْمُهُمَا " }, { t: "أَكْبَرُ", hi: "red", at: K.lebih3 }, { t: " مِن نَّفْعِهِمَا" }]}
          tr={[{ t: "\"Mereka bertanya kepadamu tentang " }, { t: "khamr", hi: "red", at: K.khamr3 }, { t: " dan " }, { t: "judi.", hi: "red", at: K.judi }, { t: " Katakanlah: pada keduanya terdapat " },
            { t: "dosa besar", hi: "red", at: K.dosa3 }, { t: " dan " }, { t: "beberapa manfaat", hi: "gold", at: K.beberapa }, { t: " bagi manusia. Tetapi dosanya " }, { t: "lebih besar", hi: "red", at: K.lebih3 }, { t: " daripada manfaatnya.\"" }]} />
      </Layer>

      {/* ===== 4–5 perhatikan (zoom ke piring manfaat) → timbangan utuh, sisi mana lebih berat ===== */}
      <Layer t={t} a={S.S4} b={S.S6} slideOut>
        <Cam z={z45} ox={plx} oy={ply} tx={lerp(plx, 540, zp)} ty={lerp(ply, 960, zp)}>
          <Stage floor={1080} />
          <SV>
            <Scale t={t} x={540} y={780} s={0.8} tilt={tilt45}
              coins={[...coinsBase.slice(0, 3), { at: EV.place5 }]} stones={[...stonesBase.slice(0, 2), { at: EV.place5 + 0.1 }]}
              labL={1} labR={1} outline={ramp(t, EV.glow5, EV.glow5 + 0.4) * (1 - ramp(t, EV.dial5 + 0.8, EV.dial5 + 1.4)) + 0.3 * pulse(t, EV.place5 + 0.4, 0.8)}
              dial={ramp(t, EV.dial5, EV.dial5 + 0.3)} dialV={lerp(-1, 0.85, ramp(t, EV.dial5 + 0.2, EV.lock5 + 0.3, (x) => x)) + 0.15 * Math.sin(t * 9) * (1 - ramp(t, EV.lock5, EV.lock5 + 0.5))}
              spotL={win(t, EV.left5, EV.right5 + 0.15, 0.15)} spotR={ramp(t, EV.right5, EV.right5 + 0.2)} heavy={ramp(t, EV.lock5, EV.lock5 + 0.3)}
              glowL={0.7 * ramp(t, EV.glint4 - 0.2, EV.glint4 + 0.3) * (1 - ramp(t, EV.zoomOut5, EV.zoomOut5 + 0.6))} />
            {[0, 1, 2, 3, 4].map((i) => <Glint key={i} x={plx - 70 + i * 35} y={ply - 70 - (i % 2) * 30} r={14} o={pulse(t, EV.glint4 + i * 0.12, 0.7)} />)}
          </SV>
        </Cam>
        {/* lensa + balon "tidak dikatakan" (di layar, tidak ikut zoom) */}
        <SV>
          {(() => {
            const o = ramp(t, EV.lens4, EV.lens4 + 0.4) * (1 - ramp(t, EV.zoomOut5 - 0.2, EV.zoomOut5 + 0.2));
            if (o <= 0.01) return null;
            const lx = lerp(900, 620, ramp(t, EV.lens4, EV.lens4 + 0.8)), ly = 980 + 10 * Math.sin(t * 2);
            return (
              <g opacity={o}>
                <line x1={lx + 80} y1={ly + 80} x2={lx + 150} y2={ly + 150} stroke={INK} strokeWidth={30} strokeLinecap="round" />
                <line x1={lx + 80} y1={ly + 80} x2={lx + 150} y2={ly + 150} stroke="#7a4a2a" strokeWidth={18} strokeLinecap="round" />
                <circle cx={lx} cy={ly} r={110} fill="#cfeaff" opacity={0.18} stroke={INK} strokeWidth={12} />
                <circle cx={lx} cy={ly} r={110} fill="none" stroke="#c9a24a" strokeWidth={6} />
              </g>
            );
          })()}
          {(() => {
            const o = ramp(t, EV.ghost4, EV.ghost4 + 0.35) * (1 - ramp(t, EV.zoomOut5 - 0.2, EV.zoomOut5 + 0.2));
            if (o <= 0.01) return null;
            const st = ramp(t, EV.strike4, EV.strike4 + 0.35);
            return (
              <g opacity={o}>
                <g opacity={0.85}><Balloon x={540} y={700} text="tidak ada kebaikan sama sekali" o={1} size={40} s={0.95 + 0.05 * ramp(t, EV.ghost4, EV.ghost4 + 0.4, BACK)} /></g>
                <line x1={200} y1={714} x2={200 + 680 * st} y2={686} stroke="#ff5a4a" strokeWidth={10} strokeLinecap="round" />
              </g>
            );
          })()}
          <SChip x={540} y={1180} text="tidak nol" bg={GOODC} size={40} o={ramp(t, EV.chip4, EV.chip4 + 0.25) * (1 - ramp(t, EV.zoomOut5 - 0.2, EV.zoomOut5 + 0.1))} s={0.7 + 0.3 * ramp(t, EV.chip4, EV.chip4 + 0.4, BACK)} />
        </SV>
      </Layer>
      <Whip t={t} at={S.S6} />

      {/* ===== 6 hari ini? kota modern malam, timbangan yang sama jatuh di jalan ===== */}
      <Layer t={t} a={S.S6} b={S.S7} slideIn>
        <Cam z={breathe(t, S.S6, S.S7, 0.05)} oy={960}>
          <SkyBG L="night" hor={1180} />
          <CityNight t={t} />
          <SV>
            <g opacity={t < EV.drop6 ? 0 : 1} transform={`translate(0 ${-900 * (1 - ramp(t, EV.drop6, EV.drop6 + 0.5, (x) => x * x)) + 10 * Math.sin((t - EV.drop6 - 0.5) * 18) * pulse(t, EV.drop6 + 0.5, 0.5)})`}>
              <Scale t={t} x={540} y={860} s={0.72} tilt={16} coins={[{ at: -1 }, { at: -1 }, { at: -1 }]} stones={[{ at: -1, big: true }, { at: -1 }, { at: -1 }]} labL={1} labR={1} L="night" />
            </g>
            <SChip x={540} y={640} text="HARI INI" bg="#9fdcff" size={44} o={ramp(t, EV.chip6, EV.chip6 + 0.25)} s={0.7 + 0.3 * ramp(t, EV.chip6, EV.chip6 + 0.4, BACK) + 0.06 * pulse(t, EV.q6, 0.6)} />
          </SV>
        </Cam>
      </Layer>

      {/* ===== 7 studi 2018: tahun → jurnal → globe → labu → grafik → nol ===== */}
      <Layer t={t} a={S.S7} b={S.S8}>
        <Cam z={breathe(t, S.S7, S.S8, 0.04)}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg,#0e1a3a,#1d3260 60%,#284878)" }} />
          <SV>
            {new Array(18).fill(0).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={620 + ((i * 131) % 700)} r={3 + (i % 3)} fill="#9fdcff" opacity={0.25} />)}
            {/* 2018 */}
            {(() => {
              const o = ramp(t, EV.year7, EV.year7 + 0.25) * (1 - ramp(t, EV.paper7, EV.paper7 + 0.3));
              return o > 0.01 ? <text x={540} y={920} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={220 * (0.8 + 0.2 * ramp(t, EV.year7, EV.year7 + 0.4, BACK))} fill="#FFE7A3" stroke={INK} strokeWidth={10} paintOrder="stroke" opacity={o}>2018</text> : null;
            })()}
            {/* jurnal */}
            {(() => {
              const o = ramp(t, EV.paper7, EV.paper7 + 0.25) * (1 - ramp(t, EV.globe7, EV.globe7 + 0.3));
              if (o <= 0.01) return null;
              const fx = lerp(1300, 540, ramp(t, EV.paper7, EV.paper7 + 0.5, BACK));
              return (
                <g opacity={o} transform={`translate(${fx} 880) rotate(${-6 + 6 * ramp(t, EV.paper7, EV.paper7 + 0.6)})`}>
                  <rect x={-220} y={-270} width={440} height={540} rx={18} fill={INK} transform="translate(8 10)" />
                  <rect x={-220} y={-270} width={440} height={540} rx={18} fill="#fffaf0" stroke={INK} strokeWidth={6} />
                  <rect x={-220} y={-270} width={440} height={90} rx={18} fill="#c0392b" />
                  <text x={0} y={-212} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={38} fill="#fff">STUDI GLOBAL</text>
                  <text x={0} y={-130} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={32} fill="#2a2040">The Lancet · 2018</text>
                  {new Array(8).fill(0).map((_, i) => <rect key={i} x={-180} y={-90 + i * 40} width={i % 3 === 2 ? 220 : 360} height={14} rx={7} fill="#d8cfc0" />)}
                  <text x={0} y={250} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={28} fill="#c0392b">alkohol · 195 negara</text>
                </g>
              );
            })()}
            {/* globe */}
            <Globe x={540} y={880} r={230 * ramp(t, EV.globe7, EV.globe7 + 0.4, BACK)} t={t} at={EV.globe7 + 0.2} o={ramp(t, EV.globe7, EV.globe7 + 0.2) * (1 - ramp(t, EV.flask7, EV.flask7 + 0.3))} />
            <SChip x={540} y={1170} text="195 negara" bg="#FFE7A3" size={36} o={ramp(t, EV.globe7 + 0.4, EV.globe7 + 0.6) * (1 - ramp(t, EV.flask7, EV.flask7 + 0.3))} />
            {/* labu */}
            <g transform={`translate(0 ${40 * (1 - ramp(t, EV.flask7, EV.flask7 + 0.4, BACK))})`}>
              <Flask x={540} y={1150} s={1.5} t={t} o={ramp(t, EV.flask7, EV.flask7 + 0.25) * (1 - ramp(t, EV.graph7, EV.graph7 + 0.3))} />
            </g>
            {/* grafik */}
            <RiskGraph x={540} y={880} t={t} a={EV.graph7} draw={ramp(t, EV.curve7, EV.curve7 + 1.2, (x) => x)} safe={ramp(t, EV.safe7, EV.safe7 + 0.3)} zero={EV.zero7} o={ramp(t, EV.graph7, EV.graph7 + 0.3)} />
            {(() => {
              const o = ramp(t, EV.zero7, EV.zero7 + 0.2);
              if (o <= 0.01) return null;
              const p = ramp(t, EV.zero7, EV.zero7 + 0.4, BACK);
              return (
                <g opacity={o} transform={`translate(820 640) scale(${0.5 + 0.5 * p})`}>
                  <circle cx={0} cy={0} r={92} fill={GOODC} stroke={INK} strokeWidth={8} />
                  <text x={0} y={52} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={150} fill="#0e2a1a">0</text>
                </g>
              );
            })()}
          </SV>
        </Cam>
        <Title t={t} a={S.S7} b={EV.graph7 - 0.05} top={300} text="Tahun *2018*, sebuah studi global|raksasa meneliti *alkohol*." size={58} />
        <Title t={t} a={EV.graph7 - 0.05} b={S.S8 - 0.05} top={300} text="Kesimpulannya: tingkat minum|yang paling aman adalah *nol*." size={58} hi={GOODC} />
        <Pill t={t} a={EV.graph7 + 0.2} b={EV.who23 - 0.05} top={1150} size={26}>sedikit manfaat untuk jantung, risiko lainnya lebih besar</Pill>
        <Pill t={t} a={EV.who23} b={S.S8 - 0.05} top={1150} size={28}>WHO 2023: tidak ada tingkat yang aman</Pill>
      </Layer>

      {/* ===== 8 WHO: laporan → 2,6 juta → jam pasir → 1 dari 20 ===== */}
      <Layer t={t} a={S.S8} b={S.S9}>
        <Cam z={breathe(t, S.S8, S.S9, 0.04)}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg,#1a1030,#3a1d3e 60%,#4a2440)" }} />
          <SV>
            {(() => {
              const o = ramp(t, EV.report8, EV.report8 + 0.25) * (1 - ramp(t, EV.glass8 - 0.2, EV.glass8 + 0.1));
              if (o <= 0.01) return null;
              const p = ramp(t, EV.report8, EV.report8 + 0.45, BACK), m = ramp(t, EV.count8, EV.count8 + 0.5);
              return (
                <g opacity={o} transform={`translate(540 ${880 + 120 * m}) scale(${(0.7 + 0.3 * p) * (1 - 0.35 * m)})`}>
                  <rect x={-200} y={-250} width={400} height={500} rx={20} fill={INK} transform="translate(8 10)" />
                  <rect x={-200} y={-250} width={400} height={500} rx={20} fill="#f4f8ff" stroke={INK} strokeWidth={6} />
                  <rect x={-90} y={-280} width={180} height={56} rx={14} fill="#8a9aaa" stroke={INK} strokeWidth={5} />
                  <text x={0} y={-150} textAnchor="middle" fontFamily={FREDOKA} fontWeight={700} fontSize={46} fill="#1f5fa8">WHO · 2024</text>
                  <text x={0} y={-100} textAnchor="middle" fontFamily={FREDOKA} fontWeight={600} fontSize={28} fill="#3a3a5a">laporan alkohol & kesehatan</text>
                  {new Array(6).fill(0).map((_, i) => <rect key={i} x={-160} y={-50 + i * 44} width={i % 2 ? 230 : 320} height={16} rx={8} fill="#cfd8e6" />)}
                </g>
              );
            })()}
            {/* jam pasir */}
            {(() => {
              const o = ramp(t, EV.glass8, EV.glass8 + 0.25) * (1 - ramp(t, EV.grid8, EV.grid8 + 0.3));
              if (o <= 0.01) return null;
              const fl = ramp(t, EV.glass8 + 0.2, EV.glass8 + 0.7, BACK) * 180;
              return (
                <g opacity={o} transform={`translate(540 1000) rotate(${fl})`}>
                  <path d="M-80,-120 L80,-120 L80,-108 C80,-50 10,-20 10,0 C10,20 80,50 80,108 L80,120 L-80,120 L-80,108 C-80,50 -10,20 -10,0 C-10,-20 -80,-50 -80,-108 Z" fill="#e8f6ff" stroke={INK} strokeWidth={7} opacity={0.95} />
                  <path d={`M-60,${-100 + 60 * ramp(t, EV.glass8 + 0.7, EV.grid8, (x) => x)} L60,${-100 + 60 * ramp(t, EV.glass8 + 0.7, EV.grid8, (x) => x)} C40,-40 10,-20 0,-4 C-10,-20 -40,-40 -60,-100 Z`} fill="#f2c14e" />
                  <path d="M-62,108 C-40,80 40,80 62,108 Z" fill="#f2c14e" />
                  <rect x={-96} y={-132} width={192} height={22} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={5} />
                  <rect x={-96} y={110} width={192} height={22} rx={8} fill="#8a5a34" stroke={INK} strokeWidth={5} />
                </g>
              );
            })()}
          </SV>
          <BeanGrid t={t} at={EV.grid8} gray={EV.gray8} x0={260} y0={850} />
          <SV><SChip x={680} y={965} text="1" bg="#ff8a7a" size={40} o={ramp(t, EV.gray8 + 0.2, EV.gray8 + 0.4)} s={0.6 + 0.4 * ramp(t, EV.gray8 + 0.2, EV.gray8 + 0.6, BACK)} /></SV>
        </Cam>
        <Title t={t} a={S.S8} b={EV.count8 - 0.05} top={300} text="Dan *Organisasi Kesehatan*|*Dunia* mencatat..." size={64} hi="#9fdcff" />
        <Counter t={t} a={EV.count8} b={EV.grid8 - 0.05} from={0} to={2600000} dur={1.0} top={330} label="kematian *setiap tahun*|karena alkohol" />
        <Title t={t} a={EV.grid8 - 0.05} b={S.S9 - 0.05} top={300} text="Hampir *1 dari 20*|kematian." size={76} hi="#ff8a7a" />
        <Pill t={t} a={EV.pill8} b={S.S9 - 0.05} top={1330 - 120} size={26}>WHO 2024 · data 2019: 4,7% dari semua kematian</Pill>
      </Layer>

      {/* ===== 9 bertahap: bulan "dalam semalam" dicoret → tangga 3 langkah ===== */}
      <Layer t={t} a={S.S9} b={S.S10}>
        <Cam z={breathe(t, S.S9, S.S10, 0.04)}>
          <SkyBG L="night" hor={1180} />
          <SV>
            <path d="M-20,1180 L1100,1180 L1100,1920 L-20,1920 Z" fill="#1e1a3a" stroke={INK} strokeWidth={6} />
          </SV>
          <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.stair9 - 0.3, EV.stair9 + 0.1) }}>
            <SV>
              <Crescent x={540} y={760} r={110} o={ramp(t, EV.moon9, EV.moon9 + 0.4)} />
              <Jug x={540} y={1170} s={0.8} L="night" glow={0.5} />
              <SChip x={540} y={960} text="dalam semalam" bg="#d6b8ff" size={40} o={ramp(t, EV.moon9 + 0.3, EV.moon9 + 0.5)} />
              <line x1={370} y1={968} x2={370 + 340 * ramp(t, EV.strike9, EV.strike9 + 0.3)} y2={952} stroke="#ff5a4a" strokeWidth={10} strokeLinecap="round" opacity={ramp(t, EV.strike9, EV.strike9 + 0.05)} />
            </SV>
          </AbsoluteFill>
          {t > EV.stair9 - 0.3 && (
            <AbsoluteFill style={{ opacity: ramp(t, EV.stair9 - 0.3, EV.stair9 + 0.1) }}>
              <Stairs t={t} lit1={ramp(t, EV.step1, EV.step1 + 0.2)} lit2={ramp(t, EV.step2, EV.step2 + 0.2)} lit3={0} lock={0.45 * ramp(t, EV.lock9, EV.lock9 + 0.4)} lockOpen={1} ref3={0}
                chip9={ramp(t, EV.chip9, EV.chip9 + 0.3)} />
            </AbsoluteFill>
          )}
        </Cam>
        <Title t={t} a={S.S9} b={EV.stair9 - 0.05} top={300} text="Tapi khamr *tidak dilarang*|dalam semalam." size={66} />
        <Title t={t} a={EV.stair9 - 0.05} b={EV.step2 - 0.05} top={300} text="*Pertama*, timbangan itu." size={68} />
        <Title t={t} a={EV.step2 - 0.05} b={S.S10 - 0.05} top={300} text="Lalu: jangan mendekati|*shalat* dalam keadaan mabuk." size={60} hi={GOODC} />
      </Layer>

      {/* ===== 10 QS 4:43: mushaf → kartu ayat + masjid; satu sosok berhenti, menunggu sampai sadar ===== */}
      <Layer t={t} a={S.S10} b={S.S11}>
        <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.card10 - 0.3, EV.card10 + 0.2) }}>
          <Cam z={breathe(t, S.S10, EV.card10, 0.08)} oy={820}>
            <AbsoluteFill style={{ background: "linear-gradient(180deg,#0c1a2a,#1a3a4a 60%,#24484e)" }} />
            <SV>
              <SoftRays x={540} y={820} o={0.7} t={t} n={11} len={700} />
              <MushafIcon x={540} y={840} s={1.35} o={1} glow={1} t={t < EV.pill10 ? t : 0} />
            </SV>
          </Cam>
        </AbsoluteFill>
        {t > EV.card10 - 0.4 && (
          <AbsoluteFill style={{ opacity: ramp(t, EV.card10 - 0.3, EV.card10 + 0.2) }}>
            <SkyBG L="golden" hor={1180} />
            <SV>
              <path d="M-20,1180 L1100,1180 L1100,1920 L-20,1920 Z" fill="#c9a06a" stroke={INK} strokeWidth={6} />
              <MosqueFront x={690} y={1180} s={0.78} t={t} />
              <Dome x={690} y={1180 - 0.78 * 350 + 4} r={78} L="golden" />
              {(() => {
                const bx = t < EV.enter10 ? lerp(110, 370, ramp(t, EV.walk10, EV.stop10, (x) => x)) : lerp(370, 640, ramp(t, EV.enter10, EV.enter10 + 1.0, (x) => x));
                const walking = (t > EV.walk10 && t < EV.stop10) || t > EV.enter10;
                return <Bean x={bx} y={1190} s={0.62} L="golden" t={t} seed={9} hat="peci" robe="#5a7ab8" pose={walking ? "walk" : "stand"} o={1 - ramp(t, EV.enter10 + 0.7, EV.enter10 + 1.0)} />;
              })()}
              <SChip x={370} y={860} text="berhenti dulu" bg="#FFE7A3" size={30} o={ramp(t, EV.stop10, EV.stop10 + 0.3) * (1 - ramp(t, EV.clock10 - 0.2, EV.clock10))} />
              <Clock x={370} y={840} r={62} spin={t * 1.2 + 10 * ramp(t, EV.spin10, EV.spin10 + 1.2, (x) => x)} o={ramp(t, EV.clock10, EV.clock10 + 0.3) * (1 - ramp(t, EV.enter10 + 0.2, EV.enter10 + 0.5))} />
              <SChip x={370} y={740} text="sudah mengerti" bg={GOODC} size={30} o={ramp(t, EV.spin10 + 1.0, EV.spin10 + 1.3) * (1 - ramp(t, EV.enter10 + 0.6, EV.enter10 + 0.9))} />
            </SV>
          </AbsoluteFill>
        )}
        <Title t={t} a={S.S10} b={EV.card10 - 0.05} top={300} text="Dalam surat *An-Nisa*|ayat 43" size={72} />
        <Pill t={t} a={EV.pill10} b={EV.card10 - 0.05} top={1150} size={34}>QS. An-Nisa: 43</Pill>
        <AyatCard t={t} a={EV.card10} b={S.S11 - 0.05} hiAt={K.shalat10} label="FIRMAN ALLAH · QS AN-NISA: 43" arSize={44} trSize={30} top={290}
          ar={[{ t: "لَا تَقْرَبُوا " }, { t: "الصَّلَاةَ", hi: "gold", at: K.shalat10 }, { t: " وَأَنتُمْ " }, { t: "سُكَارَىٰ", hi: "red", at: K.mabuk10 }, { t: " حَتَّىٰ " }, { t: "تَعْلَمُوا مَا تَقُولُونَ", hi: "gold", at: K.mengerti }]}
          tr={[{ t: "\"Janganlah kamu mendekati " }, { t: "shalat,", hi: "gold", at: K.shalat10 }, { t: " sedang kamu dalam keadaan " }, { t: "mabuk,", hi: "red", at: K.mabuk10 }, { t: " sampai kamu " }, { t: "mengerti apa yang kamu ucapkan.", hi: "gold", at: K.mengerti }, { t: "\"" }]} />
      </Layer>

      {/* ===== 11 kata terakhir: tangga langkah 3 → dinding khamr menghalangi tasbih & sajadah ===== */}
      <Layer t={t} a={S.S11} b={S.S12}>
        <Cam z={breathe(t, S.S11, S.S12, 0.05)}>
          <SkyBG L="night" hor={1180} />
          <SV><path d="M-20,1180 L1100,1180 L1100,1920 L-20,1920 Z" fill="#1e1a3a" stroke={INK} strokeWidth={6} /></SV>
          <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.jug11 - 0.3, EV.jug11 + 0.1) }}>
            <Stairs t={t} lit1={1} lit2={1} lit3={ramp(t, EV.step3, EV.step3 + 0.3)} lock={0.45 + 0.55 * ramp(t, EV.step3, EV.step3 + 0.3)} lockOpen={1} ref3={ramp(t, EV.step3, EV.step3 + 0.3)}
              glow3={ramp(t, EV.step3, EV.step3 + 0.4)} />
            <SV><SChip x={790} y={680} text="kata terakhir" bg="#FFE7A3" size={34} o={ramp(t, EV.step3 + 0.1, EV.step3 + 0.4)} /></SV>
          </AbsoluteFill>
          {t > EV.jug11 - 0.3 && (
            <AbsoluteFill style={{ opacity: ramp(t, EV.jug11 - 0.3, EV.jug11 + 0.1) }}>
              <SV>
                <Bean x={190} y={1190} s={0.62} L="night" t={t} seed={9} hat="peci" robe="#5a7ab8" pose="point" />
                <Tasbih x={800} y={830} s={0.95} t={t} glow={ramp(t, EV.tasbih11, EV.tasbih11 + 0.4)} />
                <Rug x={800} y={1180} s={0.7} glow={ramp(t, EV.rug11, EV.rug11 + 0.4)} />
                <Jug x={500} y={1185} s={0.6} L="night" o={1 - ramp(t, EV.wall11 + 0.4, EV.wall11 + 0.7)} glow={0.6 * pulse(t, EV.jug11 + 0.1, 1)} />
                <BrickWall x={500} y={1185} w={220} h={420} p={ramp(t, EV.wall11, EV.wall11 + 0.6, (x) => 1 - Math.pow(1 - x, 3))} />
                <SChip x={800} y={680} text="mengingat Allah" bg="#FFE7A3" size={30} o={ramp(t, EV.tasbih11 + 0.1, EV.tasbih11 + 0.4)} />
                <SChip x={800} y={1230} text="shalat" bg={GOODC} size={30} o={ramp(t, EV.rug11 + 0.1, EV.rug11 + 0.4)} />
              </SV>
            </AbsoluteFill>
          )}
        </Cam>
        <Title t={t} a={S.S11} b={EV.jug11 - 0.05} top={300} text="Lalu, *kata terakhir*..." size={72} />
        <Title t={t} a={EV.jug11 - 0.05} b={S.S12 - 0.05} top={300} text="khamr *menghalangimu*|dari mengingat Allah|dan dari shalat." size={62} hi="#d6b8ff" />
      </Layer>

      {/* ===== 12 QS 5:91: mushaf → kartu ayat + tangga; gembok langkah 3 menutup ===== */}
      <Layer t={t} a={S.S12} b={S.S13}>
        <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.card12 - 0.3, EV.card12 + 0.2) }}>
          <Cam z={breathe(t, S.S12, EV.card12, 0.08)} oy={820}>
            <AbsoluteFill style={{ background: "linear-gradient(180deg,#1a0c2a,#3a1d4a 60%,#4a2a4e)" }} />
            <SV>
              <SoftRays x={540} y={820} o={0.7} t={t} n={11} len={700} />
              <MushafIcon x={540} y={840} s={1.35} o={1} glow={1} t={t < EV.pill12 ? t : 0} />
            </SV>
          </Cam>
        </AbsoluteFill>
        {t > EV.card12 - 0.4 && (
          <AbsoluteFill style={{ opacity: ramp(t, EV.card12 - 0.3, EV.card12 + 0.2) }}>
            <SkyBG L="night" hor={1180} />
            <SV><path d="M-20,1180 L1100,1180 L1100,1920 L-20,1920 Z" fill="#1e1a3a" stroke={INK} strokeWidth={6} /></SV>
            <Stairs t={t} lit1={1} lit2={1} lit3={1} lock={1} lockOpen={1 - ramp(t, EV.lock12, EV.lock12 + 0.25, BACK)} ref3={1} glow3={0.5 + 0.5 * pulse(t, EV.lock12 + 0.2, 1.2)} />
            <SV><SStamp x={790} y={1000} t={t} at={EV.chip12} text="HARAM" size={44} /></SV>
          </AbsoluteFill>
        )}
        <Title t={t} a={S.S12} b={EV.card12 - 0.05} top={300} text="Dalam surat *Al-Ma'idah*|ayat 91" size={72} />
        <Pill t={t} a={EV.pill12} b={EV.card12 - 0.05} top={1150} size={34}>QS. Al-Ma'idah: 90–91</Pill>
        <AyatCard t={t} a={EV.card12} b={S.S13 - 0.05} hiAt={K.mengingat12} label="FIRMAN ALLAH · QS AL-MA'IDAH: 91" arSize={44} trSize={30} top={290}
          ar={[{ t: "وَيَصُدَّكُمْ عَن " }, { t: "ذِكْرِ اللَّهِ", hi: "gold", at: K.mengingat12 }, { t: " وَعَنِ " }, { t: "الصَّلَاةِ", hi: "gold", at: K.shalat12 }, { t: " " }, { t: "فَهَلْ أَنتُم مُّنتَهُونَ", hi: "gold", at: K.tidakkah }]}
          tr={[{ t: "\"...dan menghalangi kamu dari " }, { t: "mengingat Allah", hi: "gold", at: K.mengingat12 }, { t: " dan dari " }, { t: "shalat.", hi: "gold", at: K.shalat12 }, { t: " " }, { t: "Maka, tidakkah kamu mau berhenti?", hi: "gold", at: K.tidakkah }, { t: "\"" }]} />
      </Layer>

      {/* ===== 13 para sahabat: "Kami berhenti!" → kendi ditumpahkan → mengalir di gang Madinah ===== */}
      <Layer t={t} a={S.S13} b={S.S14 + 0.3}>
        <AbsoluteFill style={{ opacity: 1 - ramp(t, EV.map13 - 0.2, EV.map13 + 0.3) }}>
          <Cam z={breathe(t, S.S13, EV.map13, 0.06)} oy={1150}>
            <SkyBG L="golden" hor={1150} />
            <MadinahStreet t={t} L="golden" />
            <SV>
              {[200, 360, 540, 720, 880].map((bx, i) => <Bean key={i} x={bx} y={1175} s={0.52} L="golden" t={t} seed={i * 3 + 2} hat={i % 2 ? "turban" : "peci"} pose={[EV.b1, EV.b2, EV.b3, EV.b4].some((a) => t > a && t < a + 0.8) && i % 2 ? "up" : "stand"} />)}
              <Balloon x={330} y={880} text="Kami berhenti!" o={ramp(t, EV.b1, EV.b1 + 0.2) * (1 - ramp(t, EV.jars13 - 0.2, EV.jars13 + 0.3))} s={ramp(t, EV.b1, EV.b1 + 0.3, BACK)} size={40} />
              <Balloon x={720} y={800} text="Kami berhenti!" o={ramp(t, EV.b2, EV.b2 + 0.2) * (1 - ramp(t, EV.jars13 - 0.2, EV.jars13 + 0.3))} s={ramp(t, EV.b2, EV.b2 + 0.3, BACK)} size={40} flip />
              <Balloon x={300} y={700} text="Kami berhenti!" o={ramp(t, EV.b3, EV.b3 + 0.2) * (1 - ramp(t, EV.jars13 - 0.2, EV.jars13 + 0.3))} s={0.85 * ramp(t, EV.b3, EV.b3 + 0.3, BACK)} size={32} />
              <Balloon x={700} y={620} text="Kami berhenti!" o={ramp(t, EV.b4, EV.b4 + 0.2) * (1 - ramp(t, EV.jars13 - 0.2, EV.jars13 + 0.3))} s={0.85 * ramp(t, EV.b4, EV.b4 + 0.3, BACK)} size={32} flip />
              {/* aliran ungu di jalan */}
              {(() => {
                const p = ramp(t, EV.flow13, EV.flow13 + 1.0, (x) => x);
                return p > 0 ? <path d="M160,1262 C320,1290 480,1250 640,1280 C760,1300 880,1270 1100,1300" stroke={WINE} strokeWidth={30} fill="none" strokeLinecap="round" strokeDasharray={1100} strokeDashoffset={1100 * (1 - p)} opacity={0.9} /> : null;
              })()}
              {[220, 420, 640, 840].map((jx, i) => {
                const at = [EV.tip1, EV.tip2, EV.tip3, EV.tip4][i];
                const tip = 85 * ramp(t, at, at + 0.3, (x) => x * x);
                return (
                  <g key={i} transform={`translate(0 ${-24 * (1 - ramp(t, EV.jars13 + i * 0.08, EV.jars13 + i * 0.08 + 0.3, BACK))})`}>
                    <Jug x={jx} y={1262} s={0.5} tip={tip} o={ramp(t, EV.jars13 + i * 0.08, EV.jars13 + i * 0.08 + 0.15) * (1 - ramp(t, at + 0.28, at + 0.34))} label={i === 1} />
                    <Shards x={jx + 30} y={1262} s={0.8} t={t} at={at + 0.3} />
                  </g>
                );
              })}
            </SV>
          </Cam>
        </AbsoluteFill>
        {t > EV.map13 - 0.3 && (
          <AbsoluteFill style={{ opacity: ramp(t, EV.map13 - 0.2, EV.map13 + 0.3) }}>
            <Cam z={1.08 - 0.08 * ramp(t, EV.map13, S.S14 + 0.3, (x) => x)} oy={960}>
              <AbsoluteFill style={{ background: "#c9a06a" }} />
              <AlleyMap t={t} at={EV.map13} />
            </Cam>
          </AbsoluteFill>
        )}
        <Title t={t} a={S.S13} b={EV.jars13 - 0.05} top={300} text={"Para sahabat langsung menjawab:|*\"Kami berhenti, kami berhenti.\"*"} size={56} hi={GOODC} />
        <Title t={t} a={EV.jars13 - 0.05} b={S.S14 - 0.05} top={300} text="Hari itu, khamr *ditumpahkan*|sampai mengalir di|jalan-jalan Madinah." size={58} hi="#d6b8ff" />
        <Pill t={t} a={EV.b1} b={EV.map13 - 0.1} top={540} size={26}>HR Abu Dawud 3670 · HR Bukhari 2464</Pill>
      </Layer>

      {/* ===== 14–16 payoff: timbangan kembali, tirai, dua sisi, 1.400 tahun, agar kamu berpikir ===== */}
      <Layer t={t} a={S.S14 + 0.1} b={S.S17}>
        <Cam z={breathe(t, S.S14, S.S16, 0.06) * (1 - 0.05 * ramp(t, S.S16, S.S17, (x) => x))} oy={900}>
          <Stage floor={1080} />
          <SV>
            <Scale t={t} x={540} y={780} s={0.8} tilt={tilt14} coins={[{ at: -1 }, { at: -1 }, { at: -1 }, { at: -1 }]} stones={[{ at: -1, big: true }, { at: -1 }, { at: -1 }]}
              labL={1} labR={1} glowL={0.8 * ramp(t, EV.glowL14, EV.glowL14 + 0.3) * (1 - ramp(t, EV.stamp14, EV.stamp14 + 0.4)) + 0.5 * pulse(t, EV.spotL14, 1)}
              glowR={0.6 * pulse(t, EV.drop14, 1.2) + 0.5 * ramp(t, EV.tilt15, EV.tilt15 + 0.5)} spotL={win(t, EV.spotL14, EV.drop14 + 0.6, 0.2)} spotR={win(t, EV.spotR14, S.S15 + 0.4, 0.2)}
              heavy={ramp(t, EV.drop14, EV.drop14 + 0.3) * (1 - ramp(t, EV.data1 - 0.2, EV.data1))} />
            {[0, 1, 2, 3].map((i) => {
              const [px, py] = panXY(540, 780, 0.8, tilt14, 0);
              return <Glint key={i} x={px - 60 + i * 40} y={py - 70 - (i % 2) * 24} r={16} o={pulse(t, EV.glowL14 + 0.2 + i * 0.12, 0.6)} />;
            })}
            <Jug x={540} y={1180} s={0.62} glow={0.4} />
            <SStamp x={540} y={1100} t={t} at={EV.stamp14} text="HARAM" size={46} />
            {/* angka-angka mendarat di piring dosa */}
            {[["2,6 juta/tahun", EV.data1], ["aman = 0", EV.data2], ["1 dari 20", EV.data3]].map(([txt, at], i) => {
              const a = at as number;
              if (t < a) return null;
              const [px, py] = panXY(540, 780, 0.8, tilt14, 1);
              const p = ramp(t, a, a + 0.45, (x) => x * x);
              const x = lerp(540, px, p), y = lerp(560, py - 90 - i * 46, p);
              return <SChip key={i} x={x} y={y} text={txt as string} bg="#ffb4a8" size={26} />;
            })}
          </SV>
          <Curtains close={ramp(t, EV.close14, EV.close14 + 0.3) * (1 - ramp(t, EV.open14, EV.open14 + 0.6, (x) => x * x * (3 - 2 * x)))} t={t} />
        </Cam>
        <Timeline t={t} a={EV.tl15} b={S.S16 - 0.05} y={600} x0={150} x1={880} draw={ramp(t, EV.tl15, EV.tl15 + 0.8)}
          pts={[{ x: 190, label: "±625 M", at: EV.tl15 + 0.05 }, { x: 840, label: "hari ini", at: EV.tlNow15, col: "#9fdcff", big: true }]}
          span={{ x0: 190, x1: 840, at: EV.tl15 + 0.3, text: "" }} />
        <Dim k={0.45 * ramp(t, S.S16, EV.card16 + 0.4)} />
        <Title t={t} a={S.S14 + 0.1} b={K.karena - 0.15} top={300} text="Jadi, kenapa *menyebut manfaatnya*,|tapi tetap mengharamkannya?" size={56} hi={GOODC} />
        <Title t={t} a={K.karena - 0.15} b={K.dua - 0.1} top={300} text="Karena timbangannya|*tidak pernah disembunyikan*." size={62} />
        <Title t={t} a={K.dua - 0.1} b={S.S15 - 0.05} top={300} text="Dua sisi ditunjukkan,|satu *lebih berat*." size={68} hi="#ff8a7a" />
        <Title t={t} a={S.S15} b={S.S16 - 0.05} top={290} text="*1.400 tahun* kemudian, angka-angka|itu condong ke arah yang sama." size={52} />
        <ArabMeaning t={t} a={EV.card16} b={S.S17 - 0.05} top={560} ar="لَعَلَّكُمْ تَتَفَكَّرُونَ" text={"\"Agar kamu berpikir.\""} sub="QS. Al-Baqarah: 219" />
      </Layer>

      {/* ===== 17 CTA ===== */}
      <Layer t={t} a={S.S17} b={END + 0.4} last>
        <Stage floor={1180} />
        <SV>
          <Bean x={300} y={1240} s={0.95} L="golden" pose="phone" t={t} seed={3} hat="peci" robe="#5a7ab8" />
          <rect x={282} y={1014} width={36} height={54} rx={6} fill="#2a2833" stroke={INK} strokeWidth={4} />
        </SV>
        <Phone71 t={t} a={EV.phone} b={END + 0.1} kirim={EV.send} fly={EV.fly} px={640} py0={620} />
      </Layer>

      <Vignette k={0.45} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,4,20,0.55) 0%, rgba(3,4,20,0.15) 10%, rgba(3,4,20,0) 18%)" }} />

      {/* ===== judul per kalimat ===== */}
      <Title t={t} a={S.S2} b={S.S3 - 0.05} top={300} text="Orang-orang bertanya, dan|jawabannya turun di|*surat kedua*." size={62} />
      <Title t={t} a={S.S4} b={K.ayat4 - 0.1} top={300} text="Perhatikan apa yang|*tidak* dikatakannya." size={68} />
      <Title t={t} a={K.ayat4 - 0.1} b={S.S5 - 0.05} top={300} text="Ayat ini tidak bilang|*tidak ada kebaikan*|sama sekali di dalamnya." size={58} hi={GOODC} />
      <Title t={t} a={S.S5} b={K.lalu5 - 0.1} top={300} text="Ia meletakkan keduanya|di atas *timbangan*..." size={64} />
      <Title t={t} a={K.lalu5 - 0.1} b={S.S6 - 0.1} top={300} text="lalu memberitahumu,|sisi mana yang *lebih berat*." size={62} hi="#ff8a7a" />
      <Title t={t} a={S.S6 + 0.1} b={S.S7 - 0.05} top={300} text="Apakah timbangan itu|masih berlaku *hari ini*?" size={64} hi="#9fdcff" />
      <Title t={t} a={S.S17} b={END + 0.1} top={300} text="Kirim ke temanmu|yang *perlu mendengar ini*." size={66} hi="#FFE7A3" />

      {/* ===== HOOK (frame 0) ===== */}
      <Hook71 t={t} end={S.S2 - 0.02} khamr={K.khamr1} haram={K.haram1} />

      <Captions t={t} groups={GROUPS} end={END} hide={[]} />
      <Progress t={t} end={END} marks={STARTS.slice(1, 17)} />
      <Watermark t={t} end={END} />
      {t > END - 0.05 && <AbsoluteFill style={{ opacity: ramp(t, END, END + 0.4) }}><EndCard t={t} end={END} /></AbsoluteFill>}
    </AbsoluteFill>
  );
};
export const _U = [cl, FxText, Hourglass, BADC, Bean];
