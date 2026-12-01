// END CARD STANDAR sejak 29 Nov 2026 (user: "iya ganti mulai video berikutnya"). Sumber: projects/cara-makin-pintar/film-remotion/src/hud.tsx (EndCardFollow).
// Butuh dari env/toon/util: C, Stars, Rays, glow, textGlow, NIGHT, inkText, ramp, BACK, F (Fredoka); public/logo.png.
// END CARD STANDAR sejak 29 Nov 2026 (user: "iya ganti mulai video berikutnya"): CTA follow untuk TikTok/IG/YT/FB, teks saja TANPA TTS. Pertama dipakai #77.
// Waktu pop sama dengan EndCard lama (end+0.9 / +1.5 / +2.0) supaya SFX di timeline tetap pas. Tombol tanpa tanda + (lonceng saja).
export const EndCard: React.FC<{ t: number; end: number }> = ({ t, end }) => {
  const g = ramp(t, end, end + 0.7, BACK);
  const pop = (a: number) => ({ opacity: ramp(t, a, a + 0.3), scale: String(0.82 + 0.18 * ramp(t, a, a + 0.45, BACK)) });
  const Row: React.FC<{ y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, children, style }) => (
    <div style={{ position: "absolute", left: 140, top: y, width: 760, height: 0, display: "flex", alignItems: "center", justifyContent: "center", ...style }}>{children}</div>
  );
  const ring = Math.max(0, t - end - 2.2);
  const bell = 14 * Math.sin(ring * 9) * Math.exp(-((ring % 1.2) * 2.2)) * (ring > 0 ? 1 : 0);
  const k = ring > 0 ? 0.5 + 0.5 * Math.sin(ring * 4) : 0;
  return (
    <AbsoluteFill style={{ background: NIGHT.top }}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NIGHT.top}, ${NIGHT.mid} 60%, #2A3466)` }} />
      <Stars t={t} o={0.8} n={90} />
      <Rays t={t} x={520} y={560} o={0.3 * g} />
      <Row y={560} style={{ opacity: g, scale: String(0.4 + 0.6 * g) }}><Img src={staticFile("logo.png")} style={{ width: 240, height: 240, filter: glow(C.gold, 0.6) }} /></Row>
      <Row y={740} style={{ opacity: ramp(t, end + 0.35, end + 0.8) }}><div style={{ ...F, fontWeight: 700, fontSize: 62, color: C.text, textShadow: textGlow(C.gold) }}>Muslim Leveling</div></Row>
      <Row y={900} style={pop(end + 0.9)}><div style={{ ...F, fontWeight: 700, fontSize: 92, color: "#FFFFFF", textShadow: inkText(7), whiteSpace: "nowrap" }}>Follow akun ini</div></Row>
      <Row y={1080} style={pop(end + 1.5)}>
        <div style={{ ...F, fontWeight: 600, fontSize: 48, lineHeight: 1.28, color: C.text, textAlign: "center", textShadow: inkText(4) }}>
          untuk belajar Islam setiap hari,<br />biar kamu <span style={{ color: C.goldHi, fontWeight: 700 }}>makin pintar</span><br />dan makin dekat sama Allah.
        </div>
      </Row>
      <Row y={1300} style={pop(end + 2.0)}>
        <div style={{ ...F, fontWeight: 700, fontSize: 44, color: "#1A1020", background: C.gold, padding: "14px 44px", borderRadius: 999, boxShadow: `0 0 ${24 + 24 * k}px ${C.gold}99`, display: "flex", alignItems: "center", gap: 16, scale: String(1 + 0.04 * k) }}>
          <svg width={40} height={44} viewBox="0 0 40 44" style={{ rotate: `${bell}deg`, transformOrigin: "50% 8%" }}>
            <path d="M20,4 C29,4 33,11 33,19 L33,27 L37,33 L3,33 L7,27 L7,19 C7,11 11,4 20,4 Z" fill="#1A1020" />
            <circle cx={20} cy={38} r={4.5} fill="#1A1020" />
          </svg>
          Follow
        </div>
      </Row>
    </AbsoluteFill>
  );
};
