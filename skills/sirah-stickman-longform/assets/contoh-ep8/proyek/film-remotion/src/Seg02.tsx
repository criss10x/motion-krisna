import React from "react";
import cuesJson from "../public/cues/seg02.json";
import { Birds, Burst, C, Dust, Embers, FireGlow, GodRays, LocationCard, NurAt, Pop, SpeedLines, Stars, Wind } from "./Fx";
import { Drops, LampFlicker, SoundRings, Sparkle, TenseLines, Vignette } from "./Fx2";
import { ChapterTag, Cues, DalilCard, Quote, RefTag, Scene, SegmentFrame, Stamp, move, words } from "./Kit";
import { DaftarChip, Kamus, KartuTokoh, Perbandingan, RingkasanJudul, TahukahKamu } from "./Explain";
import { DuaArus, HargaNaik, HeatHaze, HitungHari, JalurSelundup, Leaves, LimaNama, LimaSuara, PetaLembah, Piagam, PohonKeluarga, StokMenipis, Termites, TukarTempat } from "./Anim8";
import { GrafikTurun, Label, LowerThird, Polaroid, RingMark, RubberStamp, TagWaktu, TypedCard } from "./Reach";
const cues = cuesJson as Cues;
const S = cues.scenes;
const END = cues.duration;
const { k } = words(cues);
const a = (i: number) => S[i].start - 0.4;
const b = (i: number) => S[i].end + 0.4;
const SCENES: Scene[] = [
  { img: "01-buntu", cam: [[0, 1.04, 0.5, 0.5], [k("Siksaan"), 1.1, 0.45, 0.5], [k("Lalu Hamzah"), 1.14, 0.55, 0.5], [b(0), 1.18, 0.5, 0.48]], fx: <Vignette t0={k("Lalu Hamzah")} t1={b(0)} strength={0.4} /> },
  { img: "02-sumpah", cut: "whip", cam: move(a(1), b(1), "push", 0.5, 0.42, 1.2), shake: [k("bersumpah"), k("membunuh")], fx: <><Vignette t0={a(1)} t1={b(1)} strength={0.4} /><Dust t0={a(1)} t1={b(1)} n={16} seed="s2d1" vx={-26} vy={-6} size={[6, 14]} opacity={0.35} y0={700} y1={1060} /></> },
  { img: "03-abu-thalib", cam: [[a(2), 1.04, 0.5, 0.5], [k("Abu Thalib"), 1.14, 0.3, 0.45], [b(2), 1.08, 0.5, 0.5]] },
  { img: "04-belum-islam", cam: move(a(3), b(3), "panR", 0.5, 0.5, 1.15), shake: [k("tetap datang")], fx: <Sparkle t0={k("tetap datang")} t1={b(3)} cx={960} cy={500} rx={500} ry={260} n={14} seed="s2s3" /> },
  { img: "05-ikatan", cam: move(a(4), b(4), "push", 0.5, 0.5, 1.25), fx: <GodRays t0={a(4)} t1={b(4)} ox={1500} oy={0} color="255,220,160" strength={0.3} /> },
  { img: "06-masuk-lembah", cam: [[a(5), 1.04, 0.5, 0.5], [END, 1.18, 0.5, 0.42]], fx: <Dust t0={a(5)} t1={END} n={20} seed="s2d5" vx={-12} vy={-10} size={[6, 14]} opacity={0.4} y0={750} y1={1060} /> },
];
export const Seg02: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg02"
    scenes={SCENES}
    audio="audio/seg02.wav"
    hud={
      <>
        <ChapterTag num={2} title="KENAPA SAMPAI BEGINI" />
        <DaftarChip at={k("Siksaan")} until={S[0].end - 0.05} title="SEMUA CARA GAGAL" items={[{ text: "SIKSAAN", at: k("Siksaan") }, { text: "HABASYAH", at: k("Habasyah") }, { text: "HAMZAH DAN UMAR MASUK ISLAM", at: k("Lalu Hamzah") }]} />
        <Stamp text="BERSUMPAH MEMBUNUH" at={k("bersumpah")} until={S[1].end - 0.05} x={960} y={190} size={100} rot={-3} />
        <KartuTokoh at={k("Abu Thalib")} until={k("Bani Hasyim") - 0.1} name="ABU THALIB" role={["Paman Nabi ﷺ", "Pemimpin Bani Hasyim"]} icon="oker" />
        <PohonKeluarga at={k("Bani Hasyim") - 0.3} until={S[2].end - 0.05} kCabang={k("Bani Hasyim")} kLindung={k("melindungi")} />
        <Label text="TETAP DATANG" at={k("tetap datang")} until={S[3].end - 0.05} x={960} y={880} size={120} color="lime" />
        <Kamus at={k("ikatan")} until={S[4].end - 0.05} term="BANI HASYIM" def="Keluarga besar Nabi ﷺ, keturunan Hasyim." />
        <Stamp text="IKATAN KELUARGA" at={k("ikatan keluarga")} until={S[4].end - 0.05} x={1300} y={880} size={92} rot={3} />
        <Stamp text="MASUK KE LEMBAH" at={k("berkumpul")} until={END - 0.3} x={960} y={190} size={96} rot={-3} />
      </>
    }
  />
);
