// HUD (dari #63/#64, tanpa balon dialog) #65 (diam di layar) + label-dunia (posisi ikut benda, ukuran tetap) + balon dialog. Teks Latin Fredoka, Arab Amiri.
// Zona: judul y 290–440 · jendela kamera 480–1180 · pill ±1190 · caption 1300–1420 · x ≥ 940 dan 480 px bawah tanpa teks.
// Rambu: coret = SATU garis; tanpa panah; tanpa bintang 4/6 sudut (kilau pakai bintang 5).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, Stars, Rays, glow, textGlow, W, H, NIGHT } from "./env";
import { AMIRI, FREDOKA, ShareIcon } from "./ill";
import { inkText, INK, Bean } from "./toon";
import { Cam, scr } from "./cam";
import { ramp, win, pulse, cl, BACK, star5 } from "./util";
import { Wd } from "./timing";

export const YEL = "#FFD23A", RED = "#FF5A4A", GREEN = "#7CF0A8", BLUE = "#9fdcff";
export const F: React.CSSProperties = { fontFamily: FREDOKA };
const NB = " ";
const SAW = () => <span style={{ fontFamily: AMIRI, fontWeight: 400 }}>ﷺ</span>;

/** teks dengan *sorotan* dan | = baris baru; "ﷺ" dirender Amiri */
const rich = (s: string, hi: string) =>
  s.split("|").map((line, li) => (
    <div key={li}>
      {line.split("*").map((seg, i) => {
        const parts = seg.replace(/_/g, NB).split("ﷺ");
        const body = parts.map((p, j) => <React.Fragment key={j}>{p}{j < parts.length - 1 ? <SAW /> : null}</React.Fragment>);
        return i % 2 ? <span key={i} style={{ color: hi }}>{body}</span> : <React.Fragment key={i}>{body}</React.Fragment>;
      })}
    </div>
  ));

export const Title: React.FC<{ t: number; a: number; b: number; text: string; top?: number; size?: number; hi?: string; color?: string; plate?: boolean }> = ({ t, a, b, text, top = 312, size = 64, hi = YEL, color = "#FFFFFF", plate = false }) => {
  const o = t < a || t > b ? 0 : ramp(t, a, a + 0.18) * (1 - ramp(t, b - 0.2, b));
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  return (
    <div style={{ position: "absolute", top, left: 75, width: 860, textAlign: "center", opacity: o, scale: String(0.8 + 0.2 * p) }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, lineHeight: 1.12, color, textShadow: inkText(6),
        ...(plate ? { display: "inline-block", padding: "10px 30px 14px", borderRadius: 30, background: "rgba(10,8,24,0.78)", boxShadow: "0 8px 30px rgba(0,0,0,0.35)" } : {}) }}>{rich(text, hi)}</div>
    </div>
  );
};

export const Pill: React.FC<{ t: number; a: number; b: number; top: number; children: React.ReactNode; color?: string; size?: number; x?: number }> = ({ t, a, b, top, children, color = C.goldHi, size = 32, x = 505 }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.35, BACK);
  return (
    <div style={{ position: "absolute", top, left: x - 430, width: 860, display: "flex", justifyContent: "center", opacity: o, scale: String(0.85 + 0.15 * p) }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, color, padding: "8px 26px", borderRadius: 999, background: "rgba(8,8,24,0.88)", border: `2px solid ${color}66`, whiteSpace: "nowrap", textAlign: "center", display: "flex", alignItems: "center", gap: 12 }}>{children}</div>
    </div>
  );
};

export const Chip: React.FC<{ t: number; a: number; b: number; top: number; children: React.ReactNode; bg?: string; fg?: string; size?: number; x?: number }> = ({ t, a, b, top, children, bg = "#FFE7A3", fg = "#1A1020", size = 36, x = 505 }) => {
  const o = win(t, a, b, 0.22);
  if (o <= 0.01) return null;
  const p = ramp(t, a - 0.05, a + 0.3, BACK);
  return (
    <div style={{ position: "absolute", top, left: x - 320, width: 640, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, color: fg, background: bg, padding: "6px 24px", borderRadius: 999, border: `5px solid ${INK}`,
        boxShadow: `0 6px 0 ${INK}`, scale: String(0.5 + 0.5 * p), whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 10 }}>{children}</div>
    </div>
  );
};

