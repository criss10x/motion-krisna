// Film penuh = semua segmen berurutan + end screen. Tiap segmen membawa audionya sendiri (public/audio/segNN.wav).
import React from "react";
import { Series } from "remotion";
import { SEGMENTS } from "./Segments";
import { EndScreen, END_SCREEN } from "./EndScreen";

export const PARTS: { id: string; C: React.FC; dur: number }[] = [...SEGMENTS, { id: "End", C: EndScreen, dur: END_SCREEN }];
export const FULL_FRAMES = PARTS.reduce((n, p) => n + Math.ceil(p.dur * 30), 0);

export const FullFilm: React.FC = () => (
  <Series>
    {PARTS.map((p) => (
      <Series.Sequence key={p.id} durationInFrames={Math.ceil(p.dur * 30)}>
        <p.C />
      </Series.Sequence>
    ))}
  </Series>
);
