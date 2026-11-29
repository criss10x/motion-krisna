import React from "react";
import cuesJson from "../public/cues/seg04.json";
import { C, Dust, GodRays, SpeedLines, NurAt } from "./Fx";
import { ChapterTag, Cues, RefTag, Scene, SegmentFrame, Stamp, move, words } from "./Kit";
import { GarisWaktu, Perbandingan } from "./Explain";

const cues = cuesJson as Cues;
const S = cues.scenes;
const END = cues.duration;
const { k } = words(cues);
const a = (i: number) => S[i].start - 0.4;
const b = (i: number) => S[i].end + 0.4;

const SCENES: Scene[] = [
  { img: "00-pergi", cam: move(0, b(0), "push", 0.5, 0.5, 1.2) },
  { img: "01-keledai-kuat", cam: move(a(1), b(1), "panR", 0.5, 0.5, 1.2),
    fx: <Dust t0={a(1)} t1={b(1)} n={24} seed="s4d1" vx={-260} vy={-20} size={[10, 30]} opacity={0.45} y0={700} y1={1040} /> },
  { img: "02-susu-melimpah", cam: move(a(2), b(2), "push", 0.5, 0.6, 1.2) },
  { img: "03-anak-tenang", cam: move(a(3), b(3), "push", 0.5, 0.55, 1.18) },
  { img: "04-kambing-kenyang", cam: move(a(4), b(4), "pull", 0.5, 0.55, 1.25) },
  { img: "05-tetangga-heran", cam: move(a(5), b(5), "push", 0.5, 0.5, 1.15) },
  { img: "06-jejak-bermain", nur: <NurAt t0={a(6) + 0.6} t1={b(6)} seed="s04n6" pts={[[370, 860, 70], [1090, 650, 40, 0], [1180, 900, 45, 0]]} />, cam: [[a(6), 1.0, 0.5, 0.5], [k("Empat tahun"), 1.15, 0.5, 0.45], [b(6), 1.25, 0.6, 0.45]] },
  { img: "07-sandal-dipeluk", nur: <NurAt t0={a(7) + 0.6} t1={b(7)} seed="s04n7" pts={[[1120, 600, 110, 0]]} />, cam: move(a(7), b(7), "push", 0.5, 0.45, 1.25) },
  { img: "08-kembali-makkah", nur: <NurAt t0={a(8) + 0.6} t1={b(8)} seed="s04n8" pts={[[1230, 960, 80]]} />, cam: move(a(8), END, "pull", 0.5, 0.5, 1.2) },
];

export const Seg04: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg04"
    scenes={SCENES}
    audio="audio/seg04.wav"
    screen={
      <>
        <SpeedLines at={k("Keledainya") + 0.3} dur={2.2} cx={960} cy={540} n={50} />
        <GodRays t0={a(6)} t1={b(6)} ox={1500} oy={80} color="rgba(255,225,160,0.45)" strength={0.3} />
      </>
    }
    hud={
      <>
        <ChapterTag num={4} title="RUMAH YANG PENUH BERKAH" />
        <Stamp text="PENUH BERKAH" at={k("berkah")} until={S[0].end - 0.1} x={960} y={190} size={120} rot={-3} color={C.gold} />
        <Stamp text="KUAT & CEPAT!" at={k("kuat")} until={S[1].end - 0.1} x={960} y={190} size={104} rot={3} color={C.gold} />
        <Stamp text="MENGALIR DERAS" at={k("deras")} until={S[2].end - 0.1} x={960} y={190} size={104} rot={-3} />
        <Stamp text="ABDULLAH" sub="ANAK KANDUNG HALIMAH" at={k("Abdullah")} until={S[3].end - 0.1} x={960} y={880} size={104} rot={-2} />
        <Stamp text="KENYANG!" at={k("kenyang")} until={S[4].end - 0.1} x={960} y={190} size={110} rot={3} color={C.gold} />
        <Perbandingan at={k("Padahal") + 0.2} at2={k("Padahal") + 1.4} until={S[5].end - 0.1}
          left={{ title: "SEBELUM", lines: ["Keledai lemah", "Susu sedikit", "Kambing lapar"], good: false }}
          right={{ title: "SESUDAH", lines: ["Keledai kuat", "Susu deras", "Kambing kenyang"], good: true }} />
        <GarisWaktu at={k("Empat tahun") - 0.2} until={S[6].end - 0.1} active={2} tagText="KEMBALI KE IBU"
          items={[{ name: "Lahir", year: "USIA 0" }, { name: "Di Bani Sa'd", year: "0–4" }, { name: "Pulang", year: "USIA 4" }]} />
        <RefTag at={S[1].start} until={S[5].end - 0.2} text="Sirah Ibnu Hisyam · Shahih Ibnu Hibban 6335" />
      </>
    }
  />
);
