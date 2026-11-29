// Peta episode Nabi 01 + 02 (proyeksi kasar dari bujur/lintang, "tidak sesuai skala").
import React from "react";
import { PetaRute } from "./Explain";

// Hijaz: x = 260 + (lon - 37.5) * 300, y = 160 + (25.2 - lat) * 170
const SEA_HIJAZ = "0,60 80,92 410,347 590,534 725,704 755,806 890,959 980,1080 0,1080";
const HILLS_HIJAZ: [number, number, number][] = [[1080, 420, 1.1], [1230, 560, 1.3], [1120, 690, 1], [1380, 760, 1.2], [1000, 330, 0.9], [1450, 420, 1]];
const MADINAH = { name: "MADINAH", x: 893, y: 284 };
const ABWA = { name: "ABWA", x: 740, y: 517 };
const MAKKAH = { name: "MAKKAH", x: 959, y: 803 };
const BANISAD = { name: "BANI SA'D", x: 1190, y: 849 };

export const PetaBaniSad: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="KE PERKAMPUNGAN BANI SA'D" at={at} until={until} sea={SEA_HIJAZ} seaLabel={[330, 640]} hills={HILLS_HIJAZ}
    tents={[[1150, 930], [1220, 945], [1275, 910]]}
    places={[{ ...MAKKAH, at, big: true, anchor: "end", dx: -30, dy: 12 }, { ...BANISAD, at: at + 0.6, color: "#5A3B22", dy: -40 }]}
    legs={[{ from: 0, to: 1, at: at + 0.6, dur: 1.4, label: "PADANG PASIR" }]} />
);
export const PetaMadinah: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="MAKKAH KE MADINAH" at={at} until={until} sea={SEA_HIJAZ} seaLabel={[330, 640]} hills={HILLS_HIJAZ} palms={[[860, 250], [930, 240]]}
    places={[{ ...MAKKAH, at, big: true, anchor: "start", dx: 34, dy: 12 }, { ...MADINAH, at: at + 0.5, big: true, anchor: "start", dx: 34, dy: 12 }]}
    legs={[{ from: 0, to: 1, at: at + 0.5, dur: 1.6, label: "± 450 KM" }]} />
);
export const PetaAbwa: React.FC<{ at: number; until: number; kAbwa: number }> = ({ at, until, kAbwa }) => (
  <PetaRute title="PERJALANAN PULANG" at={at} until={until} sea={SEA_HIJAZ} seaLabel={[330, 640]} hills={HILLS_HIJAZ} palms={[[860, 250], [930, 240]]}
    places={[{ ...MADINAH, at, big: true, anchor: "start", dx: 34, dy: 12 }, { ...MAKKAH, at, big: true, anchor: "start", dx: 34, dy: 12 },
      { ...ABWA, at: kAbwa, color: "#B3122E", anchor: "end", dx: -30, dy: 12 }]}
    legs={[{ from: 0, to: 2, at: at + 0.3, dur: kAbwa - at - 0.3 > 0.6 ? kAbwa - at - 0.3 : 1.2 }]}
    stamp={{ text: "BERHENTI DI ABWA", at: kAbwa + 0.6, x: 520, y: 330 }} />
);

// Makkah ke Syam: x = 500 + (lon - 34) * 150, y = 190 + (33.5 - lat) * 62
const RED = "650,438 740,593 980,717 1100,779 1190,841 1257,903 1272,940 1340,996 1400,1080 1030,1080 920,903 725,779 560,600 600,520";
export const PetaSyam: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="KAFILAH KE NEGERI SYAM" at={at} until={until} sea={RED} seaLabel={[835, 820]}
    hills={[[1450, 600, 1.1], [1500, 820, 1], [1180, 470, 0.9], [1050, 330, 1]]}
    places={[{ name: "MAKKAH", x: 1374, y: 939, at, big: true, anchor: "start", dx: 34, dy: 12 },
      { name: "MADINAH", x: 1341, y: 750, at: at + 0.9, anchor: "start", dx: 30, dy: 12 },
      { name: "SYAM", x: 875, y: 270, at: at + 2.0, big: true, anchor: "start", dx: 34, dy: 12 }]}
    legs={[{ from: 0, to: 1, at: at + 0.4, dur: 0.9 }, { from: 1, to: 2, at: at + 1.3, dur: 1.4, label: "± 1.300 KM" }]}
    note="Syam = wilayah Suriah, Yordania, Palestina, dan Lebanon sekarang. Ilustrasi sederhana."
  />
);

