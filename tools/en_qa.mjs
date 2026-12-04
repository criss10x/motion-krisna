// QA still EN (dan proyek lain) dengan satu browser + contact sheet. Dari root repo:
//   node tools/en_qa.mjs projects/<topik>/en/film-remotion <CompId> <outdir> <scale> t1 t2 ...   (bundle dulu ke build/)
//   lalu: ffmpeg -pattern_type glob -i "<outdir>/f*.jpg" -vf "scale=270:-1,tile=8xN:padding=4" -frames:v 1 sheet.jpg
import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";
const [dir, id, outdir, scale, ...ts] = process.argv.slice(2);
const req = createRequire(path.resolve(dir, "package.json"));
const { renderStill, selectComposition, openBrowser } = req("@remotion/renderer");
const serveUrl = path.resolve(dir, "build");
fs.mkdirSync(outdir, { recursive: true });
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "swangle" } });
const comp = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions: { gl: "swangle" } });
let i = 0;
for (const s of ts) {
  const out = path.resolve(outdir, `f${String(i).padStart(2, "0")}_${s}.jpg`);
  await renderStill({ composition: comp, serveUrl, output: out, frame: Math.round(parseFloat(s) * 30), scale: parseFloat(scale), imageFormat: "jpeg", jpegQuality: 80, puppeteerInstance: browser, chromiumOptions: { gl: "swangle" } });
  i++;
}
await browser.close({ silent: true });
console.log("done", i);
