import React from "react";
import { Composition, Still } from "remotion";
import { FULL_FRAMES, FullFilm, PARTS } from "./Full";
import { Thumb, THUMBS } from "./Thumb";
import { SHORTS, Short, shortDur } from "./Shorts";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Full" component={FullFilm} durationInFrames={FULL_FRAMES} fps={30} width={1920} height={1080} />
    {PARTS.map((s) => (
      <Composition key={s.id} id={s.id} component={s.C} durationInFrames={Math.ceil(s.dur * 30)} fps={30} width={1920} height={1080} />
    ))}
    {Object.keys(THUMBS).map((v) => (
      <Still key={v} id={`Thumb${v}`} component={() => <Thumb v={v} />} width={1920} height={1080} />
    ))}
    {SHORTS.map((sh, i) => (
      <Composition key={`Short${sh.seg}`} id={`Short${sh.seg}`} component={() => <Short i={i} />} durationInFrames={Math.ceil(shortDur(sh.seg) * 30)} fps={30} width={1080} height={1920} />
    ))}
  </>
);
