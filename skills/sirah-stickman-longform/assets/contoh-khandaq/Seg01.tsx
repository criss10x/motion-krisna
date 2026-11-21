import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import cues from "../public/cues/seg01.json";
import {
  BANGERS, READEX, Birds, Burst, Circlers, Converge, Dust, Embers, FireGlow, GodRays, Grain, Hourglass,
  Lightning, LocationCard, Measure, Pop, RouteMap, SpeedLines, Stars, Watermark, Wind,
} from "./Fx";

const W = 1920;
const H = 1080;
const C = { gold: "#FFD54A", crimson: "#B3122E", ivory: "#FFF6E0", ink: "#14100C" };

const S = cues.scenes;
const WORDS = cues.words;
const END = cues.duration;
// waktu kata ke-i (detik), dikunci ke narasi
const kw = (i: number) => WORDS[i].s;

const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.45, 0, 0.55, 1);
const BACK = Easing.out(Easing.back(1.7));
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Kamera: keyframe [detik, zoom, fokusX, fokusY] (fokus = titik gambar 0..1 yang dibawa ke tengah) ----------
type Key = [number, number, number, number];
const SCENES: { img: string; cam: Key[]; cut?: "hard"; fx?: React.ReactNode }[] = [
  { img: "01-debu", cam: [[0, 1.35, 0.62, 0.27], [3.4, 1.05, 0.5, 0.55]] },
  { img: "02-sepuluh-ribu", cam: [[S[1].start, 1.0, 0.5, 0.5], [kw(16), 1.22, 0.55, 0.42], [kw(22), 1.25, 0.5, 0.4], [S[1].end + 0.3, 1.42, 0.45, 0.33]] },
  { img: "03-terhenti", cut: "hard", cam: [[S[2].start, 1.12, 0.45, 0.5], [kw(36) - 0.05, 1.2, 0.48, 0.6], [kw(36) + 0.3, 1.42, 0.52, 0.72], [S[2].end + 0.3, 1.48, 0.52, 0.72]] },
  { img: "04-parit", cam: [[S[3].start - 0.3, 1.35, 0.45, 0.55], [S[3].end + 0.3, 1.0, 0.5, 0.5]],
    fx: (
      <>
        <Measure at={kw(43)} until={S[3].end - 0.9} a={[420, 380]} b={[1500, 850]} label="PANJANG" lx={880} ly={700} lrot={23} />
        <Measure at={kw(44)} until={S[3].end - 0.9} a={[1020, 640]} b={[1070, 530]} label="LEBAR" lx={1170} ly={520} lrot={-6} />
        <Measure at={kw(46)} until={S[3].end - 0.9} a={[1420, 730]} b={[1420, 845]} label="DALAM" lx={1540} ly={800} lrot={-3} />
      </>
    ) },
  { img: "05-bingung", cam: [[S[4].start - 0.3, 1.0, 0.5, 0.5], [kw(58), 1.2, 0.66, 0.38], [S[4].end + 0.3, 1.3, 0.62, 0.42]],
    fx: (
      <>
        <Pop text="?" at={kw(58)} until={S[4].end - 0.5} x={1330} y={150} size={130} rot={8} />
        <Pop text="?" at={kw(58) + 0.15} until={S[4].end - 0.5} x={1760} y={330} size={140} rot={-10} />
        <Pop text="!?" at={kw(58) + 0.3} until={S[4].end - 0.5} x={1450} y={540} size={110} rot={-6} />
      </>
    ) },
  { img: "06-lapar", cam: [[S[5].start - 0.3, 1.28, 0.24, 0.58], [S[5].end + 0.3, 1.05, 0.5, 0.55]],
    fx: (
      <>
        <Pop text="LAPAR" at={kw(73)} until={S[5].end - 0.3} x={340} y={380} size={78} rot={-8} wobble={3} />
        <Pop text="LELAH" at={kw(75)} until={S[5].end - 0.3} x={900} y={430} size={78} rot={6} wobble={3} />
      </>
    ) },
  { img: "07-judul", cut: "hard", cam: [[S[6].start, 1.22, 0.5, 0.62], [S[6].end + 0.3, 1.0, 0.5, 0.5]],
    fx: <Embers t0={S[6].start} t1={S[6].end + 0.4} n={55} seed="e7" x0={0} x1={W} y0={380} y1={480} rise={320} size={6} /> },
  { img: "08-nadhir-membujuk", cam: [[S[7].start - 0.3, 1.0, 0.5, 0.5], [kw(111), 1.25, 0.42, 0.45], [S[7].end + 0.3, 1.3, 0.62, 0.5]],
    fx: (
      <>
        <Stars t0={S[7].start - 0.4} t1={S[7].end + 0.4} pts={[[840, 230], [900, 320], [975, 200], [1040, 290], [870, 450], [1010, 410], [940, 520]]} />
        <FireGlow t0={S[7].start - 0.4} t1={S[7].end + 0.4} x={900} y={790} r={560} />
        <FireGlow t0={S[7].start - 0.4} t1={S[7].end + 0.4} x={620} y={890} r={150} strength={0.4} />
        <Embers t0={S[7].start - 0.4} t1={S[7].end + 0.4} n={26} seed="e8" x0={850} x1={950} y0={740} y1={790} rise={420} size={6} />
      </>
    ) },
  { img: "09-ahzab-bersatu", cam: [[S[8].start - 0.3, 1.32, 0.5, 0.42], [END, 1.0, 0.5, 0.5]] },
];

