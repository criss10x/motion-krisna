// Animasi tambahan yang diadaptasi dari skill "ReachMora 2D Long-Form" (made by ReachMora; font Caveat Brush/Kalam OFL, Permanent Marker Apache 2.0).
// Ditulis ulang untuk Remotion (bukan engine skia aslinya), tanpa boneka berwajah (adab gaya H).
// HUD: Label (tulisan tangan pop-in), RubberStamp (stempel karet slam), TagWaktu (tag tempat/waktu kiri bawah), LowerThird (kartu nama),
//      TypedCard (kartu hitam, tulisan tangan diketik mengikuti narasi), Polaroid (kilat kamera -> foto polaroid miring + lingkaran merah + caption),
//      GrafikTurun (grafik garis di papan tulis kapur, tanpa angka).
// Fx (ruang gambar): RingMark (lingkaran spidol merah + panah + tulisan tangan).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import { loadFont as loadCaveat } from "@remotion/google-fonts/CaveatBrush";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import { useT } from "./Fx";
import { AMIRI } from "./Kit";

const MARKER = loadMarker("normal", { weights: ["400"] }).fontFamily;
const HAND = loadCaveat("normal", { weights: ["400"] }).fontFamily;
const KALAM = loadKalam("normal", { weights: ["700"] }).fontFamily;
const R = { ink: "#18161B", gold: "#F2C14E", red: "#C8242C", lime: "#B8F04A", cream: "#FFF6DC", sky: "#7FC8F8", white: "#FFFFFF" };
const COL: Record<string, string> = { lime: R.lime, cream: R.cream, red: R.red, gold: R.gold, sky: R.sky, white: R.white };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const back = (u: number, s = 1.7) => { const x = Math.min(Math.max(u, 0), 1) - 1; return 1 + (s + 1) * x * x * x + s * x * x; };
const fadeOut = (t: number, until: number) => interpolate(t, [until, until + 0.3], [1, 0], clamp);
const full: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, pointerEvents: "none" };
// jalur elips mulai dari sudut -110° (seperti coretan spidol), tanpa memutar bentuknya
const ovalPath = (cx: number, cy: number, rx: number, ry: number) => {
  const pts: string[] = [];
  for (let i = 0; i <= 64; i++) { const a = ((-110 + (i / 64) * 352) * Math.PI) / 180; pts.push(`${i ? "L" : "M"}${(cx + rx * Math.cos(a)).toFixed(1)} ${(cy + ry * Math.sin(a)).toFixed(1)}`); }
  return pts.join(" ");
};

// ---------- 1. Label: kata tulisan tangan yang meletup masuk (lime/cream, garis tinta tebal, miring) ----------
export const Label: React.FC<{ text: string; at: number; until: number; x: number; y: number; size?: number; color?: string; rot?: number; font?: "marker" | "hand" }> = ({
  text, at, until, x, y, size = 110, color = "lime", rot = -5, font = "marker",
}) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const p = back((t - at) / 0.3);
  const fam = font === "hand" ? `${HAND}, ${AMIRI}` : `${MARKER}, ${AMIRI}`;
  const sz = font === "hand" ? size * 1.15 : size;
  const ul = interpolate(t, [at + 0.25, at + 0.6], [0, 1], { ...clamp, easing: OUT });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${p}) skewX(${font === "hand" ? 0 : -8}deg)`, opacity: fadeOut(t, until), textAlign: "center" }}>
      <div style={{ fontFamily: fam, fontSize: sz, lineHeight: 1, color: COL[color] ?? color, WebkitTextStroke: `${Math.round(sz / 8)}px ${R.ink}`, paintOrder: "stroke fill", whiteSpace: "nowrap",
        filter: "drop-shadow(0 6px 0 rgba(0,0,0,0.35))" }}>{text}</div>
      <svg width={text.length * sz * 0.62} height={30} viewBox={`0 0 ${text.length * sz * 0.62} 30`} style={{ display: "block", margin: "-6px auto 0", overflow: "visible" }}>
        <path d={`M8 18 Q ${text.length * sz * 0.31} ${4} ${text.length * sz * 0.62 - 8} 16`} fill="none" stroke={R.red} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${ul} 1`} />
      </svg>
    </div>
  );
};