export const Stamp: React.FC<{ t: number; a: number; b: number; top: number; text: string; color?: string; rot?: number; size?: number }> = ({ t, a, b, top, text, color = GREEN, rot = -6, size = 60 }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.3, BACK);
  return (
    <div style={{ position: "absolute", top, left: 75, width: 860, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, lineHeight: 1.1, color, padding: "10px 30px", border: `8px solid ${color}`, borderRadius: 20, background: "rgba(10,6,10,0.84)",
        rotate: `${rot}deg`, scale: String(1 + 0.45 * (1 - p)), textAlign: "center", textShadow: `0 0 18px ${color}88` }}>{text.split("|").map((l, i) => <div key={i}>{l}</div>)}</div>
    </div>
  );
};

/** chip nama menempel di titik dunia (tanpa garis), ukuran tetap; memudar saat kamera bergerak cepat */
/** chip nama menempel di titik dunia. edge = chip tokoh yang TIDAK digambar: tidak pernah ditahan (clamp) di tepi layar;
 *  memudar saat titiknya keluar bingkai, supaya chip tidak "mampir" di dekat sosok lain. */
export const NameTag: React.FC<{ t: number; c: Cam; a: number; b: number; wx: number; wy: number; text: React.ReactNode; bg: string; size?: number; fade?: number; dy?: number; edge?: boolean }> = ({ t, c, a, b, wx, wy, text, bg, size = 34, fade = 1, dy = -36, edge = false }) => {
  const [px, py] = scr(c, wx, wy);
  // chip tokoh tak digambar (edge): tanpa clamp, pudar di tepi. Chip sosok yang digambar: boleh di-clamp ke zona aman,
  // tetapi hilang bila kepalanya sudah jauh di luar bingkai (supaya tidak menumpuk/terlepas dari sosoknya).
  const ef = edge ? cl((px - 150) / 60) * cl((930 - px) / 60) : cl((px + 30) / 60) * cl((1010 - px) / 60);
  const o = (t < a || t > b ? 0 : ramp(t, a, a + 0.18) * (1 - ramp(t, b - 0.2, b))) * fade * ef;
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.35, BACK);
  const x = edge ? px : cl(px, 170, 770);
  return (
    <div style={{ position: "absolute", left: x - 300, top: py + dy - size * 1.3, width: 600, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ ...F, fontWeight: 700, fontSize: size, color: "#120A1A", background: bg, padding: "4px 20px", borderRadius: 999, border: `4px solid ${INK}`,
        boxShadow: `0 5px 0 ${INK}`, scale: String(0.6 + 0.4 * p), whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 8 }}>{text}</div>
    </div>
  );
};

/** label-dunia dengan garis penunjuk (garis lurus satu arah, tanpa kepala panah) */
export const WLabel: React.FC<{ t: number; c: Cam; a: number; b: number; wx: number; wy: number; dx: number; dy: number; text: string; color?: string; size?: number; fade?: number }> = ({
  t, c, a, b, wx, wy, dx, dy, text, color = YEL, size = 36, fade = 1,
}) => {
  const o = (t < a || t > b ? 0 : ramp(t, a, a + 0.18) * (1 - ramp(t, b - 0.2, b))) * fade;
  if (o <= 0.01) return null;
  const [px, py] = scr(c, wx, wy);
  const p = ramp(t, a, a + 0.35, BACK);
  const wEst = text.length * size * 0.58 + 52;
  const lx = cl(px + dx, 30 + wEst / 2, 925 - wEst / 2), ly = py + dy;
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>
        <path d={`M${px},${py} L${lx},${ly}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${px},${py} L${lx},${ly}`} stroke={color} strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={px} cy={py} r={9 + 3 * Math.sin(t * 6)} fill={color} stroke={INK} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: lx - 300, top: ly - size * 0.75, width: 600, display: "flex", justifyContent: "center", opacity: o }}>
        <div style={{ ...F, fontWeight: 700, fontSize: size, color, background: "rgba(10,8,24,0.9)", border: `3px solid ${color}`, borderRadius: 16, padding: "4px 18px", whiteSpace: "nowrap",
          scale: String(0.6 + 0.4 * p), boxShadow: `0 5px 0 ${INK}` }}>{text}</div>
      </div>
    </>
  );
};

