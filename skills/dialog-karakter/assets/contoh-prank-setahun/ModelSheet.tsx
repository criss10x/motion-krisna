// Lembar karakter #63: tiap tokoh dalam 3 pose + perbandingan tinggi + penanda tokoh yang tidak digambar.
// Semua figur diambil dari chars.tsx (desain dikunci), jadi lembar ini = acuan QA tiap adegan.
import React from "react";
import { AbsoluteFill } from "remotion";
import { AMIRI, FREDOKA } from "./ill";
import { BigCamel } from "./camel";
import { LOOK, SPK, SpkId, Nuaiman, Suwaibith, Pedagang, PedagangLain, Sahabat, DudukTokoh, TendaKosong, PintuCahaya } from "./chars";

const W = 1080, H = 1920, T = 1.37;
const F: React.CSSProperties = { fontFamily: FREDOKA };
const ROWS = [150, 560, 970];
const RH = 400, BASE = 366;
const PX = [470, 690, 912];
const SC = 0.54;
const GOLD = "#E9C46A";

const Chip: React.FC<{ x: number; y: number; text: React.ReactNode; bg: string; size?: number }> = ({ x, y, text, bg, size = 34 }) => (
  <div style={{ ...F, position: "absolute", left: x, top: y, fontWeight: 700, fontSize: size, color: "#120A1A", background: bg, padding: "4px 20px", borderRadius: 999, letterSpacing: 1 }}>{text}</div>
);
const Bars: React.FC<{ col: string }> = ({ col }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 4, height: 24 }}>
    {[14, 22, 10, 18].map((h, i) => <div key={i} style={{ width: 5, height: h, borderRadius: 3, background: col }} />)}
  </div>
);
/** balon contoh (gaya balon video: kaca gelap, garis = warna tokoh, chip nama, indikator suara) */
const Bub: React.FC<{ spk: SpkId; text: string; cx: number; top: number; w: number; tip: [number, number] }> = ({ spk, text, cx, top, w, tip }) => {
  const sp = SPK[spk];
  const ws = text.split(" ");
  const left = cx - w / 2;
  const bottom = top + 108;
  return (
    <>
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={`M${tip[0] - 18},${bottom - 4} L${tip[0]},${tip[1]} L${tip[0] + 18},${bottom - 4} Z`} fill="rgba(12,8,24,0.92)" stroke={sp.col} strokeWidth={2.5} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", left, top, width: w, height: 108, boxSizing: "border-box", background: "linear-gradient(180deg, rgba(18,12,32,0.94), rgba(8,6,18,0.95))",
        border: `2.5px solid ${sp.col}`, borderRadius: 22, boxShadow: `0 0 22px ${sp.col}44`, padding: "8px 18px 10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <div style={{ ...F, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: "#120A1A", background: sp.col, padding: "2px 12px", borderRadius: 999 }}>{sp.name.toUpperCase()}</div>
          <Bars col={sp.col} />
        </div>
        <div style={{ ...F, fontWeight: 600, fontSize: 25, lineHeight: 1.22, color: sp.soft }}>
          {ws.map((x, i) => <React.Fragment key={i}><span style={{ color: i === ws.length - 1 ? sp.col : sp.soft, textShadow: i === ws.length - 1 ? `0 0 12px ${sp.col}aa` : "none" }}>{x}</span>{i < ws.length - 1 ? " " : ""}</React.Fragment>)}
        </div>
      </div>
    </>
  );
};
const Sw: React.FC<{ c: string; label: string }> = ({ c, label }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, ...F, fontSize: 20, color: "#d9d2ee" }}>
    <div style={{ width: 26, height: 26, borderRadius: 13, background: c, border: "2.5px solid #0b0a0c" }} />
    <span><b style={{ fontWeight: 600 }}>{label}</b> {c.toUpperCase()}</span>
  </div>
);

