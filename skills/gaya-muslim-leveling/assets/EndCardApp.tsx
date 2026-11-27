// END CARD standar (sejak #64, 25 Nov 2026, user: "Semua video berikutnya"). Sumber: projects/sapi-baqarah/film-remotion/src/hud.tsx (EndCard).
// Butuh dari env/toon/util: C, Stars, Rays, glow, textGlow, NIGHT, inkText, ramp, BACK, F (Fredoka); public/logo.png.
// END CARD standar sejak #64 (user 25 Nov: SEMUA video): logo + nama + ajakan aplikasi. Teks saja, TANPA logo Google Play/merek lain. END_CARD = 5.0 dtk.
export const EndCard: React.FC<{ t: number; end: number }> = ({ t, end }) => {
  const g = ramp(t, end, end + 0.7, BACK);
  const pop = (a: number) => ({ opacity: ramp(t, a, a + 0.3), scale: String(0.82 + 0.18 * ramp(t, a, a + 0.45, BACK)) });
  const Row: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
    <div style={{ position: "absolute", left: 140, top: y, width: 760, height: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>
  );
  const arrow = 6 * Math.sin(Math.max(0, t - end - 2.0) * 6);
  return (
    <AbsoluteFill style={{ background: NIGHT.top }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NIGHT.top}, ${NIGHT.mid} 60%, #2A3466)` }} />
      <Stars t={t} o={0.8} n={90} />
      <Rays t={t} x={520} y={640} o={0.3 * g} />
      <Row y={640} style={{ opacity: g, scale: String(0.4 + 0.6 * g) }}><Img src={staticFile("logo.png")} style={{ width: 330, height: 330, filter: glow(C.gold, 0.6) }} /></Row>
      <Row y={880} style={{ opacity: ramp(t, end + 0.35, end + 0.8) }}><div style={{ ...F, fontWeight: 700, fontSize: 80, color: C.text, textShadow: textGlow(C.gold) }}>Muslim Leveling</div></Row>
      <Row y={1040} style={pop(end + 0.9)}><div style={{ ...F, fontWeight: 700, fontSize: 64, color: "#FFFFFF", textShadow: inkText(6), whiteSpace: "nowrap" }}>Ingin lebih rajin shalat?</div></Row>
      <Row y={1170} style={pop(end + 1.5)}>
        <div style={{ ...F, fontWeight: 600, fontSize: 40, lineHeight: 1.2, color: C.text, textAlign: "center", textShadow: inkText(4) }}>
          Download aplikasi <span style={{ color: C.goldHi, fontWeight: 700 }}>Muslim Leveling</span><br />di Play Store
        </div>
      </Row>
      <Row y={1330} style={pop(end + 2.0)}>
        <div style={{ ...F, fontWeight: 700, fontSize: 36, color: "#1A1020", background: C.gold, padding: "12px 34px", borderRadius: 999, boxShadow: `0 0 30px ${C.gold}88`, display: "flex", alignItems: "center", gap: 14 }}>
          <svg width={34} height={38} viewBox="0 0 34 38" style={{ translate: `0 ${arrow}px` }}>
            <path d="M17,2 L17,24 M7,15 L17,25 L27,15" stroke="#1A1020" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M4,34 L30,34" stroke="#1A1020" strokeWidth={6} strokeLinecap="round" />
          </svg>
          Download sekarang
        </div>
      </Row>
    </AbsoluteFill>
  );
};
