// Kamera virtual (dari skill kamera-virtual): interpolasi keyframe, napas, kecepatan (motion blur), transform dunia, guncangan.
import { Easing } from "remotion";
import { Key } from "./timing";

export type Cam = { x: number; y: number; z: number };
export const AX = 540, AY = 830; // jangkar layar: titik fokus jendela kamera
const EASE = Easing.bezier(0.65, 0, 0.35, 1);
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const camAt = (keys: Key[], t: number): Cam => {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3] };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b[0]) {
      const p = EASE(cl((t - a[0]) / Math.max(1e-6, b[0] - a[0])));
      return { x: a[1] + (b[1] - a[1]) * p, y: a[2] + (b[2] - a[2]) * p, z: Math.exp(Math.log(a[3]) + (Math.log(b[3]) - Math.log(a[3])) * p) };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2], z: l[3] };
};
// napas kamera: zoom bergerak sangat pelan supaya shot diam tidak beku
export const cam = (keys: Key[], t: number): Cam => {
  const c = camAt(keys, t);
  return { ...c, z: c.z * (1 + 0.012 * Math.sin(t * 0.8)) };
};
export const scr = (c: Cam, wx: number, wy: number) => [AX + (wx - c.x) * c.z, AY + (wy - c.y) * c.z] as const;
export const vel = (keys: Key[], t: number) => {
  const a = cam(keys, t - 1 / 30), b = cam(keys, t);
  return { dx: (b.x - a.x) * b.z, dy: (b.y - a.y) * b.z, dz: Math.abs(Math.log(b.z / a.z)) };
};
export const worldTf = (c: Cam) => `translate(${AX - c.x * c.z} ${AY - c.y * c.z}) scale(${c.z})`;
export const shakeXY = (t: number, at: number, amp: number, dur: number) => {
  const k = t >= at && t < at + dur ? (1 - (t - at) / dur) * amp : 0;
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k] as const;
};
