// Waktu kata kunci & event visual #71 timbangan-khamr. MURNI (tanpa import) supaya bisa dibaca node:
//   node --experimental-strip-types skills/kamera-virtual/scripts/k.mts projects/timbangan-khamr  -> shots/k.txt
// Narasi = take1 + tighten 1.0/0.8. Indeks kata = voice/narasi.json.
export type Wd = { w: string; s: number; e: number; k?: string };
export type Key = [number, number, number, number];

export const makeTiming = (W: Wd[], starts: number[]) => {
  const w = (i: number) => W[i].s;
  const we = (i: number) => W[i].e;
  const [, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, END] = starts;
  const K = {
    // 1 hook
    khamr1: w(3), manfaat1: w(5), tapi1: w(6), haram1: w(8),
    // 2
    orang: w(9), bertanya2: w(10), jawabannya: w(12), turun: w(13), surat2: w(15), kedua: w(16),
    // 3 QS 2:219
    baqarah: w(19), n219: w(21), allah3: w(22), mereka: w(24), khamr3: w(28), judi: w(30), katakanlah: w(31), keduanya3: w(33),
    dosa3: w(35), besar3: w(36), beberapa: w(38), manfaat3: w(39), manusia: w(41), tetapi: w(42), dosanya: w(43), lebih3: w(44), besar3b: w(45), manfaatnya3: w(47),
    // 4
    perhatikan: w(48), tidak4: w(51), dikatakan: w(52), ayat4: w(53), bilang: w(56), tidakAda: w(57), kebaikan: w(59), sama: w(60), dalamnya: w(63),
    // 5
    ia: w(64), meletakkan: w(65), keduanya5: w(66), timbangan5: w(69), lalu5: w(70), memberitahumu: w(71), sisi: w(72), mana: w(73), lebih5: w(75), berat5: w(76),
    // 6
    apakah: w(77), masih: w(80), hari6: w(82), ini6: w(83),
    // 7 studi 2018
    n2018: w(85), studi: w(87), global: w(88), raksasa: w(89), meneliti: w(90), alkohol7: w(91), kesimpulan: w(92), tingkat: w(93), minum: w(94), paling: w(96), aman: w(97), nol: w(99),
    // 8 WHO
    organisasi: w(101), mencatat: w(104), n26: w(105), juta: w(106), kematian8: w(107), setiap: w(108), tahun8: w(109), alkohol8: w(111), hampir: w(112), satu: w(113), n20: w(115), kematian8b: w(116),
    // 9 bertahap
    tapi9: w(117), khamr9: w(118), dilarang: w(120), semalam: w(122), pertama: w(123), timbangan9: w(124), lalu9: w(126), jangan9: w(127), shalat9: w(129), mabuk9: w(132),
    // 10 QS 4:43
    annisa: w(135), n43: w(137), janganlah: w(140), mendekati: w(142), shalat10: w(143), sedang: w(144), mabuk10: w(148), sampai10: w(149), mengerti: w(151), ucapkan: w(155),
    // 11
    lalu11: w(156), kata: w(157), terakhir: w(158), khamr11: w(159), menghalangimu: w(160), mengingat11: w(162), allah11: w(163), shalat11: w(166),
    // 12 QS 5:91
    maidah: w(169), n91: w(171), dan12: w(174), menghalangi: w(175), mengingat12: w(178), shalat12: w(182), maka: w(183), tidakkah: w(184), berhenti12: w(187), berhenti12e: we(187),
    // 13 sahabat
    para: w(188), sahabat: w(189), menjawab: w(191), kami1: w(192), berhenti1: w(193), kami2: w(194), berhenti2: w(195), hari13: w(196), khamr13: w(198),
    ditumpahkan: w(199), mengalir: w(201), jalan: w(203), madinah: w(204),
    // 14 payoff
    jadi: w(205), menyebut14: w(207), manfaatnya14: w(208), tapi14: w(209), haram14: w(211), karena: w(212), timbangannya: w(213), tidakPernah: w(214), disembunyikan: w(216),
    dua: w(217), sisi14: w(218), ditunjukkan: w(219), satu14: w(220), lebih14: w(221), berat14: w(222),
    // 15
    n1400: w(223), kemudian: w(225), angka: w(226), condong: w(228), arah: w(230), sama15: w(232),
    // 16
    agar: w(233), berpikir: w(235),
    // 17 CTA
    kirim: w(236), temanmu: w(238), perlu: w(240), mendengar: w(241), ini17: w(242),
  };
  const EV = {
    // 1 hook: kendi, koin manfaat, batu dosa, stempel
    jugGlow: K.khamr1 - 0.1, coins1: K.manfaat1 - 0.05, stone1: K.tapi1 + 0.1, stamp1: K.haram1 + 0.2,
    // 2 orang bertanya
    q1: K.orang, q2: K.orang + 0.35, q3: K.bertanya2 + 0.1, q4: K.bertanya2 + 0.45, beam2: K.jawabannya, mushaf2: K.turun - 0.1, chip2: K.kedua - 0.15,
    // 3 ayat 2:219
    mushaf3: S3, pill3: K.n219 - 0.2, rays3: K.allah3, card3: K.mereka - 0.2, jug3: K.khamr3 - 0.1, arrows3: K.judi - 0.1,
    stone3: K.dosa3 - 0.05, coin3a: K.beberapa, coin3b: K.beberapa + 0.3, coin3c: K.manfaat3, stone3b: K.dosanya - 0.05, tilt3: K.lebih3, label3: K.besar3b, lift3: K.manfaatnya3,
    // 4 perhatikan (zoom ke piring manfaat)
    zoom4: S4, lens4: K.perhatikan + 0.1, ghost4: K.dikatakan - 0.1, strike4: K.tidakAda, glint4: K.kebaikan, chip4: K.dalamnya - 0.1,
    // 5 timbangan
    zoomOut5: S5, place5: K.keduanya5 - 0.1, glow5: K.timbangan5, dial5: K.memberitahumu, left5: K.sisi, right5: K.mana + 0.1, lock5: K.berat5 - 0.05,
    // 6 hari ini
    whip6: S6, city6: S6 + 0.25, drop6: K.masih - 0.2, chip6: K.hari6 - 0.05, q6: K.ini6,
    // 7 studi 2018
    year7: K.n2018 - 0.1, paper7: K.studi - 0.2, globe7: K.global - 0.1, flask7: K.meneliti, graph7: K.kesimpulan, curve7: K.tingkat, heart7: K.tingkat + 0.4,
    safe7: K.paling, zero7: K.nol - 0.05, who23: K.nol - 1.1,
    // 8 WHO
    report8: K.organisasi - 0.1, count8: K.n26 - 0.15, countEnd8: K.kematian8, glass8: K.setiap - 0.1, grid8: K.hampir - 0.1, gray8: K.n20 + 0.2, pill8: K.hampir + 0.4,
    // 9 bertahap
    moon9: K.khamr9 - 0.1, strike9: K.semalam, stair9: K.pertama - 0.15, step1: K.timbangan9 - 0.1, step2: K.lalu9, chip9: K.shalat9 - 0.1, lock9: K.mabuk9,
    // 10 QS 4:43
    mushaf10: S10, pill10: K.n43 - 0.2, card10: K.janganlah - 0.2, walk10: K.janganlah, stop10: K.shalat10, clock10: K.mabuk10 - 0.1, spin10: K.mengerti - 0.1, enter10: K.ucapkan,
    // 11 kata terakhir
    stair11: S11, step3: K.terakhir - 0.1, jug11: K.khamr11 - 0.1, wall11: K.menghalangimu, tasbih11: K.mengingat11 - 0.05, rug11: K.shalat11 - 0.1,
    // 12 QS 5:91
    mushaf12: S12, pill12: K.n91 - 0.2, card12: K.dan12 - 0.2, lock12: K.berhenti12 + 0.1, chip12: K.berhenti12e + 0.1,
    // 13 sahabat berhenti
    crowd13: S13, b1: K.kami1 - 0.05, b2: K.kami2 - 0.05, b3: K.berhenti2 + 0.25, b4: K.berhenti2 + 0.55, jars13: K.hari13 - 0.1,
    tip1: K.ditumpahkan - 0.1, tip2: K.ditumpahkan + 0.2, tip3: K.ditumpahkan + 0.5, tip4: K.ditumpahkan + 0.8, flow13: K.mengalir - 0.1, map13: K.jalan - 0.15,
    // 14 payoff
    scale14: S14, glowL14: K.manfaatnya14 - 0.05, stamp14: K.haram14 + 0.1, close14: K.karena - 0.1, open14: K.tidakPernah, spotL14: K.dua, spotR14: K.ditunjukkan, drop14: K.lebih14,
    // 15 1.400 tahun
    tl15: S15 + 0.1, tlNow15: K.kemudian, data1: K.angka - 0.1, data2: K.angka + 0.25, data3: K.angka + 0.55, tilt15: K.condong,
    // 16 agar kamu berpikir
    card16: S16 + 0.05,
    // 17 CTA
    phone: S17 + 0.1, send: K.kirim + 0.3, fly: K.perlu,
    end: END,
  };
  return { K, EV, CAM: [] as Key[], S: { S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, END } };
};
