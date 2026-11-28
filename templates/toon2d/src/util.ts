// Pembantu waktu (tanpa cues): ramp/win aman untuk rentang pendek, pulse, kick.
import { Easing, interpolate } from "remotion";

export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE = Easing.bezier(0.65, 0, 0.35, 1);
export const BACK = Easing.out(Easing.back(1.8));
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ramp = (t: number, a: number, b: number, e: (x: number) => number = OUT) =>
  b - a < 1e-3 ? (t >= b ? 1 : 0) : interpolate(t, [a, b], [0, 1], { ...clamp, easing: e });
export const win = (t: number, a: number, b: number, f = 0.35) => {
  const g = Math.min(f, (b - a) / 2 - 1e-3);
  return g <= 1e-3 ? 0 : interpolate(t, [a - g, a, b - g, b], [0, 1, 1, 0], clamp);
};
export const pulse = (t: number, at: number, dur = 0.6) => (t < at ? 0 : Math.max(0, 1 - (t - at) / dur));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** bintang 5 sudut (bukan 4/6) */
export const star5 = (cx: number, cy: number, r: number, r2 = r * 0.45) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r2 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return "M" + pts.join(" L") + " Z";
};
