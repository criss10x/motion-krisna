import React from "react";
import cuesJson from "../public/cues/seg05.json";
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
  { img: "01-peti", cam: [[0, 1.04, 0.5, 0.5], [k("Khadijah"), 1.14, 0.5, 0.55], [b(0), 1.18, 0.5, 0.55]], fx: <><LampFlicker t0={0} t1={b(0)} x={960} y={400} r={520} strength={0.4} /><Sparkle t0={k("mengorbankan")} t1={b(0)} cx={1000} cy={640} rx={260} ry={120} n={10} seed="s5s0" /></> },
  { img: "02-terkaya", cam: move(a(1), b(1), "panR", 0.5, 0.5, 1.15), fx: <Dust t0={a(1)} t1={b(1)} n={16} seed="s5d1" vx={-20} vy={-6} size={[6, 14]} opacity={0.35} y0={760} y1={1060} /> },
  { img: "03-bagi-gandum", cam: move(a(2), b(2), "push", 0.5, 0.5, 1.22) },
  { img: "04-kenang", nur: <NurAt t0={a(3) + 0.3} t1={b(3)} seed="s5n3" pts={[[960, 965, 55]]} />, cam: [[a(3), 1.04, 0.5, 0.5], [b(3), 1.14, 0.5, 0.6]], fx: <LampFlicker t0={a(3)} t1={b(3)} x={1300} y={500} r={420} strength={0.35} /> },
  { img: "05-pundi-lahab", cam: move(a(4), b(4), "push", 0.45, 0.45, 1.2), shake: [k("kelaparan", 2)], fx: <Burst at={k("Abu Lahab") + 0.4} cx={1000} cy={640} n={14} seed="s5b4" speed={[200, 420]} life={1.0} size={[8, 14]} color="255,213,74" /> },
  { img: "06-timbangan", cam: [[a(5), 1.04, 0.5, 0.5], [k("niatnya"), 1.16, 0.5, 0.5], [END, 1.2, 0.5, 0.5]], fx: <><GodRays t0={k("Dan Allah")} t1={END} ox={500} oy={0} color="255,220,160" strength={0.35} /><RingMark at={k("hati dan")} until={END} x={930} y={810} rx={190} ry={110} text="NIAT" tx={700} ty={560} /></> },
];
export const Seg05: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg05"
    scenes={SCENES}
    audio="audio/seg05.wav"
    hud={
      <>
        <ChapterTag num={5} title="DUA CARA MENGELUARKAN HARTA" />
        <DaftarChip at={k("Nabi")} until={S[0].end - 0.05} title="MENGORBANKAN SEMUANYA" items={[{ text: "NABI MUHAMMAD ﷺ", at: k("Nabi") }, { text: "ABU THALIB", at: k("Abu Thalib") }, { text: "KHADIJAH", at: k("Khadijah") }]} />
        <Label text="ORANG TERKAYA" at={k("terkaya")} until={S[1].end - 0.05} x={960} y={880} size={110} color="gold" />
        <Stamp text="HABIS UNTUK MENOLONG" at={k("habis")} until={S[2].end - 0.05} x={960} y={190} size={90} rot={-3} />
        <TahukahKamu at={k("Tahukah")} until={S[3].end - 0.05} text="Kelak Nabi ﷺ mengenang: “Ia membantuku dengan hartanya, ketika orang-orang menahan hartanya dariku.”" />
        <RefTag at={k("Tahukah")} until={S[3].end - 0.05} text="Musnad Ahmad 24864" />
        <Stamp text="UNTUK MELAPARKAN" at={k("kelaparan", 2)} until={S[4].end - 0.05} x={1250} y={190} size={96} rot={3} />
        <DuaArus at={k("Dari luar") - 0.2} until={k("Dan Allah") - 0.1} kKiri={k("Dari luar")} kKanan={k("sama-sama")} kNiat={k("niatnya")} />
        <Stamp text="HATI DAN AMAL" at={k("hati dan")} until={END - 0.3} x={960} y={880} size={110} rot={-3} color={C.gold} />
        <RefTag at={k("Dan Allah")} until={END - 0.3} text="HR. Muslim 2564" />
      </>
    }
  />
);
