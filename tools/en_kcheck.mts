// EN kamera-virtual: bandingkan urutan K (yang dipakai) dan EV versi ID vs EN. Pasangan yang terbalik bisa merusak ramp/win
// (render error "inputRange must be strictly monotonically increasing") atau membuat SFX/animasi salah urut.
// Pakai dari root repo: node --experimental-strip-types --no-warnings tools/en_kcheck.mts projects/<topik>
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const proj = process.argv[2];
const load = async (dir: string) => {
  const { makeTiming } = await import(pathToFileURL(`${dir}/film-remotion/src/timing.ts`).href);
  const c = JSON.parse(readFileSync(`${dir}/film-remotion/public/cues.json`, "utf8"));
  return makeTiming(c.words, c.scenes.map((s: { start: number }) => s.start));
};
const id = await load(proj), en = await load(`${proj}/en`);
const src = readFileSync(`${proj}/film-remotion/src/timing.ts`, "utf8") + readFileSync(`${proj}/film-remotion/src/Video.tsx`, "utf8");
const used = Object.keys(id.K).filter((k) => new RegExp(`K\\.${k}\\b`).test(src));
let bad = 0;
const ks = used.sort((a, b) => id.K[a] - id.K[b]);
for (let i = 0; i < ks.length - 1; i++) {
  const a = ks[i], b = ks[i + 1];
  if (en.K[a] > en.K[b] + 1e-6 && id.K[b] - id.K[a] > 1e-6) { console.log(`K TERBALIK ${a} (${en.K[a]}) > ${b} (${en.K[b]})`); bad++; }
}
const evs = Object.keys(id.EV).sort((a, b) => id.EV[a] - id.EV[b]);
for (let i = 0; i < evs.length - 1; i++) {
  const a = evs[i], b = evs[i + 1];
  if (en.EV[a] > en.EV[b] + 0.05 && id.EV[b] - id.EV[a] > 0.05) console.log(`EV terbalik (SFX saja) ${a} (${en.EV[a].toFixed(2)}) > ${b} (${en.EV[b].toFixed(2)})`);
}
console.log(`${used.length} kunci K dipakai, ${bad} K terbalik`);
