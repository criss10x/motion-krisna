// Kerangka segmen = Seg01 Ep8 "Tiga Tahun Pemboikotan" (lolos render 28 Nov 2026). Ganti img/kata/teks sesuai episode.
// Koordinat fx = koordinat gambar 1920x1080 (ikut kamera); hud = koordinat layar. Grid: bash img/grid_sheet.sh atau ffmpeg drawgrid.
// Contoh lengkap 12 segmen: assets/contoh-ep8/proyek/film-remotion/src/.
import React from "react";
import cuesJson from "../public/cues/seg01.json";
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
  { img: "01-lapar", cam: [[0, 1.12, 0.6, 0.7], [k("Bukan"), 1.18, 0.6, 0.72], [b(0), 1.05, 0.5, 0.55]], fx: <Leaves t0={0} t1={b(0)} seed="s1l0" n={10} /> },
  { img: "02-ibu", cam: move(a(1), b(1), "push", 0.45, 0.5, 1.22), fx: <><Dust t0={a(1)} t1={b(1)} n={16} seed="s1d1" vx={-20} vy={-6} size={[6, 14]} opacity={0.35} y0={700} y1={1060} /><Vignette t0={k("anak-anak")} t1={b(1)} strength={0.35} /></> },
  { img: "03-daun", cam: move(a(2), b(2), "up", 0.5, 0.5, 1.18), fx: <><Leaves t0={a(2)} t1={b(2)} seed="s1l2" n={14} x0={900} x1={1900} /><RingMark at={k("kulit")} until={b(2)} x={1350} y={810} rx={150} ry={80} text="KULIT KERING" tx={1500} ty={600} /></> },
  { img: "04-lembah", nur: <NurAt t0={a(3) + 0.3} t1={b(3)} seed="s1n3" pts={[[450, 930, 55]]} />, cam: [[a(3), 1.04, 0.5, 0.5], [k("Nabi"), 1.12, 0.35, 0.72], [k("Lembah ini"), 1.12, 0.4, 0.62], [b(3), 1.06, 0.5, 0.5]],
    fx: <Dust t0={a(3)} t1={b(3)} n={14} seed="s1d3" vx={-14} vy={-8} size={[6, 12]} opacity={0.3} y0={600} y1={1060} /> },
  { img: "05-tiga-tahun", cam: move(a(4), b(4), "pull", 0.5, 0.5, 1.15), fx: <Stars t0={a(4)} t1={b(4)} pts={[[1500, 120], [1700, 220], [1350, 260]]} /> },
  { img: "06-mundur", cut: "whip", cam: [[a(5), 1.18, 0.5, 0.35], [k("Mari"), 1.08, 0.5, 0.45], [END, 1.02, 0.5, 0.5]], shake: [k("mundur")], fx: <><Wind t0={k("mundur")} t1={END} n={10} seed="s1w5" /><GodRays t0={a(5)} t1={END} ox={960} oy={0} color="255,220,160" strength={0.3} /></> },
];
export const Seg01: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg01"
    scenes={SCENES}
    audio="audio/seg01.wav"
    hud={
      <>
        <ChapterTag num={1} title="LEMBAH YANG LAPAR" />
        <Label text="LAPAR" at={k("lapar")} until={k("Bukan") - 0.05} x={1450} y={300} size={150} color="cream" rot={-6} />
        <Stamp text="BUKAN SEHARI" at={k("sehari")} until={k("seminggu") - 0.05} x={640} y={880} size={92} rot={-4} />
        <Stamp text="BUKAN SEMINGGU" at={k("seminggu")} until={S[0].end - 0.05} x={1260} y={880} size={92} rot={3} />
        <Label text="DAUN POHON" at={k("daun")} until={S[2].end - 0.05} x={640} y={210} size={100} color="lime" />
        <LocationCard at={k("Syi'b")} until={S[3].end - 0.1} title="SYI'B ABI THALIB" sub="LEMBAH MILIK ABU THALIB · MAKKAH" />
        <PetaLembah at={k("berlangsung")} until={S[4].end - 0.05} kLembah={k("berlangsung") + 0.3} kTutup={k("sebulan")} />
        <HitungHari at={k("Tiga")} until={k("Mari") - 0.1} to={1000} dur={1.4} x={330} y={360} years="3 TAHUN" />
        <TagWaktu text="MAKKAH · TAHUN KE-7 KENABIAN" at={k("ketujuh")} until={END - 0.3} />
      </>
    }
  />
);