// Tiga tempat yang membentuk hidup beliau (Ep 2): Bani Sa'd, Madinah, Makkah
export const PetaTigaTempat: React.FC<{ at: number; until: number; k: [number, number, number] }> = ({ at, until, k }) => (
  <PetaRute title="TIGA TEMPAT YANG MEMBENTUKNYA" at={at} until={until} sea={SEA_HIJAZ} seaLabel={[330, 640]} hills={HILLS_HIJAZ}
    tents={[[1150, 930], [1220, 945], [1275, 910]]} palms={[[860, 250], [930, 240]]}
    places={[{ ...BANISAD, at: k[0], color: "#5A3B22", dy: -40 }, { ...MADINAH, at: k[1], big: true, anchor: "start", dx: 34, dy: 12 },
      { ...MAKKAH, at: k[2], big: true, anchor: "end", dx: -30, dy: 12 }]}
    legs={[]} />
);

// ================= Nabi 03 "Iqra'" =================
// Makkah → Gunung Nur (±5 km ke timur laut), peta dekat tanpa laut.
export const PetaHira: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="MAKKAH → GUA HIRA" at={at} until={until}
    hills={[[1290, 430, 1.9], [1150, 520, 1.1], [1460, 560, 1.2], [620, 820, 1.2], [480, 640, 1], [880, 900, 1], [1650, 380, 1.1], [760, 380, 0.9]]}
    places={[{ name: "MAKKAH", x: 700, y: 700, at: at + 0.3, big: true, dy: 70 }, { name: "GUNUNG NUR", x: 1300, y: 380, at: at + 0.8, big: true, color: C_NUR, dy: -92 }]}
    legs={[{ from: 0, to: 1, at: at + 1.0, dur: 1.4, label: "± 5 KM" }]}
    stamp={{ text: "GUA HIRA", sub: "gua kecil di dekat puncak", at: at + 2.2, x: 1580, y: 620 }}
    note="Ilustrasi sederhana, tidak sesuai skala" />
);
const C_NUR = "#FFE9A8";

// Yaman → Makkah, kafilah Abu Bakar pulang.
export const PetaYaman: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="PULANG DARI YAMAN" at={at} until={until}
    sea="0,60 80,92 410,347 590,534 725,704 755,806 890,959 980,1080 0,1080"
    seaLabel={[330, 640]} hills={[[1080, 420, 1.1], [1230, 560, 1.3], [1120, 690, 1], [1380, 760, 1.2]]}
    places={[{ name: "MAKKAH", x: 959, y: 420, at: at + 0.3, big: true, anchor: "end", dx: -30, dy: 12 }, { name: "YAMAN", x: 1380, y: 960, at: at + 0.5, big: true, anchor: "start", dx: 34, dy: 12 }]}
    legs={[{ from: 1, to: 0, at: at + 0.8, dur: 1.8 }]} />
);

// ================= Nabi 04 "Seruan dari Bukit Shafa" =================
// Ka'bah → Bukit Shafa (bersebelahan) → Darul Arqam di lerengnya. Peta dekat tanpa laut.
export const PetaShafa: React.FC<{ at: number; until: number }> = ({ at, until }) => (
  <PetaRute title="KA'BAH → BUKIT SHAFA" at={at} until={until}
    hills={[[1240, 470, 1.6], [1400, 560, 1.1], [520, 300, 1.2], [380, 820, 1.1], [1650, 340, 1.0], [760, 900, 0.9]]}
    places={[{ name: "KA'BAH", x: 760, y: 640, at: at + 0.3, big: true, dy: 76 }, { name: "BUKIT SHAFA", x: 1240, y: 470, at: at + 0.8, big: true, dy: -96 },
      { name: "DARUL ARQAM", x: 1330, y: 640, at: at + 1.6, color: "#FFE9A8", anchor: "start", dx: 30, dy: 12 }]}
    legs={[{ from: 0, to: 1, at: at + 1.0, dur: 1.0, label: "SANGAT DEKAT" }]}
    note="Ilustrasi sederhana, tidak sesuai skala" />
);
