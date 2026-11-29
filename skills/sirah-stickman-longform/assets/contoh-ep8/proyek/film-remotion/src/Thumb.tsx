// Thumbnail 1920x1080: gambar 2.1 tanpa teks (img/thumb/thumb-x.jpg) + teks besar Bangers di sepertiga kiri. Render: npx remotion still build ThumbA ../publishing/thumb-a.jpg
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { BANGERS, READEX, C, NurAt } from "./Fx";

// --- GANTI per episode: maks 3-4 kata besar + 1 label kecil; jangan mengulang judul video ---
export const THUMBS: Record<string, { img: string; big: string; small: string; size?: number; nur?: number[][] }> = {
  A: { img: "img/thumb/thumb-a.jpg", big: "DIMAKAN\nRAYAP", small: "KECUALI NAMA ALLAH", size: 230 },
  B: { img: "img/thumb/thumb-b.jpg", big: "3 TAHUN\nDIBOIKOT", small: "LAPAR DI LEMBAH SEMPIT", size: 220 },
};

export const Thumb: React.FC<{ v: string }> = ({ v }) => {
  const t = THUMBS[v];
  const size = t.size ?? 230;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Img src={staticFile(t.img)} style={{ width: 1920, height: 1080, objectFit: "cover", filter: "saturate(1.15) contrast(1.08)" }} />
      {t.nur ? <NurAt t0={-3} t1={99} pts={t.nur} seed="thumb" /> : null}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0) 60%)" }} />
      <div style={{ position: "absolute", left: 70, top: 60 }}>
        <div style={{ fontFamily: BANGERS, fontSize: size, lineHeight: 0.95, letterSpacing: 3, color: C.gold, transform: "rotate(-4deg)", whiteSpace: "pre-line",
          WebkitTextStroke: `${Math.round(size / 11)}px ${C.ink}`, paintOrder: "stroke fill", textShadow: `${size / 12}px ${size / 12}px 0 ${C.crimson}, 0 0 40px rgba(0,0,0,0.7)` }}>{t.big}</div>
        <div style={{ marginTop: 24, display: "inline-block", background: C.crimson, border: `6px solid ${C.ink}`, padding: "6px 26px", transform: "rotate(-3deg)",
          fontFamily: READEX, fontWeight: 700, fontSize: 62, color: C.ivory, letterSpacing: 2 }}>{t.small}</div>
      </div>
    </AbsoluteFill>
  );
};
