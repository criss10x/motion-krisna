import React from "react";
import cuesJson from "../public/cues/seg03.json";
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
  { img: "01-darun-nadwah", cam: [[0, 1.04, 0.5, 0.5], [k("Darun"), 1.12, 0.5, 0.45], [k("perjanjian"), 1.2, 0.5, 0.55], [b(0), 1.22, 0.5, 0.55]], fx: <><LampFlicker t0={0} t1={b(0)} x={960} y={420} r={520} strength={0.45} /><Vignette t0={k("perjanjian")} t1={b(0)} strength={0.4} /></> },
  { img: "02-jual-beli", cam: move(a(1), b(1), "push", 0.5, 0.5, 1.15) },
  { img: "03-tidak-bicara", cam: move(a(2), b(2), "panL", 0.5, 0.5, 1.15) },
  { img: "04-tulis", cam: move(a(3), b(3), "push", 0.5, 0.55, 1.25), fx: <LampFlicker t0={a(3)} t1={b(3)} x={700} y={300} r={420} strength={0.4} /> },
  { img: "05-gantung", cam: move(a(4), b(4), "push", 0.5, 0.4, 1.2), shake: [k("digantung")], fx: <><GodRays t0={a(4)} t1={b(4)} ox={1700} oy={300} color="255,230,180" strength={0.3} /><RingMark at={k("digantung") + 0.2} until={b(4)} x={380} y={380} rx={180} ry={220} /></> },
  { img: "06-khaif", cut: "whip", nur: <NurAt t0={a(5) + 0.3} t1={END} seed="s3n5" pts={[[660, 935, 50]]} />, cam: [[a(5), 1.04, 0.5, 0.5], [k("Khaif"), 1.1, 0.42, 0.62], [END, 1.14, 0.4, 0.64]],
    fx: <Birds t0={a(5)} t1={END} from={[200, 260]} to={[1700, 160]} n={4} size={18} seed="s3b5" /> },
];
export const Seg03: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg03"
    scenes={SCENES}
    audio="audio/seg03.wav"
    hud={
      <>
        <ChapterTag num={3} title="LEMBARAN PERJANJIAN" />
        <Kamus at={k("Darun")} until={S[0].end - 0.05} term="DARUN NADWAH" def="Balai musyawarah para pemuka Quraisy." />
        <Piagam id="p3" at={k("Tidak ada") - 0.6} until={S[2].end - 0.05} kStamp={k("menyerahkan")}
          items={[{ text: "TIDAK MENIKAH", at: k("menikah") }, { text: "TIDAK JUAL BELI", at: k("berjual") }, { text: "TIDAK DUDUK BERSAMA", at: k("duduk") }, { text: "TIDAK BERBICARA", at: k("berbicara") }]} />
        <Kamus at={k("Perjanjian itu")} until={S[4].end - 0.05} term="BOIKOT" def="Memutus semua hubungan supaya pihak lain menyerah." />
        <Stamp text="DIGANTUNG DI DALAM KA'BAH" at={k("digantung")} until={S[4].end - 0.05} x={1250} y={880} size={78} rot={3} />
        <TahukahKamu at={k("Tahukah")} until={k("Khaif") - 0.1} text="Bertahun-tahun kemudian, saat berhaji, Nabi ﷺ masih menyebut tempat sumpah itu." />
        <Stamp text="KHAIF BANI KINANAH" at={k("Khaif")} until={END - 0.3} x={760} y={190} size={92} rot={-3} color={C.gold} />
        <RefTag at={k("Tahukah")} until={END - 0.3} text="HR. Bukhari 1590 · Muslim 1314" />
        <TagWaktu text="SAAT BERHAJI · BERTAHUN-TAHUN KEMUDIAN" at={a(5) + 0.5} until={k("Tahukah") - 0.1} />
      </>
    }
  />
);