// ---------- hook: 2 kalimat, tampil SATU per SATU (kalimat 1 penuh sejak frame 0) ----------
export const HookText: React.FC<{ t: number; s2: number; end: number; kSetahun: number }> = ({ t, s2, end, kSetahun }) => {
  const o1 = 1 - ramp(t, s2 - 0.2, s2);
  const o2 = ramp(t, s2 - 0.05, s2 + 0.15) * (1 - ramp(t, end - 0.25, end));
  const L: React.CSSProperties = { fontSize: 66, lineHeight: 1.12, textShadow: inkText(6), whiteSpace: "nowrap" };
  const box: React.CSSProperties = { position: "absolute", top: 300, left: 75, width: 860, textAlign: "center", ...F, fontWeight: 700, color: "#FFFFFF" };
  const k = pulse(t, kSetahun, 0.9);
  return (
    <>
      {o1 > 0.01 && (
        <div style={{ ...box, opacity: o1 }}>
          <div style={L}>Satu <span style={{ color: YEL }}>prank</span> yang membuat</div>
          <div style={L}>Nabi <SAW /> dan para sahabat</div>
          <div style={L}>tertawa selama <span style={{ color: YEL }}>setahun.</span></div>
        </div>
      )}
      {o2 > 0.01 && (
        <div style={{ ...box, top: 330, opacity: o2, scale: String(0.9 + 0.1 * ramp(t, s2 - 0.05, s2 + 0.3, BACK)) }}>
          <div style={{ ...L, fontSize: 84 }}>Iya, <span style={{ color: YEL, display: "inline-block", transform: `scale(${1 + 0.12 * k})` }}>setahun penuh.</span></div>
        </div>
      )}
    </>
  );
};

