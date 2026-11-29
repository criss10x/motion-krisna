import React from "react";
import cuesJson from "../public/cues/seg07.json";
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
  { img: "01-gandum", cam: [[0, 1.04, 0.5, 0.5], [b(0), 1.18, 0.5, 0.55]], fx: <GodRays t0={0} t1={b(0)} ox={1700} oy={0} color="255,220,170" strength={0.3} /> },
  { img: "02-hadang", cam: move(a(1), b(1), "push", 0.5, 0.45, 1.2), shake: [k("Tapi Abu Jahal")], fx: <Dust t0={a(1)} t1={b(1)} n={18} seed="s7d1" vx={-30} vy={-8} size={[6, 14]} opacity={0.4} y0={760} y1={1060} /> },
  { img: "03-abul-bakhtari", cam: move(a(2), b(2), "panR", 0.5, 0.45, 1.15) },
  { img: "04-menolak", cam: move(a(3), b(3), "push", 0.5, 0.45, 1.22), fx: <Dust t0={a(3)} t1={b(3)} n={14} seed="s7d3" vx={-20} vy={-8} size={[6, 14]} opacity={0.4} y0={780} y1={1060} /> },
  { img: "05-jatuh", cam: [[a(4), 1.2, 0.45, 0.5], [b(4), 1.06, 0.5, 0.5]], shake: [k("tulang"), k("jatuh")], fx: <><Burst at={k("jatuh")} cx={760} cy={760} n={22} seed="s7b4" speed={[200, 520]} life={1.1} size={[10, 22]} color="232,201,160" up={-0.3} /><RingMark at={k("jatuh") + 0.5} until={b(4)} x={400} y={950} rx={210} ry={90} text="TULANG RAHANG UNTA" tx={760} ty={720} /></> },
  { img: "06-selundup", cam: [[a(5), 1.04, 0.5, 0.5], [END, 1.14, 0.5, 0.5]] },
];
export const Seg07: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg07"
    scenes={SCENES}
    audio="audio/seg07.wav"
    hud={
      <>
        <ChapterTag num={7} title="SEKARUNG GANDUM" />
        <KartuTokoh at={k("Hakim")} until={S[0].end - 0.05} name="HAKIM BIN HIZAM" role={["Keponakan Khadijah", "Kelak masuk Islam"]} icon="bayangan" />
        <Quote text="Membawa makanan untuk Bani Hasyim! Kau tidak akan pergi ke mana-mana!" who="ABU JAHAL" at={k("Kau mau")} until={S[1].end - 0.05} tone="dark" />
        <LowerThird name="ABUL BAKHTARI" sub="PEMUKA QURAISY" at={k("Abul Bakhtari")} until={k("Itu makanan") - 0.1} />
        <Quote text="Itu makanan milik bibinya. Biarkan dia lewat!" who="ABUL BAKHTARI" at={k("Itu makanan")} until={S[2].end - 0.05} />
        <Stamp text="TETAP MENOLAK" at={k("tetap menolak")} until={S[3].end - 0.05} x={960} y={190} size={100} rot={-3} />
        <Pop text="BRAK!" at={k("jatuh")} until={k("jatuh") + 1.2} x={1250} y={300} size={150} rot={-8} color={C.gold} />
        <JalurSelundup at={a(5) + 0.4} until={END - 0.3} kJalan={a(5) + 0.8} kHadang={a(5) + 2.0} kLewat={k("Tapi tidak") - 1.4} kLewatDur={1.3} />
        <RefTag at={1} until={S[4].end - 0.05} text="Sirah Ibnu Hisyam" />
      </>
    }
  />
);
