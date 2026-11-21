// Daftar segmen film (urut). Tambah satu baris + satu import per segmen baru.
import React from "react";
import { Seg01 } from "./Seg01";
import c01 from "../public/cues/seg01.json";

export const SEGMENTS: { id: string; C: React.FC; dur: number }[] = [
  { id: "Seg01", C: Seg01, dur: c01.duration },
];
