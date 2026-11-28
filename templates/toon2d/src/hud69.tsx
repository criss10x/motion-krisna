// HUD khusus #69: hook per kalimat (frame 0), garis waktu (titik cahaya bernama, tanpa tanda +), kartu kutipan Zaid, chip kata ayat,
// tag "label" dicoret SATU garis, kartu definisi Arab, ikon komen/simpan (CTA). Teks Latin Fredoka, Arab Amiri (tanpa tanda waqf).
// Zona: judul y 290–640 · ilustrasi 640–1250 · pill ±1204 · caption 1300–1420 · x ≥ 940 & 480 px bawah tanpa teks.
import React from "react";
import { C } from "./env";
import { AMIRI, FREDOKA } from "./ill";
import { inkText, INK } from "./toon";
import { ramp, win, pulse, BACK, cl } from "./util";
import { YEL, RED, GREEN } from "./hud";

const F: React.CSSProperties = { fontFamily: FREDOKA };
const SAW = () => <span style={{ fontFamily: AMIRI, fontWeight: 400 }}>ﷺ</span>;
export const rich = (s: string, hi: string) =>
  s.split("|").map((line, li) => (
    <div key={li}>
      {line.split("*").map((seg, i) => {
        const parts = seg.split("ﷺ");
        const body = parts.map((p, j) => <React.Fragment key={j}>{p}{j < parts.length - 1 ? <SAW /> : null}</React.Fragment>);
        return i % 2 ? <span key={i} style={{ color: hi }}>{body}</span> : <React.Fragment key={i}>{body}</React.Fragment>;
      })}
    </div>
  ));

/** hook: kalimat 1 PENUH sejak frame 0, kalimat 2 menggantikannya */
export const Hook69: React.FC<{ t: number; s2: number; end: number; batu: number; n1400: number }> = ({ t, s2, end, batu, n1400 }) => {
  const o1 = t < s2 ? 1 : 1 - ramp(t, s2, s2 + 0.12);
  const o2 = t < s2 ? 0 : ramp(t, s2, s2 + 0.12) * (1 - ramp(t, end - 0.25, end));
  const p2 = ramp(t, s2, s2 + 0.35, BACK);
  const k1 = pulse(t, n1400, 0.8), k2 = pulse(t, batu, 0.9);
  const box: React.CSSProperties = { position: "absolute", top: 296, left: 75, width: 860, textAlign: "center", ...F, fontWeight: 700, fontSize: 70, lineHeight: 1.12, color: "#FFFFFF", textShadow: inkText(7) };
  return (
    <>
      {o1 > 0.01 && (
        <div style={{ ...box, opacity: o1 }}>
          {rich("Kebanyakan orang mengira|Islam dimulai", YEL)}
          <div style={{ display: "inline-block", marginTop: 6, color: YEL, fontSize: 84, scale: String(1 + 0.1 * k1) }}>1.400 tahun lalu.</div>
        </div>
      )}
      {o2 > 0.01 && (
        <div style={{ ...box, opacity: o2, scale: String(0.85 + 0.15 * p2), fontSize: 60 }}>
          {rich("Tapi bagaimana kalau|peneliti menemukan sesuatu|yang luar biasa", YEL)}
          <div style={{ display: "inline-block", marginTop: 8, padding: "2px 30px 10px", borderRadius: 30, background: "rgba(10,8,24,0.8)", fontSize: 80, color: YEL, scale: String(1 + 0.12 * k2) }}>di sebuah BATU?</div>
        </div>
      )}
    </>
  );
};

