// Langit malam → fajar & bukit pasir jauh (dari #66). Bintang = lingkaran.
import React from "react";
import { random } from "remotion";
import { mixH } from "./toon";

/** langit malam → fajar (layar), bintang = lingkaran kecil */
export const SkyNight: React.FC<{ t: number; dawn: number; px: number }> = ({ t, dawn, px }) => {
  const top = mixH("#05061a", "#2a2c66", dawn), mid = mixH("#141a46", "#a85e7c", dawn), low = mixH("#3a2d5c", "#ffb070", dawn);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${top} 0px, ${mid} 760px, ${low} 1180px, ${low} 1920px)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 1 - dawn * 0.85 }}>
        {new Array(110).fill(0).map((_, i) => {
          const x = (random(`sx${i}`) * 1300 - 110 - px * 0.05 + 1300) % 1300 - 110, y = 220 + random(`sy${i}`) * 820, r = 0.9 + random(`sr${i}`) ** 3 * 2.3;
          return <circle key={i} cx={x} cy={y} r={r} fill={i % 7 ? "#fff6e0" : "#c4d8ff"} opacity={0.4 + 0.45 * Math.sin(t * (1 + random(`st${i}`) * 2) + i)} />;
        })}
      </svg>
    </>
  );
};
/** bukit jauh (layar, paralaks) */
export const FarHills: React.FC<{ px: number; dawn: number; y: number }> = ({ px, dawn, y }) => {
  const mk = (seed: string, yy: number, amp: number, k: number) => {
    const ps: string[] = [];
    for (let x = -300; x <= 1400; x += 40) {
      const X = x + px * k;
      ps.push(`${x},${(yy - amp * (0.6 * Math.sin(X / 210 + random(seed) * 6) + 0.4 * Math.sin(X / 90 + random(seed + "b") * 6))).toFixed(1)}`);
    }
    return `M-300,1920 L${ps.join(" L")} L1400,1920 Z`;
  };
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <path d={mk("h1", y - 40, 60, 0.15)} fill={mixH("#1f1c3e", "#9a6a7a", dawn)} opacity={0.9} />
      <path d={mk("h2", y + 10, 40, 0.3)} fill={mixH("#17142e", "#7a5262", dawn)} />
    </svg>
  );
};

