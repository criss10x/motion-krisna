import React from "react";
import cuesJson from "../public/cues/seg09.json";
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
  { img: "01-hati", cam: move(0, b(0), "push", 0.5, 0.5, 1.2), fx: <Stars t0={0} t1={b(0)} pts={[[300, 80], [900, 60], [1500, 100]]} /> },
  { img: "02-unta-malam", cut: "whip", cam: move(a(1), b(1), "panR", 0.5, 0.5, 1.15), fx: <Stars t0={a(1)} t1={b(1)} pts={[[200, 90], [700, 50], [1300, 120], [1750, 70]]} /> },
  { img: "03-ketuk", cam: move(a(2), b(2), "push", 0.5, 0.5, 1.2), fx: <LampFlicker t0={a(2)} t1={b(2)} x={1300} y={500} r={360} strength={0.45} /> },
  { img: "04-pintu-pintu", cam: move(a(3), b(3), "panL", 0.5, 0.5, 1.15) },
  { img: "05-lima-bayangan", cam: move(a(4), b(4), "push", 0.5, 0.55, 1.2), fx: <LampFlicker t0={a(4)} t1={b(4)} x={960} y={900} r={420} strength={0.5} /> },
  { img: "06-rencana", cam: [[a(5), 1.04, 0.5, 0.5], [k("Besok"), 1.12, 0.5, 0.5], [END, 1.24, 0.5, 0.5]], fx: <LampFlicker t0={a(5)} t1={END} x={960} y={540} r={500} strength={0.4} /> },
];
export const Seg09: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg09"
    scenes={SCENES}
    audio="audio/seg09.wav"
    hud={
      <>
        <ChapterTag num={9} title="LIMA ORANG" />
        <Stamp text="HATI YANG BELUM MATI" at={k("belum mati")} until={S[0].end - 0.05} x={960} y={880} size={92} rot={-3} color={C.gold} />
        <KartuTokoh at={k("Hisyam")} until={S[1].end - 0.05} name="HISYAM BIN AMR" role={["Diam-diam mengirim makanan", "Kelak masuk Islam"]} icon="bayangan" x={70} y={180} />
        <LimaNama at={k("Ia mendatangi") + 0.2} until={S[4].end - 0.05} kLingkar={k("lima orang")}
          names={[{ name: "HISYAM BIN AMR", note: "pemrakarsa", at: k("Ia mendatangi") + 0.5 }, { name: "ZUHAIR", note: "putra bibi Nabi ﷺ", at: k("Zuhair") }, { name: "MUTH'IM BIN ADI", at: k("Muth'im") }, { name: "ABUL BAKHTARI", at: k("Abul") }, { name: "ZAM'AH BIN ASWAD", at: k("Zam'ah") }]} />
        <Stamp text="BERBICARA BERGANTIAN" at={k("bergantian")} until={END - 0.3} x={960} y={190} size={92} rot={-3} />
        <RefTag at={S[1].start} until={END - 0.3} text="Sirah Ibnu Hisyam" />
        <TagWaktu text="MAKKAH · TAHUN KE-10 KENABIAN" at={0.6} until={S[0].end - 0.1} />
      </>
    }
  />
);
