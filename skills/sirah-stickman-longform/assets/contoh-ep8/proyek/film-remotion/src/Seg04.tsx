import React from "react";
import cuesJson from "../public/cues/seg04.json";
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
  { img: "01-semua-masuk", cam: [[0, 1.04, 0.5, 0.5], [b(0), 1.18, 0.5, 0.45]], fx: <Dust t0={0} t1={b(0)} n={20} seed="s4d0" vx={-12} vy={-10} size={[6, 14]} opacity={0.4} y0={750} y1={1060} /> },
  { img: "02-lahab-pergi", cam: [[a(1), 1.04, 0.5, 0.5], [k("Abu Lahab"), 1.14, 0.62, 0.45], [b(1), 1.18, 0.65, 0.45]], shake: [k("kecuali satu")], fx: <Vignette t0={k("kecuali satu")} t1={b(1)} strength={0.4} /> },
  { img: "03-hadang", cam: move(a(2), b(2), "push", 0.4, 0.45, 1.2), fx: <Dust t0={a(2)} t1={b(2)} n={18} seed="s4d2" vx={-24} vy={-6} size={[6, 14]} opacity={0.35} y0={760} y1={1060} /> },
  { img: "04-harga", cam: move(a(3), b(3), "push", 0.55, 0.45, 1.2), shake: [k("berlipat-lipat")] },
  { img: "05-tangan-kosong", cam: [[a(4), 1.04, 0.5, 0.5], [END, 1.2, 0.45, 0.5]], fx: <Vignette t0={k("tangan kosong")} t1={END} strength={0.4} /> },
];
export const Seg04: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg04"
    scenes={SCENES}
    audio="audio/seg04.wav"
    hud={
      <>
        <ChapterTag num={4} title="SATU PAMAN MEMILIH PERGI" />
        <Stamp text="SEMUA, KECUALI SATU" at={k("kecuali satu")} until={k("Abu Lahab") - 0.05} x={960} y={190} size={100} rot={-3} />
        <KartuTokoh at={k("Abu Lahab")} until={S[1].end - 0.05} name="ABU LAHAB" role={["Paman Nabi ﷺ", "Berpihak kepada Quraisy"]} icon="oker" x={70} y={180} />
        <Quote text="Naikkan harga untuk keluarga Muhammad setinggi-tingginya. Kalau kalian rugi, aku yang menanggung." who="ABU LAHAB · DALAM SEBAGIAN RIWAYAT" at={k("Naikkan")} until={S[2].end - 0.05} tone="dark" />
        <HargaNaik at={k("Harga pun")} until={S[3].end - 0.05} steps={[{ m: "×1", at: k("Harga pun") }, { m: "×2", at: k("naik") }, { m: "×5", at: k("berlipat-lipat") }]} x={1600} y={640} />
        <StokMenipis at={k("Harga pun") + 0.4} until={END - 0.3} kHabis={k("tangan kosong")} x={70} y={860} />
        <Stamp text="TANGAN KOSONG" at={k("tangan kosong")} until={END - 0.3} x={1250} y={190} size={110} rot={-3} />
        <RefTag at={k("kecuali satu")} until={S[1].end - 0.05} text="Sirah Ibnu Hisyam" />
        <TagWaktu text="SYI'B ABI THALIB · TAHUN KE-7" at={0.8} until={S[0].end - 0.1} />
        <RubberStamp text="PISAH JALAN" at={k("berpihak")} until={S[1].end - 0.05} x={1500} y={800} size={100} rot={-12} />
      </>
    }
  />
);
