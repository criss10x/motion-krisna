import React from "react";
import cuesJson from "../public/cues/seg12.json";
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
const INSYIRAH = ["فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", "إِنَّ مَعَ الْعُسْرِ يُسْرًا"];
const SCENES: Scene[] = [
  { img: "01-pikir", cam: [[0, 1.04, 0.5, 0.5], [b(0), 1.16, 0.5, 0.55]], fx: <LampFlicker t0={0} t1={b(0)} x={690} y={840} r={300} strength={0.4} /> },
  { img: "02-peti", cam: move(a(1), b(1), "push", 0.45, 0.55, 1.18), fx: <><LampFlicker t0={a(1)} t1={b(1)} x={1230} y={690} r={360} strength={0.4} /><RingMark at={k("menyerahkan")} until={b(1)} x={720} y={620} rx={330} ry={280} text="SELURUH HARTA" tx={1350} ty={300} /></> },
  { img: "03-tunas", cam: [[a(2), 1.04, 0.5, 0.5], [b(2), 1.18, 0.5, 0.6]], fx: <GodRays t0={a(2)} t1={b(2)} ox={960} oy={200} color="255,220,150" strength={0.45} /> },
  { img: "04-kabah-senja", cam: move(a(3), b(3), "pull", 0.5, 0.5, 1.15), fx: <Birds t0={a(3)} t1={b(3)} from={[200, 250]} to={[1700, 150]} n={6} size={18} seed="s12b3" /> },
  { img: "05-tali-putus", cam: move(a(4), b(4), "push", 0.5, 0.6, 1.2) },
  { img: "06-teaser", cam: [[a(5), 1.03, 0.5, 0.5], [END, 1.2, 0.5, 0.55]], fx: <LampFlicker t0={a(5)} t1={END} x={1530} y={900} r={300} strength={0.6} /> },
];
export const Seg12: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg12"
    scenes={SCENES}
    audio="audio/seg12.wav"
    hud={
      <>
        <ChapterTag num={12} title="BERSAMA KESULITAN ADA KEMUDAHAN" />
        <DaftarChip at={k("Tiga tahun")} until={S[0].end - 0.05} title="TIGA TAHUN TANPA" items={[{ text: "HARTA", at: k("tanpa harta") }, { text: "DAGANG", at: k("tanpa dagang") }, { text: "MAKANAN YANG CUKUP", at: k("tanpa makanan") }]} />
        <Stamp text="TIDAK PERNAH BERDUSTA" at={k("tidak pernah")} until={S[1].end - 0.05} x={960} y={880} size={92} rot={-3} color={C.gold} />
        <DalilCard at={k("Karena")} until={S[2].end - 0.05} ar={INSYIRAH} refText="QS. AL-INSYIRAH: 5–6" y={330} size={64} />
        <RingkasanJudul at={k("Hari ini")} until={S[4].end - 0.05} k={[k("Bertahan"), k("Harta dinilai"), k("Dan kezaliman")]} titles={["TETAP BERTAHAN", "NIAT MENENTUKAN", "NAMA ALLAH ABADI"]} />
        <TypedCard text="Tapi ujian belum selesai." at={k("Tapi ujian") - 0.1} dur={(k("Di episode") - k("Tapi ujian")) * 0.8} until={k("Di episode") - 0.1} />
        <Stamp text="TAHUN KESEDIHAN" at={k("Tahun Kesedihan")} until={END - 0.3} x={960} y={880} size={110} rot={-3} />
      </>
    }
  />
);
