import React from "react";
import cuesJson from "../public/cues/seg06.json";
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
  { img: "01-waspada", cam: [[0, 1.04, 0.5, 0.5], [b(0), 1.18, 0.45, 0.42]], fx: <><LampFlicker t0={0} t1={b(0)} x={900} y={420} r={360} strength={0.5} /><Stars t0={0} t1={b(0)} pts={[[300, 100], [1500, 140], [1750, 80], [700, 60]]} /></> },
  { img: "02-tempat-tidur", nur: <NurAt t0={a(1) + 0.3} t1={b(1)} seed="s6n1" pts={[[990, 955, 55]]} />, cam: [[a(1), 1.04, 0.5, 0.5], [b(1), 1.14, 0.5, 0.6]], fx: <LampFlicker t0={a(1)} t1={b(1)} x={1400} y={500} r={380} strength={0.45} /> },
  { img: "03-pindah", cam: move(a(2), b(2), "panL", 0.5, 0.5, 1.15), fx: <Stars t0={a(2)} t1={b(2)} pts={[[400, 90], [1100, 70], [1600, 130]]} /> },
  { img: "04-pengintai", cam: move(a(3), b(3), "push", 0.45, 0.5, 1.22), fx: <><Vignette t0={a(3)} t1={b(3)} strength={0.45} /><RingMark at={a(3) + 0.8} until={b(3)} x={510} y={760} rx={260} ry={280} text="PENGINTAI" tx={1000} ty={330} /></> },
  { img: "05-dua-paman", cam: move(a(4), b(4), "pull", 0.5, 0.5, 1.15) },
  { img: "06-malam", cam: [[a(5), 1.04, 0.5, 0.5], [END, 1.16, 0.5, 0.45]], fx: <Stars t0={a(5)} t1={END} pts={[[200, 100], [600, 60], [1000, 120], [1400, 70], [1750, 150]]} /> },
];
export const Seg06: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg06"
    scenes={SCENES}
    audio="audio/seg06.wav"
    hud={
      <>
        <ChapterTag num={6} title="RANJANG YANG BERPINDAH" />
        <Stamp text="WASPADA" at={k("waspada")} until={S[0].end - 0.05} x={1300} y={880} size={110} rot={-3} />
        <TukarTempat at={k("Tapi setelah") + 0.2} until={S[2].end - 0.05} kTukar={k("memindahkan")} kAman={k("tidur di")} />
        <Stamp text="TIDAK DITEMUKAN" at={k("tidak akan")} until={S[3].end - 0.05} x={960} y={190} size={100} rot={-3} />
        <Stamp text="DUA PAMAN" at={k("sama-sama")} until={END - 0.3} x={960} y={190} size={100} rot={-3} />
        <Perbandingan at={k("yang satu")} at2={k("satu lagi")} until={END - 0.3} left={{ title: "ABU THALIB", lines: ["Menjaga sepenuh hati"], good: true }} right={{ title: "ABU LAHAB", lines: ["Ingin beliau celaka"], good: false }} />
        <RefTag at={1} until={S[2].end - 0.05} text="Thabaqat Ibnu Sa'd · Al-Bidayah" />
      </>
    }
  />
);
