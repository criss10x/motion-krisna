// HUD #78 cek-shalat: latar per adegan, HUD atas (cincin mini SHALATKU + logo), hook frame 0 per kalimat, kartu sabda/firman,
// chip dalil, banner nomor, judul teks, HP CTA. Fredoka; Arab Amiri tanpa tanda waqf.
// Zona: HUD y 236–320 · teks/kartu 380–700 · panggung 720–1260 · chip ±1290 · x ≥ 940 & 480 px bawah tanpa teks.
import React from "react";
import { AbsoluteFill, Img, random, staticFile } from "remotion";
import { AMIRI, FREDOKA, ShareIcon } from "./ill";
import { INK, inkText } from "./toon";
import { ramp, win, pulse, BACK, lerp } from "./util";
import { Ring, GOLD, GOLDHI, CREAM, TEAL } from "./scenes78";

export const F: React.CSSProperties = { fontFamily: FREDOKA };
/** Fredoka tidak punya glyph ﷺ: tampilkan dengan Amiri */
export const sw = (s: string): React.ReactNode => s.includes("ﷺ")
  ? s.split("ﷺ").flatMap((p, i) => (i ? [<span key={i} style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: "1.45em", lineHeight: 0.6 }}>ﷺ</span>, p] : [p]))
  : s;

export const BGS: Record<string, [string, string, string]> = {
  hook: ["#05061a", "#121848", "#2a1d4a"],
  kiamat: ["#0a0410", "#2a0a1e", "#4a1428"],
  hisab: ["#081436", "#18306a", "#2a4a8a"],
  kecil: ["#1a1030", "#4a2a5a", "#9a5a4a"],
  fokus: ["#120a26", "#34184c", "#62305e"],
  sujud: ["#061a22", "#0e3640", "#1a5858"],
  kurang: ["#0a0a1a", "#1a1a34", "#2a2848"],
  sunnah: ["#1a1008", "#43290f", "#7e5220"],
};
export const BG: React.FC<{ t: number; layers: { k: string; o: number }[] }> = ({ t, layers }) => (
  <AbsoluteFill>
    {layers.map(({ k, o }, i) => o > 0.005 && (
      <AbsoluteFill key={k + i} style={{ opacity: o, background: `linear-gradient(180deg, ${BGS[k][0]} 0%, ${BGS[k][1]} 55%, ${BGS[k][2]} 100%)` }} />
    ))}
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      {new Array(20).fill(0).map((_, i) => {
        const r = 30 + random(`br${i}`) * 90;
        const x = random(`bx${i}`) * 1080 + Math.sin(t * 0.3 + i) * 30;
        const y = ((random(`by${i}`) * 2100 - t * (8 + random(`bs${i}`) * 14)) % 2100 + 2100) % 2100 - 100;
        return <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" opacity={0.03 + 0.03 * random(`bo${i}`)} />;
      })}
    </svg>
  </AbsoluteFill>
);

/** HUD atas: cincin mini SHALATKU + persen, logo kanan */
export const TopHUD: React.FC<{ t: number; v: number; gaps?: number[]; o: number; end: number; bump: number }> = ({ t, v, gaps = [], o, end, bump }) => {
  const oo = o * (1 - ramp(t, end - 0.3, end));
  if (oo <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 340, opacity: oo }}>
      <svg width={1080} height={340} style={{ position: "absolute" }}>
        <g transform={`translate(146 282) scale(${1 + 0.15 * bump})`}><Ring x={0} y={0} r={42} value={v} color={v >= 0.999 ? GOLD : v < 0.3 ? "#ff7a5a" : TEAL} gaps={gaps} label="" pct={false} t={t} /></g>
      </svg>
      <div style={{ position: "absolute", left: 206, top: 248, ...F, fontWeight: 700, fontSize: 26, color: GOLDHI, textShadow: inkText(4) }}>SHALATKU</div>
      <div style={{ position: "absolute", left: 206, top: 278, ...F, fontWeight: 700, fontSize: 34, color: "#fff", textShadow: inkText(4), fontVariantNumeric: "tabular-nums" }}>{Math.round(v * 100)}%</div>
      <div style={{ position: "absolute", right: 150, top: 262, display: "flex", alignItems: "center", gap: 8, opacity: ramp(t, 1.8, 2.4) }}>
        <Img src={staticFile("logo.png")} style={{ width: 28, height: 28 }} />
        <div style={{ ...F, fontWeight: 700, fontSize: 20, color: CREAM, textShadow: "0 2px 8px #000" }}>Muslim Leveling</div>
      </div>
    </div>
  );
};

