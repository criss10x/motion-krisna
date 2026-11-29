import React from "react";
import cuesJson from "../public/cues/seg08.json";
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
  { img: "01-musim-haji", cam: move(0, b(0), "push", 0.5, 0.45, 1.15) },
  { img: "02-borong", cam: move(a(1), b(1), "panL", 0.5, 0.5, 1.15), fx: <Dust t0={a(1)} t1={b(1)} n={14} seed="s8d1" vx={-20} vy={-6} size={[6, 14]} opacity={0.35} y0={760} y1={1060} /> },
  { img: "03-tangis", cam: [[a(2), 1.04, 0.5, 0.5], [b(2), 1.16, 0.4, 0.5]], fx: <SoundRings t0={k("Tangisan")} t1={b(2)} cx={900} cy={280} dir={90} spread={120} max={620} /> },
  { img: "04-daun", cam: [[a(3), 1.04, 0.5, 0.5], [b(3), 1.2, 0.5, 0.45]], fx: <><HeatHaze t0={a(3)} t1={b(3)} y0={300} y1={1080} /><Leaves t0={a(3)} t1={b(3)} seed="s8l3" n={8} /></> },
  { img: "05-kulit", cam: move(a(4), b(4), "push", 0.5, 0.6, 1.2), fx: <><Stars t0={a(4)} t1={b(4)} pts={[[300, 90], [800, 60], [1500, 110]]} /><RingMark at={k("kulit unta")} until={b(4)} x={780} y={690} rx={290} ry={170} text="KULIT UNTA KERING" tx={1350} ty={330} /></> },
  { img: "06-api", cam: move(a(5), b(5), "push", 0.38, 0.6, 1.22), fx: <><FireGlow t0={a(5)} t1={b(5)} x={630} y={700} r={320} /><Embers t0={a(5)} t1={b(5)} n={18} seed="s8e5" x0={560} x1={720} y0={620} y1={720} rise={260} /></> },
  { img: "07-ujian", cam: [[a(6), 1.04, 0.5, 0.5], [END, 1.16, 0.5, 0.5]], fx: <><Wind t0={a(6)} t1={END} n={14} seed="s8w6" /><GodRays t0={k("Tahukah")} t1={END} ox={1500} oy={0} color="255,220,170" strength={0.3} /></> },
];
export const Seg08: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg08"
    scenes={SCENES}
    audio="audio/seg08.wav"
    hud={
      <>
        <GrafikTurun at={0.3} until={S[1].end - 0.05} kGaris={0.8} title="PERSEDIAAN MAKANAN DI LEMBAH" pts={[0.92, 0.6, 0.68, 0.42, 0.5, 0.26, 0.32, 0.08]} labels={["TAHUN 1", "TAHUN 2", "TAHUN 3"]}
          bumps={[{ i: 2, text: "musim haji" }, { i: 4, text: "musim haji" }, { i: 6, text: "musim haji" }]} trendText="TERUS MENIPIS" />
        <ChapterTag num={8} title="DAUN DAN KULIT KERING" />
        <Stamp text="MENUTUP TELINGA" at={k("menutup telinga")} until={S[2].end - 0.05} x={1300} y={190} size={92} rot={3} />
        <Quote text="Kami tidak punya makanan selain daun pohon, sampai sudut bibir kami terluka." who="UTBAH BIN GHAZWAN" at={k("kami tidak")} until={S[3].end - 0.05} />
        <RefTag at={k("Sahabat Utbah")} until={S[3].end - 0.05} text="HR. Muslim 2967" />
        
        <HitungHari at={k("Dengan itu")} until={S[5].end - 0.05} to={3} dur={1.2} x={1560} y={330} years="BERTAHAN" />
        <TahukahKamu at={k("Tahukah")} until={END - 0.3} text="Manusia yang paling berat ujiannya adalah para nabi, lalu orang-orang yang paling mirip dengan mereka." />
        <RefTag at={k("Tahukah")} until={END - 0.3} text="HR. Tirmidzi 2398" />
      </>
    }
  />
);
