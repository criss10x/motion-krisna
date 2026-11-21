// Kerangka satu segmen. Contoh lengkap yang sudah lolos render: assets/contoh-khandaq/Seg04.tsx dan Seg08.tsx.
// Koordinat fx (di dalam Scene) = koordinat gambar 1920x1080 (ikut kamera); screen/hud = koordinat layar.
// Cari koordinat dengan gambar ber-grid: ffmpeg -i public/img/seg01/xx.jpg -vf "scale=1920:1080,drawgrid=w=120:h=120:t=2:c=yellow@0.6" grid.jpg
import React from "react";
import cuesJson from "../public/cues/seg01.json";
import { C, Dust, GodRays } from "./Fx";
import { ChapterTag, Cues, Quote, RefTag, Scene, SegmentFrame, Stamp, move, words } from "./Kit";

const cues = cuesJson as Cues;
const S = cues.scenes;
const END = cues.duration;
const { k } = words(cues);            // k("kata") / k("frasa dua kata") / k("kata", 2) = waktu mulai kata di narasi
const a = (i: number) => S[i].start - 0.4;
const b = (i: number) => S[i].end + 0.4;

const SCENES: Scene[] = [
  // satu entri per gambar, urut sesuai OPENERS di voice/cues_seg.py
  { img: "01-pembuka", cam: move(0, b(0), "push", 0.5, 0.45, 1.25),
    fx: <Dust t0={0} t1={b(0)} n={20} seed="s1d1" vx={-60} vy={-10} size={[10, 30]} opacity={0.4} y0={700} y1={1000} /> },
  { img: "02-adegan-dua", cam: [[a(1), 1.0, 0.5, 0.5], [b(1), 1.2, 0.6, 0.45]] },
];

export const Seg01: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg01"
    scenes={SCENES}
    audio="audio/seg01.wav"
    flashes={[]}
    screen={<GodRays t0={0} t1={b(0)} ox={1400} oy={60} color="rgba(255,205,140,0.5)" strength={0.4} />}
    hud={
      <>
        <ChapterTag num={1} title="JUDUL BAB" />
        <Stamp text="TEKS STEMPEL" at={k("KATA_DARI_NARASI")} until={END - 0.6} x={960} y={190} size={110} rot={-3} color={C.gold} />
        <Quote text="Kutipan ucapan / doa" who="SUMBER UCAPAN" at={S[1].start + 0.5} until={END - 0.8} />
        <RefTag at={S[1].start + 0.5} until={END - 0.8} text="HR. Bukhari ..." />
      </>
    }
  />
);