// ---------- kalender 12 bulan ----------
export const Calendar12: React.FC<{ t: number; a: number; b: number; flips: number[]; x?: number; top?: number }> = ({ t, a, b, flips, x = 110, top = 476 }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const done = flips.filter((f) => t >= f);
  const n = Math.max(1, done.length);
  const last = done.length ? done[done.length - 1] : -9;
  const fl = 1 - ramp(t, last, last + 0.12);
  const full = n >= 12;
  return (
    <div style={{ position: "absolute", left: x, top, width: 180, height: 206, opacity: o, scale: String(0.7 + 0.3 * ramp(t, a, a + 0.35, BACK)) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: "#fffaf0", border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}${full ? `, 0 0 30px ${YEL}` : ""}` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 180, height: 58, borderRadius: "22px 22px 0 0", background: RED, borderBottom: `5px solid ${INK}`, ...F, fontWeight: 700, fontSize: 32, color: "#fff", textAlign: "center", lineHeight: "56px" }}>BULAN</div>
      {[48, 114].map((xx) => <div key={xx} style={{ position: "absolute", left: xx, top: -22, width: 18, height: 18, borderRadius: "9px 9px 0 0", background: "#8a8aa0", border: `4px solid ${INK}`, borderBottom: "none" }} />)}
      <div style={{ position: "absolute", left: 0, top: 62, width: 180, height: 136, ...F, fontWeight: 700, fontSize: 104, color: full ? "#C0392B" : INK, textAlign: "center", lineHeight: "136px", transform: `scaleY(${1 - 0.6 * fl})` }}>{n}</div>
    </div>
  );
};

// ---------- peta strip: Madinah ··· Bushra (Syam), unta kecil berjalan ----------
export const MapStrip: React.FC<{ t: number; a: number; b: number; walk0: number }> = ({ t, a, b, walk0 }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, walk0, walk0 + 2.6, (x) => x);
  const x0 = 120, x1 = 700, ym = 98;
  const route = (u: number) => [x0 + (x1 - x0) * u, ym - 34 * Math.sin(Math.PI * u)] as const;
  const pts = Array.from({ length: 41 }, (_, i) => route(i / 40));
  const [cx, cy] = route(p);
  return (
    <div style={{ position: "absolute", left: 110, top: 284, width: 820, height: 176, opacity: o, scale: String(0.9 + 0.1 * ramp(t, a, a + 0.35, BACK)),
      borderRadius: 26, background: "linear-gradient(180deg, rgba(244,226,186,0.97), rgba(226,196,146,0.97))", border: `5px solid ${INK}`, boxShadow: `0 8px 0 ${INK}` }}>
      <svg width={820} height={176} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={"M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")} stroke="#8a5a2e" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" fill="none" />
        <path d={"M" + pts.slice(0, Math.max(2, Math.round(p * 40) + 1)).map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")} stroke="#C0392B" strokeWidth={6} strokeLinecap="round" fill="none" />
        <circle cx={x0} cy={ym} r={13} fill="#2E7D5B" stroke={INK} strokeWidth={4} />
        <circle cx={x1} cy={ym} r={13} fill="#C0392B" stroke={INK} strokeWidth={4} />
        <g transform={`translate(${cx} ${cy - 8})`}>
          <path d="M-26,0 C-26,-14 -16,-24 -4,-22 C2,-34 14,-34 18,-22 C24,-22 28,-30 30,-38 L36,-38 C38,-30 34,-16 26,-8 L26,8 L20,8 L18,-4 L-14,-4 L-16,8 L-22,8 Z" fill="#c99a5e" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: x0 - 100, top: 120, width: 200, textAlign: "center", ...F, fontWeight: 700, fontSize: 30, color: INK }}>Madinah</div>
      <div style={{ position: "absolute", left: x1 - 130, top: 120, width: 260, textAlign: "center", ...F, fontWeight: 700, fontSize: 30, color: INK }}>Bushra (Syam)</div>
      <div style={{ position: "absolute", left: 0, top: 10, width: 820, textAlign: "center", ...F, fontWeight: 600, fontSize: 24, color: "#6a4422" }}>perjalanan dagang</div>
    </div>
  );
};

// ---------- kartu tebakan (twist): karung bergeser ke balik batu, lalu dicoret SATU garis ----------
export const ArabCard: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.45, BACK);
  return (
    <div style={{ position: "absolute", left: 95, top: 292, width: 830, opacity: o, scale: String(0.9 + 0.1 * p), padding: "22px 26px 20px", borderRadius: 30,
      background: "rgba(10,8,26,0.9)", border: `2px solid ${C.goldHi}`, boxShadow: `0 0 34px ${C.gold}44` }}>
      <div style={{ ...F, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: C.gold, textAlign: "center", marginBottom: 18 }}>LAFAZ RIWAYAT</div>
      <div style={{ fontFamily: AMIRI, fontWeight: 700, fontSize: 56, lineHeight: 1.7, color: C.goldHi, textAlign: "center", direction: "rtl", whiteSpace: "nowrap", textShadow: `0 0 18px ${C.gold}66` }}>
        فَضَحِكَ مِنْهَا النَّبِيُّ ﷺ وَأَصْحَابُهُ حَوْلًا
      </div>
      <div style={{ ...F, fontWeight: 600, fontSize: 32, lineHeight: 1.25, color: C.text, textAlign: "center", marginTop: 8 }}>
        "Maka Nabi <SAW /> dan para sahabatnya menertawakannya <span style={{ color: YEL }}>setahun</span>."
      </div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 14 }}>
        <div style={{ ...F, fontWeight: 700, fontSize: 26, color: "#1A1020", background: C.gold, padding: "4px 20px", borderRadius: 999, border: `4px solid ${INK}` }}>HR Ahmad 26687 · sanad dha'if</div>
      </div>
    </div>
  );
};

// ---------- kartu hadis pelajaran ----------
export const HadithCard: React.FC<{ t: number; a: number; b: number; top: number; text: string; src: string }> = ({ t, a, b, top, text, src }) => {
  const o = win(t, a, b, 0.25);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  return (
    <div style={{ position: "absolute", left: 110, top, width: 800, opacity: o, translate: `${(1 - p) * -40}px 0`, padding: "14px 24px 14px", borderRadius: 26,
      background: "rgba(10,8,26,0.9)", border: `2px solid ${GREEN}88`, boxShadow: `0 0 22px ${GREEN}33`, textAlign: "center" }}>
      <div style={{ ...F, fontWeight: 600, fontSize: 34, lineHeight: 1.22, color: C.text }}>"{text}"</div>
      <div style={{ ...F, fontWeight: 700, fontSize: 24, color: GREEN, marginTop: 6 }}>{src.split("ﷺ").map((p, j, arr) => <React.Fragment key={j}>{p}{j < arr.length - 1 ? <SAW /> : null}</React.Fragment>)}</div>
    </div>
  );
};

// ---------- caption per pembicara ----------
export const makeGroups = (words: Wd[], from: number) => {
  const g: Wd[][] = [];
  let cur: Wd[] = [];
  const ws = words.filter((w) => w.w && w.s >= from - 0.05);
  ws.forEach((w, i, arr) => {
    cur.push(w);
    const next = arr[i + 1];
    if (!next || cur.length >= 4 || /[.,?!:…]["'”]*$/.test(w.w) || next.s - w.e > 0.35 || (next.k ?? "") !== (w.k ?? "") || /^["“]/.test(next.w)) { g.push(cur); cur = []; }
  });
  return g;
};
export const Captions: React.FC<{ t: number; groups: Wd[][]; hide: [number, number][]; end: number }> = ({ t, groups, hide, end }) => {
  if (t >= end - 0.1 || hide.some(([a, b]) => t >= a && t < b)) return null;
  const grp = groups.find((g, i) => t >= g[0].s - 0.05 && t < (groups[i + 1]?.[0].s ?? 999) - 0.05 && t < g[g.length - 1].e + 0.6);
  if (!grp) return null;
  const pop = ramp(t, grp[0].s - 0.05, grp[0].s + 0.15, BACK);
  const sp = undefined as undefined | { name: string; col: string; soft: string };
  return (
    <div style={{ position: "absolute", bottom: 516, left: 100, width: 820, textAlign: "center", scale: String(0.92 + 0.08 * pop), opacity: pop }}>
      {sp && (
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div style={{ ...F, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: "#120A1A", background: sp.col, padding: "3px 14px", borderRadius: 999 }}>{sp.name.toUpperCase()}</div>
        </div>
      )}
      <span style={{ ...F, fontWeight: 700, fontSize: 46, lineHeight: 1.3, padding: "10px 24px", borderRadius: 22,
        background: "rgba(6,8,20,0.8)", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", border: sp ? `2px solid ${sp.col}88` : undefined }}>
        {grp.map((w, i) => {
          const on = t >= w.s - 0.03 && t < w.e + 0.08;
          const base = sp ? sp.soft : C.text, hot = sp ? sp.col : C.gold;
          const isSaw = w.w.includes("ﷺ");
          return (
            <React.Fragment key={i}>
              <span style={{ color: on ? hot : base, opacity: t >= w.s - 0.03 ? 1 : 0.55, whiteSpace: "nowrap", textShadow: on ? `0 0 18px ${hot}aa` : "none",
                fontFamily: isSaw ? AMIRI : undefined, fontWeight: isSaw ? 400 : undefined }}>{w.w.replace(/"/g, "")}</span>
              {i < grp.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </span>
    </div>
  );
};

export const Progress: React.FC<{ t: number; end: number; marks: number[] }> = ({ t, end, marks }) => {
  const p = Math.min(t / end, 1);
  return (
    <div style={{ position: "absolute", left: 100, top: 230, width: 800, opacity: 1 - ramp(t, end, end + 0.4) }}>
      <div style={{ height: 6, borderRadius: 3, background: "rgba(255,231,163,0.25)" }} />
      <div style={{ position: "absolute", top: 0, height: 6, width: 800 * p, borderRadius: 3, background: `linear-gradient(90deg, #E8813A, ${C.goldHi})`, boxShadow: `0 0 14px ${C.gold}` }} />
      {marks.map((m) => (
        <div key={m} style={{ position: "absolute", left: (m / end) * 800 - 5, top: -3, width: 12, height: 12, borderRadius: 6, background: t >= m ? C.gold : "#0E1430", border: `2px solid ${t >= m ? C.gold : C.muted}` }} />
      ))}
    </div>
  );
};
export const Watermark: React.FC<{ t: number; end: number }> = ({ t, end }) => (
  <div style={{ position: "absolute", left: 100, top: 248, display: "flex", alignItems: "center", gap: 10, opacity: ramp(t, 1.8, 2.4) * (1 - ramp(t, end - 0.3, end)) }}>
    <Img src={staticFile("logo.png")} style={{ width: 28, height: 28 }} />
    <div style={{ ...F, fontWeight: 700, fontSize: 20, color: C.text, textShadow: "0 2px 8px #000" }}>Muslim Leveling</div>
  </div>
);
// END CARD LAMA (#64–#77): ajakan aplikasi. Sejak 29 Nov digantikan EndCard (follow) di bawah; simpan bila user minta lagi.
// Dulu: standar sejak #64 (user 25 Nov: SEMUA video): logo + nama + ajakan aplikasi. Teks saja, TANPA logo Google Play/merek lain. END_CARD = 5.0 dtk.
export const EndCardApp: React.FC<{ t: number; end: number }> = ({ t, end }) => {
  const g = ramp(t, end, end + 0.7, BACK);
  const pop = (a: number) => ({ opacity: ramp(t, a, a + 0.3), scale: String(0.82 + 0.18 * ramp(t, a, a + 0.45, BACK)) });
  const Row: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
    <div style={{ position: "absolute", left: 140, top: y, width: 760, height: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>
  );
  const arrow = 6 * Math.sin(Math.max(0, t - end - 2.0) * 6);
  return (
    <AbsoluteFill style={{ background: NIGHT.top }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NIGHT.top}, ${NIGHT.mid} 60%, #2A3466)` }} />
      <Stars t={t} o={0.8} n={90} />
      <Rays t={t} x={520} y={640} o={0.3 * g} />
      <Row y={640} style={{ opacity: g, scale: String(0.4 + 0.6 * g) }}><Img src={staticFile("logo.png")} style={{ width: 330, height: 330, filter: glow(C.gold, 0.6) }} /></Row>
      <Row y={880} style={{ opacity: ramp(t, end + 0.35, end + 0.8) }}><div style={{ ...F, fontWeight: 700, fontSize: 80, color: C.text, textShadow: textGlow(C.gold) }}>Muslim Leveling</div></Row>
      <Row y={1040} style={pop(end + 0.9)}><div style={{ ...F, fontWeight: 700, fontSize: 64, color: "#FFFFFF", textShadow: inkText(6), whiteSpace: "nowrap" }}>Ingin lebih rajin shalat?</div></Row>
      <Row y={1170} style={pop(end + 1.5)}>
        <div style={{ ...F, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: C.text, textAlign: "center", textShadow: inkText(4) }}>
          Download aplikasi <span style={{ color: C.goldHi, fontWeight: 700 }}>Muslim Leveling</span><br />di Play Store
        </div>
      </Row>
      <Row y={1330} style={pop(end + 2.0)}>
        <div style={{ ...F, fontWeight: 700, fontSize: 36, color: "#1A1020", background: C.gold, padding: "12px 34px", borderRadius: 999, boxShadow: `0 0 30px ${C.gold}88`, display: "flex", alignItems: "center", gap: 14 }}>
          <svg width={34} height={38} viewBox="0 0 34 38" style={{ translate: `0 ${arrow}px` }}>
            <path d="M17,2 L17,24 M7,15 L17,25 L27,15" stroke="#1A1020" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M4,34 L30,34" stroke="#1A1020" strokeWidth={6} strokeLinecap="round" />
          </svg>
          Download sekarang
        </div>
      </Row>
    </AbsoluteFill>
  );
};

// END CARD STANDAR sejak 29 Nov 2026 (user: "iya ganti mulai video berikutnya"): CTA follow untuk TikTok/IG/YT/FB, teks saja TANPA TTS. Pertama dipakai #77.
// Waktu pop sama dengan EndCard lama (end+0.9 / +1.5 / +2.0) supaya SFX di timeline tetap pas. Tombol tanpa tanda + (lonceng saja).
export const EndCard: React.FC<{ t: number; end: number }> = ({ t, end }) => {
  const g = ramp(t, end, end + 0.7, BACK);
  const pop = (a: number) => ({ opacity: ramp(t, a, a + 0.3), scale: String(0.82 + 0.18 * ramp(t, a, a + 0.45, BACK)) });
  const Row: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
    <div style={{ position: "absolute", left: 140, top: y, width: 760, height: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>
  );
  const ring = Math.max(0, t - end - 2.2);
  const bell = 14 * Math.sin(ring * 9) * Math.exp(-((ring % 1.2) * 2.2)) * (ring > 0 ? 1 : 0);
  const k = ring > 0 ? 0.5 + 0.5 * Math.sin(ring * 4) : 0;
  return (
    <AbsoluteFill style={{ background: NIGHT.top }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NIGHT.top}, ${NIGHT.mid} 60%, #2A3466)` }} />
      <Stars t={t} o={0.8} n={90} />
      <Rays t={t} x={520} y={560} o={0.3 * g} />
      <Row y={560} style={{ opacity: g, scale: String(0.4 + 0.6 * g) }}><Img src={staticFile("logo.png")} style={{ width: 240, height: 240, filter: glow(C.gold, 0.6) }} /></Row>
      <Row y={740} style={{ opacity: ramp(t, end + 0.35, end + 0.8) }}><div style={{ ...F, fontWeight: 700, fontSize: 62, color: C.text, textShadow: textGlow(C.gold) }}>Muslim Leveling</div></Row>
      <Row y={900} style={pop(end + 0.9)}><div style={{ ...F, fontWeight: 700, fontSize: 92, color: "#FFFFFF", textShadow: inkText(7), whiteSpace: "nowrap" }}>Follow akun ini</div></Row>
      <Row y={1080} style={pop(end + 1.5)}>
        <div style={{ ...F, fontWeight: 600, fontSize: 48, lineHeight: 1.28, color: C.text, textAlign: "center", textShadow: inkText(4) }}>
          untuk belajar Islam setiap hari,<br />biar kamu <span style={{ color: C.goldHi, fontWeight: 700 }}>makin pintar</span><br />dan makin dekat sama Allah.
        </div>
      </Row>
      <Row y={1300} style={pop(end + 2.0)}>
        <div style={{ ...F, fontWeight: 700, fontSize: 44, color: "#1A1020", background: C.gold, padding: "14px 44px", borderRadius: 999, boxShadow: `0 0 ${24 + 24 * k}px ${C.gold}99`, display: "flex", alignItems: "center", gap: 16, scale: String(1 + 0.04 * k) }}>
          <svg width={40} height={44} viewBox="0 0 40 44" style={{ rotate: `${bell}deg`, transformOrigin: "50% 8%" }}>
            <path d="M20,4 C29,4 33,11 33,19 L33,27 L37,33 L3,33 L7,27 L7,19 C7,11 11,4 20,4 Z" fill="#1A1020" />
            <circle cx={20} cy={38} r={4.5} fill="#1A1020" />
          </svg>
          Follow
        </div>
      </Row>
    </AbsoluteFill>
  );
};

// ---------- CTA: HP + pesawat kertas → teman yang tertawa ----------
export const FriendCard: React.FC<{ t: number; a: number; b: number; x: number; y: number; hit: number }> = ({ t, a, b, x, y, hit }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const p = ramp(t, a, a + 0.4, BACK);
  const k = pulse(t, hit, 0.8);
  const laughing = t > hit;
  return (
    <div style={{ position: "absolute", left: x - 150, top: y - 150, width: 300, height: 300, opacity: o, scale: String((0.5 + 0.5 * p) * (1 + 0.08 * k)) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 150, background: "radial-gradient(circle at 50% 40%, #ffe7b0, #f2a65a)", border: `6px solid ${INK}`, boxShadow: `0 8px 0 ${INK}, 0 0 ${20 + 30 * k}px ${YEL}` }} />
      <svg width={300} height={300} style={{ position: "absolute", left: 0, top: 0, borderRadius: 150, overflow: "hidden" }}>
        <Bean x={150} y={300} s={0.68} L="day" pose={laughing ? "laugh" : "phone"} t={t} seed={3} hat="peci" robe="#5a7ab8" />
      </svg>
      {laughing && <div style={{ position: "absolute", left: 170, top: -10, ...F, fontWeight: 700, fontSize: 44, color: "#fff", textShadow: inkText(5), rotate: "10deg", opacity: ramp(t, hit, hit + 0.2) }}>haha</div>}
    </div>
  );
};
export const Phone: React.FC<{ t: number; a: number; b: number; kirim: number; target: readonly [number, number]; fly: number }> = ({ t, a, b, kirim, target, fly }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const sl = ramp(t, a, a + 0.45, BACK);
  const px = 100, py = 560 + (1 - sl) * 300;
  const btn = pulse(t, kirim, 0.6);
  const fp = ramp(t, fly, fly + 0.85, (x) => x);
  const sx = px + 105, sy = py + 372;
  const fx = sx + (target[0] - sx) * fp, fy = sy + (target[1] - sy) * fp - Math.sin(Math.PI * fp) * 220;
  return (
    <>
      <div style={{ position: "absolute", left: px, top: py, width: 210, height: 430, borderRadius: 34, background: "#14121e", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}, 0 0 0 3px #5a5470 inset`, opacity: o }}>
        <div style={{ position: "absolute", left: 12, top: 30, width: 174, height: 300, borderRadius: 14, overflow: "hidden", background: "linear-gradient(180deg, #2a2862, #b65e7c 60%, #ffa864)" }}>
          <svg width={174} height={300} viewBox="0 0 174 300">
            <path d="M0,230 C40,214 90,206 174,222 L174,300 L0,300 Z" fill="#9a4a50" />
            <g transform="translate(58 232) scale(0.22)"><path d="M-30,-246 L30,-246 C58,-180 70,-92 74,-26 L-74,-26 C-70,-92 -58,-180 -30,-246 Z M0,-350 C38,-352 56,-322 54,-294 C52,-262 30,-244 0,-244 C-30,-244 -52,-262 -54,-294 C-56,-322 -38,-352 0,-350 Z" fill="#FFA24A" /></g>
            <g transform="translate(118 232) scale(0.24)"><path d="M-26,-246 L26,-246 C44,-180 52,-92 56,-26 L-56,-26 C-52,-92 -44,-180 -26,-246 Z M0,-350 C38,-352 56,-322 54,-294 C52,-262 30,-244 0,-244 C-30,-244 -52,-262 -54,-294 C-56,-322 -38,-352 0,-350 Z" fill="#4FE0CF" /></g>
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
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(${fx} ${fy}) rotate(${-20 + 40 * fp}) scale(${1.2 - 0.5 * fp})`}>
            <path d="M-30,10 L34,-18 L4,26 L-4,12 Z" fill="#ffffff" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {new Array(6).fill(0).map((_, i) => {
            const q = Math.max(0, fp - i * 0.04);
            const tx = sx + (target[0] - sx) * q, ty = sy + (target[1] - sy) * q - Math.sin(Math.PI * q) * 220;
            return <circle key={i} cx={tx} cy={ty} r={5 - i * 0.6} fill={YEL} opacity={0.7 - i * 0.1} />;
          })}
        </svg>
      )}
    </>
  );
};
export const ShareCard: React.FC<{ t: number; a: number; b: number; beat: number }> = ({ t, a, b, beat }) => {
  const o = win(t, a, b, 0.3);
  if (o <= 0.01) return null;
  const k = pulse(t, beat, 0.8);
  return (
    <div style={{ position: "absolute", top: 300, left: 100, width: 820, display: "flex", alignItems: "center", gap: 22, padding: "18px 28px", borderRadius: 30, background: "rgba(10,10,34,0.92)",
      border: `2px solid ${C.gold}`, boxShadow: `0 0 ${20 + 30 * k}px ${C.gold}66`, opacity: o, scale: String(0.9 + 0.1 * ramp(t, a, a + 0.4, BACK)) }}>
      <div style={{ width: 66, height: 66, flexShrink: 0, scale: String(1 + 0.2 * k) }}><ShareIcon /></div>
      <div style={{ ...F, fontWeight: 700, fontSize: 38, lineHeight: 1.2, color: C.text }}>Kirim ke temanmu yang <span style={{ color: C.goldHi }}>paling suka bercanda</span></div>
    </div>
  );
};
export const Sparkles: React.FC<{ t: number; at: number; pts: [number, number][]; size?: number }> = ({ t, at, pts, size = 22 }) => (
  <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
    {pts.map(([x, y], i) => {
      const k = Math.sin(Math.PI * ramp(t, at + i * 0.08, at + 0.7 + i * 0.08, (u) => u));
      return k > 0.01 ? <path key={i} d={star5(x, y, size * k + 4)} fill="#fff3b0" stroke={INK} strokeWidth={3} opacity={k} /> : null;
    })}
  </svg>
);
export const Flash: React.FC<{ t: number; at: number; dur?: number; color?: string }> = ({ t, at, dur = 0.5, color = "#fff8e8" }) => {
  const k = t < at ? 0 : Math.max(0, 1 - (t - at) / dur);
  return k > 0.01 ? <AbsoluteFill style={{ background: color, opacity: 0.75 * k }} /> : null;
};
