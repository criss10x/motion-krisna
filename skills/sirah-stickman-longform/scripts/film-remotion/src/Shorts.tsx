// 8 Shorts 9:16 (1080x1920): satu per segmen. Video 16:9 di tengah, hook besar di atas, CTA di akhir.
// Safe zone: teks penting di y 250–1440, kanan x≥940 dihindari untuk teks kecil, 480 px bawah kosong.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { BANGERS, READEX, C, useT } from "./Fx";
import { PARTS } from "./Full";
import { AMIRI } from "./Kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// satu Short per segmen: hook 2 baris (maks ±14 karakter per baris), sub kecil, latar = gambar kunci segmen itu
export const SHORTS: { seg: number; hook: string[]; sub: string; bg: string }[] = [
  { seg: 6, hook: ["TEMPAT TIDUR", "YANG BERPINDAH"], sub: "Cara Abu Thalib menjaga Nabi ﷺ", bg: "seg06/03-pindah" },
  { seg: 10, hook: ["LEMBARAN INI", "HARUS DIROBEK"], sub: "Lima orang melawan boikot Quraisy", bg: "seg10/01-seruan" },
  { seg: 11, hook: ["DIMAKAN RAYAP,", "KECUALI NAMA ALLAH"], sub: "Lembaran boikot di dalam Ka'bah", bg: "seg11/02-habis" },
];
export const SERIES = "KISAH HIDUP NABI ﷺ";   // label bawah: "<SERIES> · BAGIAN n/N"
export const shortDur = (seg: number) => PARTS[seg - 1].dur + 2.5;

export const Short: React.FC<{ i: number }> = ({ i }) => {
  const t = useT();
  const s = SHORTS[i];
  const P = PARTS[s.seg - 1];
  const end = shortDur(s.seg);
  const hookIn = interpolate(t, [0.1, 0.5], [0, 1], clamp);
  const cta = interpolate(t, [P.dur - 0.3, P.dur + 0.3], [0, 1], clamp);
  const out = interpolate(t, [end - 0.5, end], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0806" }}>
      <Img src={staticFile(`img/${s.bg}.jpg`)} style={{ position: "absolute", left: -1170, top: 0, width: 3420, height: 1920, objectFit: "cover",
        filter: "blur(28px) brightness(0.38) saturate(1.1)", transform: `scale(${1.05 + 0.03 * Math.sin(t * 0.3)})` }} />
      <div style={{ position: "absolute", left: 0, top: 640, width: 1920, height: 1080, transform: "scale(0.5625)", transformOrigin: "0 0",
        boxShadow: "0 0 0 6px #14100C", overflow: "hidden" }}>
        <P.C />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", opacity: hookIn, transform: `scale(${0.85 + 0.15 * hookIn})` }}>
        {s.hook.map((h, j) => (
          <div key={j} style={{ fontFamily: BANGERS, fontSize: j ? 120 : 104, lineHeight: 1.0, letterSpacing: 2, color: j ? C.gold : C.ivory,
            WebkitTextStroke: `9px ${C.ink}`, paintOrder: "stroke fill", textShadow: `8px 8px 0 ${C.crimson}` }}>{h}</div>
        ))}
        <div style={{ marginTop: 14, fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 40, color: C.ivory, letterSpacing: 2, textShadow: "0 3px 0 #000" }}>{s.sub}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: `${READEX}, ${AMIRI}`, fontWeight: 700, fontSize: 34, letterSpacing: 4,
        color: C.gold, opacity: 0.9 * (1 - cta) }}>{SERIES} · BAGIAN {s.seg}/{PARTS.length - 1}</div>
      <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${0.75 * cta})`, alignItems: "center", justifyContent: "center", opacity: cta }}>
        <div style={{ textAlign: "center", transform: `translateY(${(1 - cta) * 40}px)` }}>
          <div style={{ fontFamily: BANGERS, fontSize: 110, color: C.gold, WebkitTextStroke: `8px ${C.ink}`, paintOrder: "stroke fill", textShadow: `7px 7px 0 ${C.crimson}` }}>
            KISAH LENGKAPNYA
          </div>
          <div style={{ fontFamily: READEX, fontWeight: 700, fontSize: 46, color: C.ivory, marginTop: 10 }}>Tonton video panjangnya di channel</div>
          <Img src={staticFile("logo.png")} style={{ width: 150, height: 150, marginTop: 30 }} />
          <div style={{ fontFamily: READEX, fontWeight: 700, fontSize: 40, color: C.ivory, marginTop: 8 }}>Muslim Leveling</div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: out }} />
    </AbsoluteFill>
  );
};
