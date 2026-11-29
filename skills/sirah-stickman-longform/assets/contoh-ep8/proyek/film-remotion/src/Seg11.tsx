import React from "react";
import cuesJson from "../public/cues/seg11.json";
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
  { img: "01-rayap", cam: [[0, 1.1, 0.5, 0.5], [b(0), 1.26, 0.5, 0.5]], fx: <Termites t0={0} t1={b(0)} seed="s11t0" n={5} x0={500} x1={1400} y0={300} y1={800} /> },
  { img: "02-habis", cam: move(a(1), b(1), "push", 0.5, 0.35, 1.2), fx: <Termites t0={a(1)} t1={b(1)} seed="s11t1" n={4} x0={500} x1={1400} y0={350} y1={850} /> },
  { img: "03-berangkat", cam: move(a(2), b(2), "push", 0.5, 0.5, 1.18), fx: <Dust t0={a(2)} t1={b(2)} n={18} seed="s11d2" vx={-14} vy={-10} size={[6, 14]} opacity={0.4} y0={750} y1={1060} /> },
  { img: "04-tantang", cam: [[a(3), 1.04, 0.5, 0.5], [k("Kalau ia"), 1.12, 0.35, 0.45], [k("Kalau ia", 2), 1.16, 0.4, 0.45], [b(3), 1.2, 0.45, 0.45]] },
  { img: "05-pintu", cam: [[a(4), 1.2, 0.5, 0.5], [k("Semuanya"), 1.08, 0.5, 0.5], [b(4), 1.04, 0.5, 0.5]], shake: [k("Ka'bah dibuka"), k("Semuanya")], fx: <GodRays t0={a(4)} t1={b(4)} ox={960} oy={400} color="255,230,180" strength={0.35} /> },
  { img: "06-sihir", cam: move(a(5), b(5), "push", 0.5, 0.45, 1.15) },
  { img: "07-keluar", cam: [[a(6), 1.04, 0.5, 0.5], [END, 1.16, 0.5, 0.45]], fx: <><GodRays t0={a(6)} t1={END} ox={960} oy={0} color="255,230,170" strength={0.4} /><Birds t0={a(6)} t1={END} from={[300, 200]} to={[1700, 120]} n={5} size={18} seed="s11b6" /></> },
];
export const Seg11: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg11"
    scenes={SCENES}
    audio="audio/seg11.wav"
    hud={
      <>
        <TypedCard text="Tapi Allah sudah punya rencana lebih dulu." at={k("Tapi Allah") - 0.1} dur={(k("Seekor") - k("Tapi Allah")) * 0.85} until={k("Seekor") - 0.15} />
        <ChapterTag num={11} title="RAYAP KECIL" at={k("Seekor")} until={k("Seekor") + 3} />
        <Piagam id="p11" at={k("Rayap itu") - 0.3} until={S[1].end - 0.05} kMakan={k("memakan")} kSisa={k("kalimat") + 0.4}
          items={[{ text: "TIDAK MENIKAH", at: k("Rayap itu") }, { text: "TIDAK JUAL BELI", at: k("Rayap itu") + 0.1 }, { text: "TIDAK DUDUK BERSAMA", at: k("Rayap itu") + 0.2 }, { text: "TIDAK BERBICARA", at: k("Rayap itu") + 0.3 }]} />
        <Kamus at={k("Dengan")} until={S[1].end - 0.05} term="BISMIKALLAHUMMA" def="Dengan nama-Mu, ya Allah." x={1250} y={830} />
        <Quote text="Kalau ia benar, hentikan kezaliman ini. Kalau ia dusta, aku sendiri yang akan menyerahkannya kepada kalian." who="ABU THALIB" at={k("Kalau ia")} until={S[3].end - 0.05} />
        <Stamp text="PERSIS SEPERTI KATA NABI ﷺ" at={k("Semuanya")} until={S[4].end - 0.05} x={960} y={880} size={84} rot={-3} color={C.gold} />
        <Quote text="Ini sihir." who="SEBAGIAN QURAISY" at={k("Ini sihir")} until={S[5].end - 0.05} tone="dark" />
        <Polaroid img="img/seg11/07-keluar.jpg" at={k("dicabut") + 0.25} until={END - 0.1} caption="BOIKOT DICABUT" ring={[960, 600, 300, 330]} />
        <RubberStamp text="3 TAHUN BERTAHAN" at={k("dicabut") + 1.05} until={END - 0.1} x={1380} y={300} size={90} rot={-12} />
        <RefTag at={1} until={END - 0.3} text="Sirah Ibnu Hisyam · Thabaqat Ibnu Sa'd" />
      </>
    }
  />
);
