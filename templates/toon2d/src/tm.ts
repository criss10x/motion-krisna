// Waktu bersama (memuat cues.json). Komponen mengimpor dari sini.
import cues from "../public/cues.json";
import { makeTiming, Wd } from "./timing";

export const WORDS = cues.words as Wd[];
export const STARTS = cues.scenes.map((s) => s.start);
export const TM = makeTiming(WORDS, STARTS);
export const K = TM.K;
export const EV = TM.EV;
export const END = TM.S.END;
