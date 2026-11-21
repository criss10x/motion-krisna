import React from "react";
import cuesJson from "../public/cues/seg08.json";
import { Birds, Burst, C, Dust, Embers, GodRays, Lightning, Pop, SpeedLines, Wind } from "./Fx";
import { ChapterTag, Cues, DalilCard, Quote, RefTag, Scene, SegmentFrame, Stamp, words } from "./Kit";

const cues = cuesJson as Cues;
const S = cues.scenes;
const END = cues.duration;
const { k } = words(cues);
const a = (i: number) => S[i].start - 0.4;
const b = (i: number) => S[i].end + 0.4;

const AHZAB_9 = [
  "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ إِذْ جَاءَتْكُمْ جُنُودٌ",
  "فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَمْ تَرَوْهَا ۚ",
  "وَكَانَ اللَّهُ بِمَا تَعْمَلُونَ بَصِيرًا",
];
const STORM: [number, number] = [S[1].start - 0.2, S[7].end];

const SCENES: Scene[] = [
  { img: "01-doa-ahzab", cam: [[0, 1.0, 0.5, 0.6], [k("Ya"), 1.12, 0.55, 0.5], [b(0), 1.3, 0.6, 0.25]] },
  { img: "02-angin-datang", cut: "hard", cam: [[S[1].start, 1.25, 0.7, 0.35], [b(1), 1.1, 0.5, 0.5]], shake: [S[1].start + 0.1, k("kencang")] },
  { img: "03-tenda-terkoyak", cam: [[a(2), 1.25, 0.3, 0.4], [b(2), 1.3, 0.6, 0.5]], shake: [k("Tenda")] },
  { img: "04-periuk-terbalik", cut: "hard", cam: [[S[3].start, 1.3, 0.25, 0.7], [b(3), 1.2, 0.35, 0.6]], shake: [S[3].start] },
  { img: "05-kuda-unta-lari", cut: "hard", cam: [[S[4].start, 1.3, 0.4, 0.5], [b(4), 1.15, 0.6, 0.5]], shake: [S[4].start] },
  { img: "06-kita-pulang", cam: [[a(5), 1.1, 0.5, 0.5], [b(5), 1.25, 0.55, 0.45]] },
  { img: "07-mundur-gelap", cam: [[a(6), 1.0, 0.5, 0.5], [b(6), 1.25, 0.6, 0.3]] },
  { img: "08-tentara-tak-terlihat", cam: [[a(7), 1.0, 0.5, 0.5], [b(7), 1.25, 0.55, 0.45]] },
  { img: "09-parit-kosong", cam: [[a(8), 1.2, 0.6, 0.4], [b(8), 1.05, 0.5, 0.5]] },
  { img: "10-kita-mendatangi", cam: [[a(9), 1.3, 0.5, 0.2], [k("mulai"), 1.1, 0.5, 0.45], [b(9), 1.2, 0.45, 0.6]] },
  { img: "11-teaser-quraizhah", cam: [[a(10), 1.0, 0.5, 0.5], [END, 1.35, 0.52, 0.55]] },
];