// ---------- 2. RubberStamp: stempel karet merah, slam dari besar, bingkai ganda ----------
export const RubberStamp: React.FC<{ text: string; at: number; until: number; x: number; y: number; size?: number; rot?: number; color?: string }> = ({
  text, at, until, x, y, size = 120, rot = -10, color = R.red,
}) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const u = (t - at) / 0.9;
  const sc = 2.6 - 1.6 * interpolate(u * 5, [0, 1], [0, 1], { ...clamp, easing: OUT });
  const a = Math.min(1, u * 8) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${sc})`, opacity: a }}>
      <div style={{ border: `${Math.round(size / 9)}px solid ${color}`, borderRadius: 18, padding: `${size * 0.1}px ${size * 0.35}px ${size * 0.02}px`, position: "relative",
        background: "rgba(255,246,220,0.12)", mixBlendMode: "normal" }}>
        <div style={{ position: "absolute", inset: size * 0.12, border: `${Math.max(3, Math.round(size / 26))}px solid ${color}`, borderRadius: 10 }} />
        <div style={{ fontFamily: `${MARKER}, ${AMIRI}`, fontSize: size, lineHeight: 1.1, color, whiteSpace: "nowrap", letterSpacing: 2, opacity: 0.92,
          textShadow: "1px 1px 0 rgba(0,0,0,0.15)" }}>{text}</div>
      </div>
    </div>
  );
};

// ---------- 3. TagWaktu: tag tempat/waktu kiri bawah (pil gelap + batang emas + tulisan tangan krem) ----------
export const TagWaktu: React.FC<{ text: string; at: number; until: number; x?: number; y?: number }> = ({ text, at, until, x = 70, y = 1000 }) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const a = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: OUT }) * fadeOut(t, until);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(${-50 * (1 - a)}px, -100%)`, opacity: a, display: "flex", alignItems: "stretch",
      background: "rgba(10,12,26,0.82)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ width: 10, background: R.gold }} />
      <div style={{ fontFamily: `${HAND}, ${AMIRI}`, fontSize: 52, color: R.cream, padding: "4px 30px 0 24px", whiteSpace: "nowrap", transform: "skewX(-7deg)" }}>{text}</div>
    </div>
  );
};

