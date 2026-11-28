// Font & ikon kecil. ATURAN (user 22 Nov): teks Latin pakai FREDOKA (huruf t kecil Reem Kufi/Readex Pro mirip salib).
import React from "react";
import { loadFont as loadAmiri } from "@remotion/google-fonts/Amiri";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";

export const AMIRI = loadAmiri("normal", { weights: ["400", "700"] }).fontFamily;
export const FREDOKA = loadFredoka("normal", { weights: ["500", "600", "700"] }).fontFamily;
export const GOLD = "#E9C46A", GOLDHI = "#FFE7A3";

export const ShareIcon: React.FC<{ c?: string }> = ({ c = GOLDHI }) => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <path d="M14,52 L86,18 L64,86 L48,60 Z" fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" />
    <path d="M48,60 L86,18" stroke={c} strokeWidth={6} strokeLinecap="round" />
  </svg>
);