const camAt = (cam: Key[], t: number) => {
  const ts = cam.map((k) => k[0]);
  const pick = (j: number) =>
    interpolate(t, ts, cam.map((k) => k[j]), { ...clamp, easing: INOUT });
  return { s: pick(1), fx: pick(2), fy: pick(3) };
};

const Shot: React.FC<{ img: string; cam: Key[]; shake: number; children?: React.ReactNode }> = ({ img, cam, shake, children }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const { s, fx, fy } = camAt(cam, t);
  // "napas" kecil supaya gambar tidak pernah benar-benar diam
  const breath = 1 + 0.006 * Math.sin(t * 1.3);
  const zoom = s * breath;
  const maxX = ((1 - 1 / zoom) / 2) * W;
  const maxY = ((1 - 1 / zoom) / 2) * H;
  const tx = Math.max(-maxX, Math.min(maxX, (0.5 - fx) * W));
  const ty = Math.max(-maxY, Math.min(maxY, (0.5 - fy) * H));
  const sx = shake * 14 * Math.sin(t * 93);
  const sy = shake * 10 * Math.cos(t * 71);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div style={{ position: "absolute", width: W, height: H, transform: `scale(${zoom}) translate(${tx + sx}px, ${ty + sy}px)`, transformOrigin: "50% 50%" }}>
        <Img src={staticFile(`img/seg01/${img}.jpg`)} style={{ position: "absolute", width: W, height: H, objectFit: "cover" }} />
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Teks stempel komik (HUD) ----------
const Stamp: React.FC<{
  text: string;
  at: number;
  until: number;
  x: number;
  y: number;
  size: number;
  rot?: number;
  color?: string;
  sub?: string;
  count?: number;
}> = ({ text, at, until, x, y, size, rot = -4, color = C.ivory, sub, count }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  if (t < at - 0.05 || t > until + 0.4) return null;
  const pop = interpolate(t, [at, at + 0.35], [0, 1], { ...clamp, easing: BACK });
  const fade = interpolate(t, [until, until + 0.35], [1, 0], clamp);
  const subIn = interpolate(t, [at + 0.5, at + 0.85], [0, 1], { ...clamp, easing: OUT });
  const n = count ? Math.round(count * interpolate(t, [at, at + 0.9], [0, 1], { ...clamp, easing: OUT })) : 0;
  const label = count ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + text : text;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${0.4 + 0.6 * pop})`,
        opacity: Math.min(pop * 1.5, 1) * fade,
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: BANGERS,
          fontSize: size,
          letterSpacing: size * 0.04,
          color,
          WebkitTextStroke: `${Math.round(size / 18)}px ${C.ink}`,
          paintOrder: "stroke fill",
          textShadow: `${size / 14}px ${size / 14}px 0 ${C.crimson}, 0 0 ${size / 3}px rgba(0,0,0,0.55)`,
          whiteSpace: "nowrap",
          lineHeight: 1,
        }}
      >
        {label}
      </div>
      {sub ? (
        <div
          style={{
            marginTop: size * 0.12,
            fontFamily: READEX,
            fontWeight: 700,
            fontSize: size * 0.3,
            color: C.gold,
            letterSpacing: 6,
            textShadow: "0 3px 0 #000, 0 0 14px rgba(0,0,0,0.8)",
            opacity: subIn,
            transform: `translateY(${(1 - subIn) * 14}px)`,
            whiteSpace: "nowrap",
          }}
        >
          {sub}
        </div>
      ) : null}
    </div>
  );
};

// ---------- Komposisi ----------
export const Seg01: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  const XF = 0.4; // crossfade (dtk)
  // impact "terhenti" & judul
  const hit1 = kw(36);
  const hit2 = kw(82);
  const shake = interpolate(t, [hit1, hit1 + 0.05, hit1 + 0.6], [0, 1, 0], clamp);
  const flash = Math.max(
    interpolate(t, [hit1, hit1 + 0.04, hit1 + 0.25], [0, 0.55, 0], clamp),
    interpolate(t, [S[6].start, S[6].start + 0.04, S[6].start + 0.3], [0, 0.35, 0], clamp),
    interpolate(t, [hit2, hit2 + 0.04, hit2 + 0.3], [0, 0.4, 0], clamp),
  );
  const fadeIn = interpolate(t, [0, 0.6], [1, 0], clamp);
  const fadeOut = interpolate(t, [END - 0.9, END], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SCENES.map((sc, i) => {
        const st = S[i].start;
        const en = i === SCENES.length - 1 ? END : S[i + 1].start + (SCENES[i + 1].cut ? 0 : XF);
        const from = Math.max(0, Math.round((sc.cut || i === 0 ? st : st - XF) * fps));
        const dur = Math.round(en * fps) - from;
        const opacity =
          sc.cut || i === 0 ? 1 : interpolate(frame, [from, from + XF * fps], [0, 1], clamp);
        return (
          <Sequence key={sc.img} from={from} durationInFrames={dur} layout="none">
            <AbsoluteFill style={{ opacity }}>
              <Sequence from={-from} layout="none">
                <Shot img={sc.img} cam={sc.cam} shake={i === 2 ? shake : 0}>{sc.fx}</Shot>
              </Sequence>
            </AbsoluteFill>
          </Sequence>
        );
      })}

      {/* efek layar per adegan */}
      <GodRays t0={0} t1={S[1].start + 0.4} ox={1420} oy={70} color="rgba(255,205,140,0.55)" strength={0.5} />
      <Dust t0={0} t1={S[1].start + 0.4} n={28} seed="d1" vx={-40} vy={-8} size={[6, 16]} opacity={0.6} />
      <Birds t0={0.1} t1={S[1].start + 0.5} from={[1650, 150]} to={[-150, 270]} n={9} size={15} seed="b1" />
      <Birds t0={S[1].start + 0.1} t1={S[1].start + 2.4} from={[1150, 130]} to={[1800, -90]} n={7} size={24} seed="b2" flapRate={15} spread={180} />
      <Dust t0={S[1].start - 0.4} t1={S[2].end + 0.3} n={40} seed="d2" vx={-150} vy={-12} size={[40, 130]} opacity={0.35} y0={520} y1={H} />
      <SpeedLines at={kw(36)} dur={0.75} cx={900} cy={600} />
      <Burst at={kw(36)} cx={1000} cy={820} n={34} seed="u3" speed={[300, 950]} life={1.3} size={[40, 120]} color="rgba(232,201,160,0.85)" />
      <Dust t0={S[4].start - 0.4} t1={S[4].end + 0.3} n={24} seed="d5" vx={-60} vy={-5} size={[8, 22]} opacity={0.45} />
      <Wind t0={S[5].start - 0.3} t1={S[5].end + 0.3} n={14} seed="w6" />
      <GodRays t0={S[6].start} t1={S[6].end + 0.3} ox={960} oy={-90} color="rgba(255,214,120,0.5)" strength={0.4} />
      <Burst at={hit2} cx={960} cy={250} n={44} seed="u7" speed={[500, 1500]} life={1.1} size={[5, 11]} color="#FFD54A" glow />
      <Circlers t0={S[8].start - 0.4} t1={END} cx={960} cy={140} rx={300} ry={55} n={4} size={22} />
      <Dust t0={S[8].start - 0.4} t1={END} n={30} seed="d9" vx={-90} vy={-10} size={[30, 90]} opacity={0.3} y0={500} y1={H} />
      <Lightning at={61.55} x={430} y1={360} seed="l1" />
      <Lightning at={65.35} x={760} y1={300} seed="l2" />

      {/* vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
          pointerEvents: "none",
        }}
      />
      <Grain />

      {/* HUD */}
      <LocationCard at={0.5} until={S[1].start - 0.2} title="MADINAH" sub="MUSIM DINGIN" />
      <Stamp text=" PASUKAN" count={10000} at={kw(6)} until={kw(16) - 0.2} x={W / 2} y={190} size={120} />
      <Hourglass at={kw(24) - 0.15} until={S[1].end - 0.15} x={1640} y={470} label="HITUNGAN JAM" />
      <Pop text="HIIIKK!!" at={kw(36) - 0.1} until={S[2].end - 0.15} x={470} y={300} size={120} rot={-12} wobble={4} />
      <Stamp text=" MUSLIM" count={3000} at={kw(70)} until={S[5].end - 0.3} x={W / 2} y={170} size={110} rot={-3} />
      <Stamp text="PERANG KHANDAQ" sub="5 HIJRIAH · 627 MASEHI" at={hit2} until={S[6].end - 0.3} x={W / 2} y={250} size={170} rot={-2} color={C.gold} />
      <Stamp text="BANI NADHIR" at={kw(103)} until={kw(111)} x={560} y={170} size={84} rot={-4} color="#9FB4FF" />
      <RouteMap at={kw(111) - 0.2} until={S[7].end - 0.5} k={{ quraisy: kw(113), ghathafan: kw(114), kabilah: kw(116), bersatu: kw(119) }} />
      <Converge
        to={[960, 740]}
        arrive={kw(131)}
        items={[
          { text: "QURAISY", from: [360, 560], at: S[8].start + 0.25 },
          { text: "GHATHAFAN", from: [1560, 560], at: S[8].start + 0.5 },
          { text: "BANI SULAIM", from: [520, 850], at: S[8].start + 0.75 },
          { text: "BANI ASAD", from: [1400, 850], at: S[8].start + 1.0 },
        ]}
      />
      <Burst at={kw(131)} cx={960} cy={740} n={50} seed="u9" speed={[500, 1500]} life={1.1} size={[5, 12]} color="#FF8A3D" glow />
      <Stamp text="PERANG AHZAB" sub="PERANGNYA PASUKAN SEKUTU" at={kw(131)} until={END - 0.5} x={W / 2} y={220} size={150} rot={-2} color={C.gold} />
      <Watermark from={1.0} to={END} />

      <AbsoluteFill style={{ backgroundColor: "#fff", opacity: flash, pointerEvents: "none" }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: Math.max(fadeIn, fadeOut), pointerEvents: "none" }} />
      <Audio src={staticFile("audio/seg01.wav")} />
    </AbsoluteFill>
  );
};
