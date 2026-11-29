import React from "react";
import cuesJson from "../public/cues/seg10.json";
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
  { img: "01-seruan", cam: [[0, 1.04, 0.5, 0.5], [k("Wahai"), 1.12, 0.5, 0.5], [k("Demi Allah"), 1.2, 0.5, 0.55], [b(0), 1.24, 0.5, 0.55]], shake: [k("Demi Allah")], fx: <SoundRings t0={k("Wahai")} t1={b(0)} cx={960} cy={560} max={380} /> },
  { img: "02-bentak", cam: move(a(1), b(1), "push", 0.5, 0.45, 1.22), shake: [k("Kau dusta")], fx: <Vignette t0={k("Kau dusta")} t1={b(1)} strength={0.4} /> },
  { img: "03-sahut", cam: move(a(2), b(2), "panR", 0.5, 0.5, 1.15), shake: [k("Kau yang")] },
  { img: "04-menyusul", cam: move(a(3), b(3), "pull", 0.5, 0.5, 1.15) },
  { img: "05-panik", cam: move(a(4), b(4), "push", 0.5, 0.45, 1.22), fx: <Drops t0={a(4)} t1={b(4)} x={960} y0={300} y1={700} n={6} seed="s10d4" /> },
  { img: "06-setuju", cam: [[a(5), 1.04, 0.5, 0.5], [END, 1.16, 0.5, 0.5]], fx: <><Sparkle t0={a(5)} t1={END} cx={960} cy={500} rx={700} ry={300} n={18} seed="s10s5" /><GodRays t0={a(5)} t1={END} ox={960} oy={0} color="255,230,170" strength={0.3} /></> },
];
export const Seg10: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg10"
    scenes={SCENES}
    audio="audio/seg10.wav"
    hud={
      <>
        <ChapterTag num={10} title="LEMBARAN INI HARUS DIROBEK" />
        <LowerThird name="ZUHAIR BIN ABI UMAYYAH" sub="PUTRA BIBI NABI ﷺ" at={k("Zuhair") + 0.2} until={k("Wahai") - 0.1} />
        <Quote text="Wahai penduduk Makkah! Kita makan dan berpakaian, sementara Bani Hasyim binasa!" who="ZUHAIR" at={k("Wahai")} until={k("Demi Allah") - 0.05} />
        <Quote text="Demi Allah, aku tidak akan duduk sampai lembaran yang zalim ini dirobek!" who="ZUHAIR" at={k("Demi Allah")} until={S[0].end - 0.05} />
        <Quote text="Kau dusta! Lembaran itu tidak akan dirobek!" who="ABU JAHAL" at={k("Kau dusta")} until={S[1].end - 0.05} tone="dark" />
        <Quote text="Kau yang lebih dusta! Sejak lembaran itu ditulis, kami tidak pernah rela!" who="ZAM'AH" at={k("Kau yang")} until={S[2].end - 0.05} />
        <LimaSuara at={a(3) + 0.4} until={S[3].end - 0.05} kAJ={a(3) + 0.9} kRamai={k("Hisyam") + 0.3} kRedup={k("Hisyam") + 1.0}
          voices={[{ name: "ZUHAIR", at: a(3) + 0.6 }, { name: "ZAM'AH", at: a(3) + 1.2 }, { name: "ABUL BAKHTARI", at: k("Abul") }, { name: "MUTH'IM", at: k("Muth'im") }, { name: "HISYAM", at: k("Hisyam") }]} />
        <Quote text="Ini sudah direncanakan semalam!" who="ABU JAHAL" at={k("Ini sudah")} until={S[4].end - 0.05} tone="dark" />
        <Stamp text="ORANG-ORANG SETUJU" at={k("mulai setuju")} until={END - 0.3} x={960} y={190} size={100} rot={-3} color={C.gold} />
        <RefTag at={1} until={END - 0.3} text="Sirah Ibnu Hisyam" />
      </>
    }
  />
);