/** hook: kalimat 1 tampil penuh sejak frame 0; kalimat 2 muncul saat diucapkan */
export const Hook78: React.FC<{ t: number; end: number; s2: number; tidak: number }> = ({ t, end, s2, tidak }) => {
  const o = 1 - ramp(t, end - 0.25, end);
  if (o <= 0.01) return null;
  const k = pulse(t, tidak, 0.8);
  const p2 = ramp(t, s2 - 0.1, s2 + 0.35, BACK);
  return (
    <div style={{ position: "absolute", top: 380, left: 70, width: 940, textAlign: "center", ...F, fontWeight: 700, color: "#fff", textShadow: inkText(8), opacity: o }}>
      <div style={{ fontSize: 74, lineHeight: 1.12 }}>Bayangkan,<br /><span style={{ display: "inline-block", color: "#FF7A6A", scale: String(1 + 0.1 * k) }}>TIDAK SATU PUN</span><br />shalatmu dianggap sah…</div>
      <div style={{ fontSize: 88, lineHeight: 1.1, marginTop: 18, color: GOLD, opacity: ramp(t, s2 - 0.1, s2 + 0.15), scale: String(0.6 + 0.4 * p2) }}>…di Hari Kiamat.</div>
    </div>
  );
};

/** pill "Rasulullah ﷺ bersabda" / "Allah berfirman" */
export const WhoPill: React.FC<{ t: number; a: number; b: number; text: string; y?: number; c?: string }> = ({ t, a, b, text, y = 384, c = CREAM }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 34, color: INK, background: c, padding: "8px 30px", borderRadius: 999, border: `5px solid ${INK}`, boxShadow: `0 6px 0 ${INK}`,
        scale: String(0.6 + 0.4 * ramp(t, a, a + 0.4, BACK)) }}>{sw(text)}</div>
    </div>
  );
};

/** kartu kutipan: baris-baris muncul pada waktunya */
export type QLine = { at: number; node: React.ReactNode; size?: number };
export const QuoteCard: React.FC<{ t: number; a: number; b: number; lines: QLine[]; y?: number; border?: string; arab?: { at: number; text: string } }> = ({ t, a, b, lines, y = 460, border = GOLDHI, arab }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  return (
    <div style={{ position: "absolute", left: 100, top: y, width: 820, padding: "24px 30px 26px", boxSizing: "border-box", borderRadius: 34, background: "rgba(10,8,30,0.88)",
      border: `4px solid ${border}`, boxShadow: `0 0 40px ${border}44`, textAlign: "center", opacity: o, scale: String(0.85 + 0.15 * p) }}>
      {arab && <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 64, lineHeight: 1.5, color: GOLDHI, direction: "rtl", opacity: ramp(t, arab.at - 0.1, arab.at + 0.3), marginBottom: 6 }}>{arab.text}</div>}
      {lines.map((l, i) => (
        <div key={i} style={{ ...F, fontWeight: 700, fontSize: l.size ?? 46, lineHeight: 1.2, color: "#fff", textShadow: inkText(4), marginTop: i ? 10 : 0,
          opacity: 0.12 + 0.88 * ramp(t, l.at - 0.1, l.at + 0.2), translate: `0 ${(1 - ramp(t, l.at - 0.1, l.at + 0.3)) * 14}px` }}>{l.node}</div>
      ))}
    </div>
  );
};

/** chip dalil bawah panggung */
export const Chip: React.FC<{ t: number; a: number; b: number; text: string; y?: number; x?: number; c?: string; size?: number }> = ({ t, a, b, text, y = 1290, x, c = CREAM, size = 30 }) => {
  const o = win(t, a, b, 0.2);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.35, BACK);
  const inner = <div style={{ ...F, fontWeight: 700, fontSize: size, color: INK, background: c, padding: "7px 26px", borderRadius: 999, border: `4px solid ${INK}`, boxShadow: `0 5px 0 ${INK}`, scale: String(0.6 + 0.4 * p), whiteSpace: "nowrap" }}>{sw(text)}</div>;
  return x === undefined
    ? <div style={{ position: "absolute", left: 0, top: y, width: 1080, display: "flex", justifyContent: "center", opacity: o }}>{inner}</div>
    : <div style={{ position: "absolute", left: x, top: y, opacity: o }}>{inner}</div>;
};