/** kartu kutipan (ucapan Zaid bin Amr) */
export const QuoteCard: React.FC<{ t: number; a: number; b: number; top: number; who: string; text: string; hiAt: number; hiWord: string; src: string; srcAt: number }> = ({ t, a, b, top, who, text, hiAt, hiWord, src, srcAt }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  const h = ramp(t, hiAt - 0.1, hiAt + 0.3);
  const [pre, post] = text.split(hiWord);
  return (
    <div style={{ position: "absolute", left: 95, top, width: 830, opacity: o, scale: String(0.9 + 0.1 * p), padding: "16px 30px 18px", borderRadius: 30,
      background: "rgba(255,250,240,0.96)", border: `5px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, boxSizing: "border-box", textAlign: "center" }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: "#8a5a2a" }}>{who}</div>
      <div style={{ ...F, fontWeight: 600, fontSize: 38, lineHeight: 1.25, color: "#1a1020", marginTop: 4 }}>
        "{pre}<span style={{ background: `rgba(255,210,58,${0.75 * h})`, borderRadius: 10, padding: "0 6px", fontWeight: 700 }}>{hiWord}</span>{post}"
      </div>
      <div style={{ ...F, fontWeight: 700, fontSize: 26, color: "#2f7a5a", marginTop: 8, opacity: ramp(t, srcAt, srcAt + 0.3) }}>{src}</div>
    </div>
  );
};

/** chip kata (Yahudi/Nasrani teks saja, TANPA simbol) */
export type WordChip = { text: string; ar?: string; at: number; kind: "dim" | "gold" | "red"; x: number; y: number; dimAt?: number; strikeAt?: number };
export const ChipRow: React.FC<{ t: number; a: number; b: number; chips: WordChip[] }> = ({ t, a, b, chips }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      {chips.map((c, i) => {
        const p = ramp(t, c.at - 0.05, c.at + 0.35, BACK);
        if (t < c.at - 0.05) return null;
        const dim = c.dimAt ? ramp(t, c.dimAt, c.dimAt + 0.5) : 0;
        const st = c.strikeAt ? ramp(t, c.strikeAt, c.strikeAt + 0.3) : 0;
        const bg = c.kind === "gold" ? C.goldHi : c.kind === "red" ? "#ffb4a8" : "#e8e4f0";
        const glow = c.kind === "gold" ? `0 0 ${30 * p}px rgba(255,214,110,0.8), 0 6px 0 ${INK}` : `0 6px 0 ${INK}`;
        return (
          <div key={i} style={{ position: "absolute", left: c.x - 200, top: c.y, width: 400, display: "flex", justifyContent: "center", opacity: 1 - 0.65 * dim }}>
            <div style={{ position: "relative", ...F, fontWeight: 700, fontSize: 42, color: "#1a1020", background: bg, padding: "4px 26px 8px", borderRadius: 999, border: `5px solid ${INK}`,
              boxShadow: glow, scale: String((0.4 + 0.6 * p) * (1 - 0.12 * dim)), whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 12 }}>
              {c.ar && <span style={{ fontFamily: AMIRI, fontSize: 46, lineHeight: 1.1 }}>{c.ar}</span>}
              <span>{c.text}</span>
              {st > 0.01 && <div style={{ position: "absolute", left: 10, top: "50%", height: 9, width: `calc(${st * 100}% - 20px)`, background: RED, borderRadius: 5, border: `2px solid ${INK}` }} />}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** garis waktu: titik cahaya bernama (tanpa tanda tambah). x dalam layar; label di atas (up) atau bawah. */
export type TPoint = { x: number; label: string; at: number; up?: boolean; col?: string; big?: boolean; glowAt?: number };
export const Timeline: React.FC<{ t: number; a: number; b: number; y: number; x0: number; x1: number; draw: number; pts: TPoint[]; flow?: number; flowDir?: 1 | -1; span?: { x0: number; x1: number; at: number; text: string } }> = ({
  t, a, b, y, x0, x1, draw, pts, flow = 0, flowDir = 1, span,
}) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const xe = x0 + (x1 - x0) * cl(draw);
  const fx = flowDir === 1 ? x0 + (x1 - x0) * flow : x1 - (x1 - x0) * flow;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <line x1={x0} y1={y} x2={xe} y2={y} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={x0} y1={y} x2={xe} y2={y} stroke="#ffe7a3" strokeWidth={9} strokeLinecap="round" />
        {flow > 0.01 && flow < 0.999 && <circle cx={fx} cy={y} r={26} fill="#fff3c8" style={{ filter: "drop-shadow(0 0 16px #ffd36a)" }} />}
        {span && t >= span.at && (() => {
          const k = ramp(t, span.at, span.at + 0.6);
          const sx1 = span.x0 + (span.x1 - span.x0) * k;
          return (
            <g>
              <path d={`M${span.x0},${y - 120} L${span.x0},${y - 150} L${sx1},${y - 150} L${sx1},${y - 120}`} stroke="#9fdcff" strokeWidth={7} fill="none" strokeLinejoin="round" />
            </g>
          );
        })()}
        {pts.map((p, i) => {
          const k = ramp(t, p.at, p.at + 0.4, BACK);
          if (t < p.at) return null;
          const g = p.glowAt ? ramp(t, p.glowAt, p.glowAt + 0.5) : 0;
          const r = (p.big ? 24 : 18) * k;
          return (
            <g key={i}>
              <circle cx={p.x} cy={y} r={r * 2.6} fill={p.col ?? "#ffd36a"} opacity={0.25 + 0.35 * g} style={{ filter: "blur(8px)" }} />
              <circle cx={p.x} cy={y} r={r} fill={p.col ?? "#ffd36a"} stroke={INK} strokeWidth={5} />
            </g>
          );
        })}
      </svg>
      {pts.map((p, i) => {
        if (t < p.at) return null;
        const k = ramp(t, p.at, p.at + 0.4, BACK);
        return (
          <div key={i} style={{ position: "absolute", left: p.x - 150, width: 300, top: p.up ? y - 112 : y + 34, display: "flex", justifyContent: "center", opacity: ramp(t, p.at, p.at + 0.2), scale: String(0.6 + 0.4 * k) }}>
            <div style={{ ...F, fontWeight: 700, fontSize: 36, lineHeight: 1.1, color: "#fff", textAlign: "center", textShadow: inkText(5), whiteSpace: "pre-line" }}>{rich(p.label, YEL)}</div>
          </div>
        );
      })}
      {span && t >= span.at && (
        <div style={{ position: "absolute", left: (span.x0 + span.x1) / 2 - 300, width: 600, top: y - 222, textAlign: "center", ...F, fontWeight: 700, fontSize: 40, color: "#9fdcff", textShadow: inkText(5), opacity: ramp(t, span.at + 0.3, span.at + 0.7) }}>{span.text}</div>
      )}
    </div>
  );
};

/** kartu definisi: Arab = arti */
export const DefCard: React.FC<{ t: number; a: number; b: number; top: number; ar: string; text: string; sub?: string; col?: string }> = ({ t, a, b, top, ar, text, sub, col = C.goldHi }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  return (
    <div style={{ position: "absolute", left: 120, top, width: 780, opacity: o, scale: String(0.8 + 0.2 * p), padding: "10px 24px 18px", borderRadius: 30,
      background: "rgba(10,8,26,0.9)", border: `3px solid ${col}`, boxShadow: `0 0 34px ${C.gold}55`, boxSizing: "border-box", textAlign: "center" }}>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 92, lineHeight: 1.5, color: col, direction: "rtl" }}>{ar}</div>
      <div style={{ ...F, fontWeight: 700, fontSize: 52, color: "#fff", textShadow: inkText(4), marginTop: -6 }}>= {text}</div>
      {sub && <div style={{ ...F, fontWeight: 600, fontSize: 30, color: C.text, marginTop: 6 }}>{sub}</div>}
    </div>
  );
};

/** tag "label" yang dicoret SATU garis */
export const LabelTag: React.FC<{ t: number; a: number; b: number; x: number; y: number; strike: number }> = ({ t, a, b, x, y, strike }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  const s = ramp(t, strike, strike + 0.3);
  return (
    <div style={{ position: "absolute", left: x - 170, top: y, width: 340, height: 130, opacity: o * (1 - 0.4 * s), rotate: `${-8 + 4 * Math.sin(t * 2)}deg`, scale: String(0.5 + 0.5 * p) }}>
      <svg width={340} height={130} style={{ position: "absolute" }}>
        <path d="M40,10 L320,10 L320,120 L40,120 L6,65 Z" fill="#f4e2b8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={44} cy={65} r={11} fill="#2a2833" stroke={INK} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: 70, top: 14, width: 240, textAlign: "center", ...F, fontWeight: 700, fontSize: 66, color: "#1a1020" }}>label</div>
      {s > 0.01 && <div style={{ position: "absolute", left: 60, top: 62, height: 12, width: 250 * s, background: RED, borderRadius: 6, border: `3px solid ${INK}` }} />}
    </div>
  );
};

/** ikon CTA: balon komen (tiga titik) & penanda simpan */
export const CtaIcons: React.FC<{ t: number; a: number; b: number; comment: number; save: number }> = ({ t, a, b, comment, save }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const pc = ramp(t, comment, comment + 0.4, BACK), ps = ramp(t, save, save + 0.4, BACK);
  const kc = pulse(t, comment + 0.4, 0.8), ks = pulse(t, save + 0.4, 0.8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: o }}>
      {t >= comment && (
        <svg width={260} height={230} style={{ position: "absolute", left: 600, top: 700, scale: String((0.4 + 0.6 * pc) * (1 + 0.1 * kc)) }}>
          <path d="M30,30 Q30,10 50,10 L210,10 Q230,10 230,30 L230,140 Q230,160 210,160 L110,160 L70,205 L74,160 L50,160 Q30,160 30,140 Z" fill="#fffaf0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => <circle key={i} cx={80 + i * 50} cy={85} r={15} fill={i <= Math.floor((t * 3) % 3) ? "#2f7a5a" : "#b8c8c0"} />)}
        </svg>
      )}
      {t >= save && (
        <svg width={200} height={240} style={{ position: "absolute", left: 640, top: 960, scale: String((0.4 + 0.6 * ps) * (1 + 0.1 * ks)) }}>
          <path d="M40,14 L160,14 L160,220 L100,172 L40,220 Z" fill={YEL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M60,40 L140,40" stroke="#fffaf0" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
        </svg>
      )}
    </div>
  );
};

/** stempel "BARU?" lalu dicoret */
export const BaruStamp: React.FC<{ t: number; a: number; b: number; x: number; y: number; strike: number }> = ({ t, a, b, x, y, strike }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.35, BACK);
  const s = ramp(t, strike, strike + 0.3);
  return (
    <div style={{ position: "absolute", left: x - 160, top: y, width: 320, display: "flex", justifyContent: "center", opacity: o * (1 - 0.35 * s) }}>
      <div style={{ position: "relative", ...F, fontWeight: 700, fontSize: 64, color: RED, border: `7px solid ${RED}`, borderRadius: 18, padding: "0 22px", rotate: "-10deg",
        scale: String(1.6 - 0.6 * p), background: "rgba(255,250,240,0.92)" }}>
        BARU?
        {s > 0.01 && <div style={{ position: "absolute", left: 8, top: "48%", height: 10, width: `calc(${s * 100}% - 16px)`, background: INK, borderRadius: 5 }} />}
      </div>
    </div>
  );
};

export const _U = [GREEN];