export const Seg08: React.FC = () => (
  <SegmentFrame
    cues={cues}
    dir="seg08"
    scenes={SCENES}
    audio="audio/seg08.wav"
    fadeOut={1.0}
    flashes={[[S[1].start + 0.1, 0.5], [k("kencang"), 0.3], [k("Tenda"), 0.2], [S[3].start, 0.2], [S[4].start, 0.2]]}
    screen={
      <>
        <GodRays t0={0} t1={b(0)} ox={1140} oy={-60} color="rgba(220,230,255,0.5)" strength={0.45} />
        <Wind t0={STORM[0]} t1={STORM[1]} n={34} seed="s8w" />
        <Dust t0={STORM[0]} t1={b(6)} n={40} seed="s8d" vx={-420} vy={-30} size={[30, 110]} opacity={0.35} />
        <Embers t0={a(2)} t1={b(3)} n={30} seed="s8e" x0={900} x1={1500} y0={700} y1={900} rise={500} size={6} />
        <Lightning at={S[1].start + 0.1} x={880} y1={360} seed="s8l1" />
        <Lightning at={k("kencang")} x={1400} y1={300} seed="s8l2" />
        <SpeedLines at={S[4].start} dur={0.8} cx={960} cy={560} />
        <Birds t0={a(8)} t1={b(8)} from={[1700, 140]} to={[300, 60]} n={7} size={16} seed="s8b9" />
        <GodRays t0={a(9)} t1={b(9)} ox={1260} oy={60} color="rgba(255,215,140,0.55)" strength={0.5} />
        <Burst at={k("kitalah")} cx={1260} cy={150} n={36} seed="s8b10" speed={[300, 1000]} life={1.2} size={[5, 11]} color={C.gold} glow />
        <Lightning at={k("pengkhianatan")} x={1300} y1={420} seed="s8l3" />
      </>
    }
    hud={
      <>
        <ChapterTag num={8} title="DOA DAN ANGIN" />
        <Quote text="Ya Allah, yang menurunkan Kitab, yang cepat hisab-Nya, kalahkanlah pasukan Ahzab. Ya Allah, kalahkan mereka dan guncangkanlah mereka." who="DOA RASULULLAH ﷺ" at={k("Ya")} until={S[0].end - 0.2} />
        <RefTag at={k("Ya")} until={S[0].end - 0.2} text="HR. Bukhari 2933 · Muslim 1742" />
        <Stamp text="DOA ITU DIJAWAB" at={S[1].start + 0.1} until={k("Allah", 1, S[1].start + 0.5) - 0.1} x={960} y={190} size={120} rot={-3} color={C.gold} />
        <Stamp text="ANGIN!" at={k("angin")} until={S[1].end} x={960} y={190} size={160} rot={-4} />
        <Pop text="TENDA TERKOYAK" at={k("Tenda")} until={k("api") - 0.05} x={960} y={200} size={78} rot={-4} />
        <Pop text="API PADAM" at={k("api")} until={S[2].end} x={960} y={200} size={78} rot={3} />
        <Pop text="PERIUK TERBALIK" at={S[3].start} until={S[3].end} x={1250} y={220} size={78} rot={-3} />
        <Pop text="LARI!!" at={S[4].start} until={S[4].end} x={1450} y={240} size={110} rot={6} />
        <Quote text="Kita pulang!" who="ABU SUFYAN" tone="dark" width={600} at={k("kita")} until={S[5].end - 0.1} />
        <Stamp text=" PASUKAN MUNDUR" count={10000} at={S[6].start + 0.1} until={S[6].end - 0.1} x={960} y={190} size={110} rot={-3} />
        <DalilCard at={k("wahai") - 0.3} until={S[7].end - 0.3} ar={AHZAB_9} refText="QS. AL-AHZAB: 9" y={330} size={50} />
        <Stamp text="PARIT KOSONG" at={k("kosong")} until={S[8].end} x={1250} y={200} size={110} rot={3} color={C.gold} />
        <Quote text="Mulai sekarang, kitalah yang akan mendatangi mereka, bukan mereka yang mendatangi kita." who="RASULULLAH ﷺ" at={k("mulai")} until={k("Dan begitulah") - 0.1} />
        <RefTag at={k("mulai")} until={S[9].end - 0.2} text="HR. Bukhari 4110" />
        <Stamp text="DAN BEGITULAH YANG TERJADI" at={k("Dan begitulah")} until={S[9].end - 0.1} x={960} y={190} size={90} rot={-3} color={C.gold} />
        <Stamp text="BANI QURAIZHAH" sub="BERSAMBUNG DI EPISODE BERIKUTNYA" at={k("pengkhianatan")} until={END - 0.8} x={960} y={200} size={130} rot={-3} color="#9FB4FF" />
        <Pop text="?" at={k("satu")} until={k("pengkhianatan") - 0.1} x={1500} y={300} size={120} rot={8} />
      </>
    }
  />
);