const INFO: { id: "NUAIMAN" | "SUWAIBITH" | "PEDAGANG"; voice: string; desc: string; poses: string[]; line: string }[] = [
  { id: "NUAIMAN", voice: "Suara: Puck", desc: "pendek & bulat (0,94×) · kantong kecil di pinggang", poses: ["diam", "bicara", "menahan tawa"], line: "Suwaibith, aku lapar. Beri aku makan." },
  { id: "SUWAIBITH", voice: "Suara: A Algenib · B Fenrir", desc: "tinggi & ramping (1,06×) · karung bekal; saat ditangkap: tali longgar di bahu", poses: ["diam (memeluk bekal)", "bicara (menolak)", "panik · tali longgar"], line: "Tidak. Tunggu Abu Bakar datang." },
  { id: "PEDAGANG", voice: "Suara: A Orus · B Charon", desc: "paling besar (1,10×) · tongkat unta pendek (mihjan), dipegang di ujung atas", poses: ["diam", "bicara", "santai bertongkat"], line: "Kami sudah diberi tahu soal kamu." },
];

export const ModelSheet: React.FC = () => {
  const L = "day" as const;
  const headTop = (id: "NUAIMAN" | "SUWAIBITH" | "PEDAGANG", base: number) => base - LOOK[id].k * 378 * SC - 6;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1b1830 0%, #2a2245 55%, #231d3a 100%)" }}>
      {/* judul */}
      <div style={{ ...F, position: "absolute", left: 0, top: 34, width: W, textAlign: "center", fontWeight: 700, fontSize: 52, color: "#FFE7A3", letterSpacing: 1 }}>LEMBAR KARAKTER · #63 PRANK SETAHUN</div>
      <div style={{ ...F, position: "absolute", left: 0, top: 100, width: W, textAlign: "center", fontWeight: 500, fontSize: 26, color: "#cfc7e6" }}>desain dikunci di semua adegan · tanpa wajah · rim = balon = chip = caption</div>
      {/* panel baris */}
      {ROWS.map((top, r) => (
        <div key={r} style={{ position: "absolute", left: 24, top, width: W - 48, height: RH, borderRadius: 26, background: "rgba(255,255,255,0.045)", border: "2px solid rgba(255,255,255,0.08)" }} />
      ))}
      <div style={{ position: "absolute", left: 24, top: 1380, width: W - 48, height: 272, borderRadius: 26, background: "rgba(255,255,255,0.045)", border: "2px solid rgba(255,255,255,0.08)" }} />
      {/* figur */}
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
        {ROWS.map((top, r) => {
          const base = top + BASE;
          return (
            <g key={r}>
              <path d={`M370,${base + 2} Q690,${base - 10} 1040,${base + 2} L1040,${base + 24} Q690,${base + 14} 370,${base + 24} Z`} fill="#d9b98a" opacity={0.5} />
              {r === 0 && <>
                <Nuaiman x={PX[0]} y={base} s={SC} L={L} t={T} pose="diam" />
                <Nuaiman x={PX[1]} y={base} s={SC} L={L} t={T} pose="bicara" aktif />
                <Nuaiman x={PX[2]} y={base} s={SC} L={L} t={T + 0.05} pose="tawa" />
              </>}
              {r === 1 && <>
                <Suwaibith x={PX[0]} y={base} s={SC} L={L} t={T} pose="diam" status="bekal" />
                <Suwaibith x={PX[1]} y={base} s={SC} L={L} t={T} pose="tolak" status="bekal" aktif />
                <Suwaibith x={PX[2]} y={base} s={SC} L={L} t={T + 0.11} pose="panik" status="tangkap" ropeTo={[150, -150]} />
              </>}
              {r === 2 && <>
                <Pedagang x={PX[0]} y={base} s={SC} L={L} t={T} pose="diam" />
                <Pedagang x={PX[1]} y={base} s={SC} L={L} t={T} pose="bicara" aktif />
                <Pedagang x={PX[2]} y={base} s={SC} L={L} t={T} pose="santai" />
              </>}
            </g>
          );
        })}
        {/* baris 4: perbandingan tinggi + figuran (skala sama) */}
        {(() => {
          const b = 1604, s = 0.42;
          return (
            <g>
              <path d={`M40,${b + 2} L1040,${b + 2} L1040,${b + 16} L40,${b + 16} Z`} fill="#d9b98a" opacity={0.45} />
              <Nuaiman x={110} y={b} s={s} L={L} t={T} />
              <Suwaibith x={210} y={b} s={s} L={L} t={T} status="bebas" />
              <Pedagang x={338} y={b} s={s} L={L} t={T} />
              <PedagangLain v={0} x={470} y={b} s={s} L={L} t={T} />
              <PedagangLain v={1} x={548} y={b} s={s} L={L} t={T} flip />
              <BigCamel x={660} y={b} s={0.19} L={L} t={T} />
              <Sahabat v={0} x={850} y={b} s={s} L={L} t={T} pose="duduk" />
              <DudukTokoh who="NUAIMAN" x={930} y={b} s={s} L={L} t={T} tawa />
              <Sahabat v={1} x={1004} y={b} s={s} L={L} t={T + 0.2} pose="duduktawa" flip />
            </g>
          );
        })()}
        {/* baris 5: penanda tokoh yang tidak digambar */}
        <TendaKosong x={190} y={1846} s={0.46} L={L} jejak={1} />
        <PintuCahaya x={800} y={1846} s={0.42} L={L} t={T} />
      </svg>
      {/* info tiap tokoh + balon contoh */}
      {INFO.map((it, r) => {
        const top = ROWS[r];
        const sp = SPK[it.id];
        const lk = LOOK[it.id];
        return (
          <React.Fragment key={it.id}>
            <Chip x={52} y={top + 26} text={sp.name} bg={sp.col} />
            <div style={{ ...F, position: "absolute", left: 56, top: top + 88, fontSize: 24, fontWeight: 600, color: "#FFE7A3" }}>{it.voice}</div>
            <div style={{ position: "absolute", left: 56, top: top + 134, display: "flex", flexDirection: "column", gap: 10 }}>
              <Sw c={lk.robe} label="jubah" />
              <Sw c={lk.turban} label={it.id === "PEDAGANG" ? "kain kepala" : "sorban"} />
              <Sw c={sp.col} label="rim/balon" />
            </div>
            <div style={{ ...F, position: "absolute", left: 56, top: top + 258, width: 300, fontSize: 20, lineHeight: 1.25, color: "#bdb5d8" }}>{it.desc}</div>
            {it.poses.map((pn, i) => (
              <div key={i} style={{ ...F, position: "absolute", left: PX[i] - 110, top: top + BASE + 2, width: 220, textAlign: "center", fontSize: 21, fontWeight: 600, color: "#e6e0f5" }}>{pn}</div>
            ))}
            <Bub spk={it.id} text={it.line} cx={PX[1] + 20} top={top + 8} w={372} tip={[PX[1] + 6, headTop(it.id, top + BASE)]} />
          </React.Fragment>
        );
      })}
      {/* label baris 4 */}
      <div style={{ ...F, position: "absolute", left: 48, top: 1392, fontSize: 22, fontWeight: 600, color: "#FFE7A3" }}>Perbandingan tinggi (skala sama) · figuran</div>
      {[[205, "Nu'aiman · Suwaibith · Pedagang"], [600, "pedagang lain (tanpa suara) + unta"], [905, "sahabat lain (lingkaran payoff)"]].map(([x, s], i) => (
        <div key={i} style={{ ...F, position: "absolute", left: (x as number) - 170, top: 1616, width: 340, textAlign: "center", fontSize: 19, fontWeight: 500, color: "#d9d2ee" }}>{s}</div>
      ))}
      {/* baris 5: kartu penanda */}
      <div style={{ ...F, position: "absolute", left: 48, top: 1664, fontSize: 22, fontWeight: 600, color: "#FF8F8F" }}>TIDAK DIGAMBAR (dan tidak disuarakan)</div>
      <Chip x={108} y={1700} text="Abu Bakar" bg={GOLD} size={26} />
      <div style={{ ...F, position: "absolute", left: 20, top: 1878, width: 440, textAlign: "center", fontSize: 19, color: "#d9d2ee" }}>tenda kosong + chip nama + jejak kaki</div>
      <Chip x={640} y={1666} text={<>Nabi Muhammad <span style={{ fontFamily: AMIRI, fontWeight: 400 }}>ﷺ</span></>} bg={GOLD} size={26} />
      <div style={{ ...F, position: "absolute", left: 540, top: 1878, width: 520, textAlign: "center", fontSize: 19, color: "#d9d2ee" }}>pintu bercahaya lembut · tanpa sosok · tanpa lingkaran</div>
    </AbsoluteFill>
  );
};
