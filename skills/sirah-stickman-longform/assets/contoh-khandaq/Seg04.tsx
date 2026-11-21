import React from "react";
import cuesJson from "../public/cues/seg04.json";
import { Burst, C, Dust, GodRays, Hourglass, Pop, SpeedLines } from "./Fx";
import { ArrowRain, ChapterTag, Cues, Quote, RefTag, Scene, SegmentFrame, Stamp, move, words } from "./Kit";

const cues = cuesJson as Cues;
const S = cues.scenes;
const END = cues.duration;
const { k } = words(cues);
const a = (i: number) => S[i].start - 0.4;
const b = (i: number) => S[i].end + 0.4;
const HITS = [k("memukul"), k("memercik"), k("bertakbir")];
const TAKBIR = [k("Allahu"), k("Allahu", 2), k("Allahu", 3)];
const CLOUDS: [number, number, string][] = [[465, 110, "SYAM"], [960, 95, "PERSIA"], [1440, 110, "YAMAN"]];

const SCENES: Scene[] = [
  { img: "01-batu-besar", cam: move(0, b(0), "push", 0.38, 0.55, 1.28),
    fx: <Pop text="?!" at={k("dipecahkan") - 0.1} until={S[0].end} x={420} y={260} size={100} rot={-8} /> },
  { img: "02-pukulan-cahaya", cam: [[a(1), 1.05, 0.5, 0.5], [HITS[0], 1.15, 0.45, 0.45], [HITS[2], 1.3, 0.4, 0.42], [b(1), 1.35, 0.4, 0.42]], shake: HITS,
    fx: HITS.map((t, i) => <Burst key={i} at={t} cx={830} cy={330} n={30} seed={`s4h${i}`} speed={[300, 1100]} life={0.9} size={[5, 11]} color={C.gold} glow />) },
  { img: "03-tiga-cahaya", cam: [[a(2), 1.0, 0.5, 0.5], [TAKBIR[0] + 0.3, 1.3, 0.25, 0.3], [TAKBIR[1] + 0.3, 1.3, 0.5, 0.28], [TAKBIR[2] + 0.3, 1.3, 0.75, 0.3], [b(2), 1.05, 0.5, 0.5]], shake: TAKBIR,
    fx: (
      <>
        {CLOUDS.map(([x, y, label], i) => (
          <React.Fragment key={label}>
            <Burst at={TAKBIR[i]} cx={x} cy={y + 40} n={34} seed={`s4c${i}`} speed={[200, 800]} life={1.2} size={[5, 11]} color={C.gold} glow />
            <Pop text={label} at={TAKBIR[i] + 1.2} until={S[2].end + 0.3} x={x} y={y + 170} size={64} rot={i === 1 ? 0 : i === 0 ? -5 : 5} color={C.gold} />
          </React.Fragment>
        ))}
      </>
    ) },
  { img: "04-batu-hancur", cut: "hard", cam: [[S[3].start, 1.3, 0.3, 0.55], [b(3), 1.15, 0.35, 0.5]], shake: [S[3].start + 0.1],
    fx: <Burst at={S[3].start + 0.1} cx={680} cy={620} n={40} seed="s4b4" speed={[300, 1200]} life={1.3} size={[30, 90]} color="rgba(220,205,180,0.85)" /> },
  { img: "05-munafik-ejek", cam: [[a(4), 1.3, 0.3, 0.55], [k("Beberapa"), 1.15, 0.35, 0.5], [b(4), 1.0, 0.5, 0.5]] },
  { img: "06-parit-selesai", cam: move(a(5), b(5), "pull", 0.5, 0.5, 1.25) },
  { img: "07-terpaku", cam: [[a(6), 1.0, 0.5, 0.5], [b(6), 1.28, 0.62, 0.4]],
    fx: <Dust t0={a(6)} t1={b(6)} n={18} seed="s4d7" vx={-60} vy={-8} size={[20, 60]} opacity={0.3} y0={300} y1={600} /> },
  { img: "08-hujan-panah", cam: [[a(7), 1.25, 0.6, 0.35], [k("Hari demi"), 1.1, 0.5, 0.5], [END, 1.2, 0.45, 0.55]] },
];

export const Seg04: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg04"
    scenes={SCENES}
    audio="audio/seg04.wav"
    flashes={[...HITS.map((t) => [t, 0.45] as [number, number]), ...TAKBIR.map((t) => [t, 0.5] as [number, number]), [S[3].start + 0.1, 0.5]]}
    screen={
      <>
        <GodRays t0={TAKBIR[0] - 0.2} t1={b(2)} ox={960} oy={-120} color="rgba(255,220,130,0.5)" strength={0.45} />
        <SpeedLines at={S[3].start + 0.1} dur={0.7} cx={680} cy={620} />
        <ArrowRain t0={S[7].start - 0.2} t1={END - 0.8} n={34} seed="s4ar" />
      </>
    }
    hud={
      <>
        <ChapterTag num={4} title="BATU YANG TAK MAU PECAH" />
        <Stamp text="BATU BESAR" at={k("batu")} until={S[0].end - 0.1} x={1250} y={190} size={110} rot={3} />
        {HITS.map((t, i) => <Pop key={i} text="TRANG!" at={t} until={t + 0.9} x={[600, 1300, 950][i]} y={[220, 260, 180][i]} size={92} rot={[-10, 8, -4][i]} color={C.gold} />)}
        {TAKBIR.map((t, i) => <Stamp key={i} text="ALLAHU AKBAR!" at={t} until={TAKBIR[i + 1] ? TAKBIR[i + 1] - 0.2 : S[2].end - 0.2} x={960} y={880} size={110} rot={-2} color={C.gold} sub={`KUNCI-KUNCI ${CLOUDS[i][2]}`} />)}
        <RefTag at={TAKBIR[0]} until={S[2].end - 0.2} text="HR. Ahmad & An-Nasa'i" />
        <Stamp text="HANCUR!" at={S[3].start + 0.1} until={S[3].end} x={1300} y={240} size={150} rot={6} />
        <Quote text="Buang hajat saja kita tak aman, tapi dijanjikan istana Kisra dan Kaisar!" who="KAUM MUNAFIK" tone="dark" at={k("buang")} until={k("Beberapa") - 0.2} />
        <Stamp text="JANJI ITU TERBUKTI" sub="SYAM, PERSIA, YAMAN DIBUKA" at={k("Beberapa")} until={S[4].end - 0.2} x={960} y={190} size={110} rot={-3} color={C.gold} />
        <RefTag at={k("Kaum")} until={S[4].end - 0.2} text="Sirah Ibnu Ishaq · QS. Al-Ahzab: 12" />
        <Stamp text=" HARI" count={6} at={k("enam")} until={S[5].end - 0.1} x={960} y={190} size={140} rot={-3} color={C.gold} sub="PARIT SELESAI" />
        <Stamp text=" PASUKAN" count={10000} at={k("10.000")} until={S[6].end - 0.1} x={960} y={180} size={120} rot={-2} sub="TERPAKU DI TEPI PARIT" />
        <Stamp text="HUJAN PANAH" at={k("Hujan")} until={k("Hari demi") - 0.1} x={960} y={190} size={130} rot={-3} />
        <Hourglass at={k("Hari demi") - 0.1} until={END - 0.6} x={1640} y={430} label="HARI DEMI HARI" />
        <Stamp text="MENCARI CELAH..." at={k("mencari")} until={END - 0.5} x={760} y={190} size={100} rot={-3} />
      </>
    }
  />
);