/** banner nomor: besar di tengah lalu mengecil jadi pill di bawah HUD */
export const Banner: React.FC<{ t: number; a: number; shrink: number; b: number; n: number; name: string; col: string }> = ({ t, a, shrink, b, n, name, col }) => {
  const oBig = ramp(t, a, a + 0.3) * (1 - ramp(t, shrink - 0.15, shrink + 0.2));
  const p = ramp(t, a, a + 0.5, BACK);
  const sp = ramp(t, shrink - 0.2, shrink + 0.25);
  const oPill = ramp(t, shrink, shrink + 0.3) * (1 - ramp(t, b - 0.2, b + 0.1));
  return (
    <>
      {oBig > 0.01 && (
        <div style={{ position: "absolute", left: 120, top: lerp(640, 420, sp), width: 840, textAlign: "center", opacity: oBig, scale: String((0.7 + 0.3 * p) * (1 - 0.5 * sp)) }}>
          <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", padding: "30px 60px 36px", borderRadius: 40, background: "rgba(10,8,26,0.8)", border: `5px solid ${col}`, boxShadow: `0 0 50px ${col}66` }}>
            <div style={{ ...F, fontWeight: 700, fontSize: 36, color: col, letterSpacing: 3 }}>NOMOR</div>
            <div style={{ width: 170, height: 170, borderRadius: 85, boxSizing: "border-box", marginTop: 10, background: `radial-gradient(circle at 40% 35%, #fff2b0, ${GOLD} 55%, #d99a1a)`, border: `7px solid ${INK}`,
              boxShadow: `0 8px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...F, fontWeight: 700, fontSize: 112, color: INK, lineHeight: 1 }}>{n}</div>
            <div style={{ ...F, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: "#fff", textShadow: inkText(7), marginTop: 14 }}>{name}</div>
          </div>
        </div>
      )}
      {oPill > 0.01 && (
        <div style={{ position: "absolute", left: 0, top: 336, width: 1080, display: "flex", justifyContent: "center", opacity: oPill }}>
          <div style={{ ...F, fontWeight: 700, fontSize: 30, color: INK, background: col, padding: "6px 28px", borderRadius: 999, border: `3px solid ${INK}`, letterSpacing: 1 }}>{n} · {name}</div>
        </div>
      )}
    </>
  );
};

/** judul teks besar (di zona 380–700) */
export const BigText: React.FC<{ t: number; a: number; b: number; children: React.ReactNode; y?: number; size?: number }> = ({ t, a, b, children, y = 420, size = 64 }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  return (
    <div style={{ position: "absolute", left: 90, top: y, width: 900, textAlign: "center", ...F, fontWeight: 700, fontSize: size, lineHeight: 1.14, color: "#fff", textShadow: inkText(6), opacity: o, scale: String(0.8 + 0.2 * p) }}>{children}</div>
  );
};

/** HP CTA: layar = cincin SHALATKU penuh; tombol kirim; pesawat kertas */
export const Phone78: React.FC<{ t: number; a: number; b: number; kirim: number; fly: number }> = ({ t, a, b, kirim, fly }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const sl = ramp(t, a, a + 0.45, BACK);
  const px = 435, py = 720 + (1 - sl) * 300;
  const btn = pulse(t, kirim, 0.6);
  const fp = ramp(t, fly, fly + 1.0, (x) => x);
  const sx = px + 105, sy = py + 372, tx = 880, ty = 640;
  const fx = sx + (tx - sx) * fp, fy = sy + (ty - sy) * fp - Math.sin(Math.PI * fp) * 160;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o }}>
      <div style={{ position: "absolute", left: 90, top: 400, width: 900, textAlign: "center", ...F, fontWeight: 700, fontSize: 62, lineHeight: 1.12, color: "#fff", textShadow: inkText(6), opacity: ramp(t, a, a + 0.3) }}>
        Kirim ke temanmu yang lagi berusaha <span style={{ color: GOLDHI }}>memperbaiki shalatnya</span>
      </div>
      <div style={{ position: "absolute", left: px, top: py, width: 210, height: 430, borderRadius: 34, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}, 0 0 0 3px #5a5470 inset` }}>
        <div style={{ position: "absolute", left: 12, top: 30, width: 174, height: 300, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #43290f, #7e5220)" }}>
          <svg width={174} height={300} viewBox="0 0 174 300"><Ring x={87} y={170} r={58} value={1} color={GOLD} label="SHALATKU" t={t} /></svg>
          <div style={{ position: "absolute", left: 0, top: 8, width: 174, textAlign: "center", ...F, fontWeight: 700, fontSize: 17, color: "#fff", textShadow: "0 2px 4px #000" }}>Muslim Leveling</div>
        </div>
        <div style={{ position: "absolute", left: 47, top: 348, width: 104, height: 52, borderRadius: 26, background: GOLD, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center",
          scale: String(1 + 0.25 * btn), boxShadow: `0 0 ${10 + 30 * btn}px ${GOLD}` }}>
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
            return <circle key={i} cx={qx} cy={qy} r={5 - i * 0.6} fill={GOLD} opacity={0.7 - i * 0.1} />;
          })}
        </svg>
      )}
    </div>
  );
};