// ---------- 4. LowerThird: kartu nama orang (pertama kali muncul) ----------
export const LowerThird: React.FC<{ name: string; sub?: string; at: number; until: number; x?: number; y?: number }> = ({ name, sub, at, until, x = 90, y = 930 }) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const a = back((t - at) * 2.6, 1.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateY(-50%) scale(${a})`, transformOrigin: "0% 50%", opacity: fadeOut(t, until),
      background: "#0C0E1C", border: `5px solid ${R.ink}`, borderRadius: 12, padding: "8px 40px 10px 44px", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 16, background: R.gold }} />
      <div style={{ fontFamily: `${HAND}, ${AMIRI}`, fontSize: 76, lineHeight: 1, color: R.cream, whiteSpace: "nowrap", transform: "skewX(-7deg)" }}>{name}</div>
      {sub ? <div style={{ fontFamily: `${HAND}, ${AMIRI}`, fontSize: 40, lineHeight: 1.1, color: R.gold, whiteSpace: "nowrap", transform: "skewX(-7deg)" }}>{sub}</div> : null}
    </div>
  );
};

// ---------- 5. TypedCard: kartu hitam, tulisan tangan putih diketik kata demi kata (selaras narasi) ----------
export const TypedCard: React.FC<{ text: string; at: number; until: number; dur: number; size?: number; sub?: string }> = ({ text, at, until, dur, size = 120, sub }) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.3) return null;
  const o = interpolate(t, [at - 0.05, at + 0.15], [0, 1], clamp) * fadeOut(t, until);
  const words = text.split(" ");
  const tot = words.reduce((s, w) => s + w.length + 1, 0);
  let acc = 0, k = 0;
  words.forEach((w) => { if (t >= at + (dur * acc) / tot - 0.04) k++; acc += w.length + 1; });
  const caret = Math.floor(t * 2.5) % 2 === 0 && k < words.length;
  return (
    <AbsoluteFill style={{ background: "#0B0B10", opacity: o, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
      {sub ? <div style={{ fontFamily: `${KALAM}, ${AMIRI}`, fontSize: 34, letterSpacing: 8, color: R.gold, marginBottom: 18 }}>{sub}</div> : null}
      <div style={{ maxWidth: 1600, textAlign: "center", fontFamily: `${HAND}, ${AMIRI}`, fontSize: size, lineHeight: 1.12, color: R.white }}>
        {words.map((w, i) => (
          <React.Fragment key={i}>
            <span style={{ opacity: i < k ? 1 : 0 }}>{w}</span>
            {i === k - 1 ? <span style={{ opacity: caret ? 0.8 : 0, color: R.gold, marginLeft: 4, marginRight: -18 }}>|</span> : null}
            {i < words.length - 1 ? " " : ""}
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 6. Polaroid: kilat kamera, gambar membeku jadi polaroid miring, lingkaran spidol merah, caption tulisan tangan ----------
export const Polaroid: React.FC<{ img: string; at: number; until: number; caption: string; ring?: [number, number, number, number]; focus?: [number, number] }> = ({
  img, at, until, caption, ring, focus = [0.5, 0.5],
}) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const k = interpolate(t, [at, at + 0.32], [0, 1], { ...clamp, easing: OUT });
  const flash = Math.max(0, 1 - (t - at) / 0.22);
  const cu = interpolate(t, [at + 0.3, at + 0.7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const capA = interpolate(t, [at + 0.68, at + 0.8], [0, 1], clamp);
  const sc = 1 - 0.33 * k;
  const o = fadeOut(t, until);
  const [rx, ry, rw, rh] = ring ?? [960, 540, 220, 240];
  const zoom = 1.06;
  return (
    <AbsoluteFill style={{ background: `rgba(12,12,22,${k})`, opacity: o }}>
      <div style={{ position: "absolute", left: 960, top: 540, transform: `translate(-50%, -50%) translateY(${-56 * k}px) rotate(${-4 * k}deg) scale(${sc})` }}>
        <div style={{ position: "relative", background: "#F7F2E6", padding: `44px 44px 170px`, boxShadow: `${14 + 10 * k}px ${18 + 12 * k}px ${30 * k}px rgba(0,0,0,${0.55 * k})` }}>
          <div style={{ position: "relative", width: 1920, height: 1080, overflow: "hidden", border: `4px solid rgba(24,22,27,0.6)` }}>
            <Img src={staticFile(img)} style={{ width: 1920, height: 1080, objectFit: "cover", transform: `scale(${zoom})`, transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%` }} />
            {ring ? (
              <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
                <path d={ovalPath(rx, ry, rw, rh)} fill="none" stroke={R.red} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${cu} 1`} />
              </svg>
            ) : null}
          </div>
          <div style={{ position: "absolute", left: 84, right: 60, bottom: 30, fontFamily: `${HAND}, ${AMIRI}`, fontSize: 118, lineHeight: 1, color: R.red, opacity: capA, whiteSpace: "nowrap" }}>{caption}</div>
        </div>
      </div>
      {flash > 0 ? <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 7. GrafikTurun: grafik garis di papan tulis kapur (tanpa angka, hanya arah) ----------
export const GrafikTurun: React.FC<{ at: number; until: number; title: string; pts: number[]; labels: string[]; kGaris: number; bumps?: { i: number; text: string }[]; trendText?: string }> = ({
  at, until, title, pts, labels, kGaris, bumps = [], trendText,
}) => {
  const t = useT();
  if (t < at - 0.05 || t > until + 0.35) return null;
  const o = interpolate(t, [at, at + 0.35], [0, 1], clamp) * fadeOut(t, until);
  const x0 = 260, x1 = 1680, y0 = 300, y1 = 860;
  const n = pts.length;
  const P = pts.map((v, i) => [x0 + 40 + (i * (x1 - x0 - 80)) / (n - 1), y1 - (y1 - y0) * v] as [number, number]);
  const u = interpolate(t, [kGaris, kGaris + Math.min(2.6, (until - kGaris) * 0.7)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const d = P.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  const seg = u * (n - 1); const j = Math.min(n - 2, Math.floor(seg)); const f = seg - j;
  const tip = [P[j][0] + (P[j + 1][0] - P[j][0]) * f, P[j][1] + (P[j + 1][1] - P[j][1]) * f];
  const ang = (Math.atan2(P[j + 1][1] - P[j][1], P[j + 1][0] - P[j][0]) * 180) / Math.PI;
  const chalk = "#F4F2E8";
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2F4A3C 30%, #1E3027 100%)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={60} y={50} width={1800} height={980} rx={18} fill="none" stroke="#7A5530" strokeWidth={34} />
        <text x={960} y={190} textAnchor="middle" fontFamily={`${HAND}, ${AMIRI}`} fontSize={84} fill={chalk}>{title}</text>
        <path d={`M${x0} ${y0 - 20} V${y1} H${x1}`} fill="none" stroke={chalk} strokeWidth={6} strokeLinecap="round" opacity={0.9} />
        <path d={d} fill="none" stroke="#FF6F61" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${u} 1`} />
        {u > 0.02 ? <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${ang})`}><path d="M0 0 L-34 -18 L-34 18 Z" fill="#FF6F61" /></g> : null}
        {labels.map((l, i) => {
          const lx = x0 + 40 + (i * (x1 - x0 - 80)) / Math.max(1, labels.length - 1);
          return <text key={i} x={lx} y={y1 + 70} textAnchor="middle" fontFamily={`${HAND}, ${AMIRI}`} fontSize={50} fill={chalk}>{l}</text>;
        })}
        {bumps.map((bm, i) => {
          const show = u * (n - 1) >= bm.i - 0.05;
          return show ? <text key={i} x={P[bm.i][0]} y={P[bm.i][1] - 40} textAnchor="middle" fontFamily={`${HAND}, ${AMIRI}`} fontSize={40} fill={R.gold}>{bm.text}</text> : null;
        })}
        {trendText && u > 0.95 ? <text x={x1 - 40} y={y0 + 40} textAnchor="end" fontFamily={`${MARKER}, ${AMIRI}`} fontSize={64} fill="#FF6F61">{trendText}</text> : null}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- 8. RingMark (fx ruang gambar): lingkaran spidol merah + panah + tulisan tangan ----------
export const RingMark: React.FC<{ at: number; until: number; x: number; y: number; rx: number; ry: number; text?: string; tx?: number; ty?: number }> = ({
  at, until, x, y, rx, ry, text, tx, ty,
}) => {
  const t = useT();
  if (t < at - 0.02 || t > until + 0.35) return null;
  const cu = interpolate(t, [at, at + 0.45], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const la = interpolate(t, [at + 0.4, at + 0.6], [0, 1], clamp);
  const o = fadeOut(t, until);
  const lx = tx ?? x + rx + 160, ly = ty ?? y - ry - 60;
  const ax = x + (lx > x ? rx * 0.8 : -rx * 0.8), ay = y + (ly > y ? ry * 0.8 : -ry * 0.8);
  return (
    <svg style={{ ...full, opacity: o }} viewBox="0 0 1920 1080">
      <path d={ovalPath(x, y, rx, ry)} fill="none" stroke={R.red} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${cu} 1`} />
      {text ? (
        <g opacity={la}>
          <path d={`M${lx} ${ly + (ly < y ? 20 : -60)} Q ${(lx + ax) / 2 + 40} ${(ly + ay) / 2} ${ax} ${ay}`} fill="none" stroke={R.red} strokeWidth={8} strokeLinecap="round" />
          <text x={lx} y={ly} textAnchor="middle" fontFamily={`${HAND}, ${AMIRI}`} fontSize={70} fill={R.cream} stroke={R.ink} strokeWidth={10} paintOrder="stroke">{text}</text>
        </g>
      ) : null}
    </svg>
  );
};
