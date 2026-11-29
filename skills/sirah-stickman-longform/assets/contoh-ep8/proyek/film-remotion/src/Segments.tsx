// Daftar segmen film (urut).
import React from "react";
import { Seg01 } from "./Seg01";
import { Seg02 } from "./Seg02";
import { Seg03 } from "./Seg03";
import { Seg04 } from "./Seg04";
import { Seg05 } from "./Seg05";
import { Seg06 } from "./Seg06";
import { Seg07 } from "./Seg07";
import { Seg08 } from "./Seg08";
import { Seg09 } from "./Seg09";
import { Seg10 } from "./Seg10";
import { Seg11 } from "./Seg11";
import { Seg12 } from "./Seg12";
import c01 from "../public/cues/seg01.json";
import c02 from "../public/cues/seg02.json";
import c03 from "../public/cues/seg03.json";
import c04 from "../public/cues/seg04.json";
import c05 from "../public/cues/seg05.json";
import c06 from "../public/cues/seg06.json";
import c07 from "../public/cues/seg07.json";
import c08 from "../public/cues/seg08.json";
import c09 from "../public/cues/seg09.json";
import c10 from "../public/cues/seg10.json";
import c11 from "../public/cues/seg11.json";
import c12 from "../public/cues/seg12.json";

export const SEGMENTS: { id: string; C: React.FC; dur: number }[] = [
  { id: "Seg01", C: Seg01, dur: c01.duration },
  { id: "Seg02", C: Seg02, dur: c02.duration },
  { id: "Seg03", C: Seg03, dur: c03.duration },
  { id: "Seg04", C: Seg04, dur: c04.duration },
  { id: "Seg05", C: Seg05, dur: c05.duration },
  { id: "Seg06", C: Seg06, dur: c06.duration },
  { id: "Seg07", C: Seg07, dur: c07.duration },
  { id: "Seg08", C: Seg08, dur: c08.duration },
  { id: "Seg09", C: Seg09, dur: c09.duration },
  { id: "Seg10", C: Seg10, dur: c10.duration },
  { id: "Seg11", C: Seg11, dur: c11.duration },
  { id: "Seg12", C: Seg12, dur: c12.duration },
];
