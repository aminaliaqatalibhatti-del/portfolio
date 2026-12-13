"use client";

export default function AmbientGlow() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-40" aria-hidden="true">

      {/* ══ AURORA BAND — wide cinematic sweep top ══ */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[1600px] h-[600px]"
        style={{
          background: "conic-gradient(from 195deg at 50% 0%, #C9A96E28 0deg, #BDB0DC30 55deg, #7CA89A1C 110deg, transparent 165deg)",
          filter: "blur(55px)",
          opacity: 0.85,
          borderRadius: "0 0 60% 60%",
        }}
      />

      {/* ══ TOP-LEFT — warm gold sunrise orb ══ */}
      <div
        className="absolute -top-52 -left-52 w-[820px] h-[820px] rounded-full"
        style={{
          background: "radial-gradient(circle at 40% 40%, #C9A96E 0%, #8A6430 40%, transparent 70%)",
          filter: "blur(85px)",
          opacity: 0.16,
        }}
      />

      {/* ══ TOP-RIGHT — lavender haze ══ */}
      <div
        className="absolute -top-32 -right-52 w-[700px] h-[700px] rounded-full"
        style={{
          background: "radial-gradient(circle at 60% 35%, #9B8AC4 0%, #5C4E8A 45%, transparent 70%)",
          filter: "blur(80px)",
          opacity: 0.15,
        }}
      />

      {/* ══ MID-LEFT — sage green accent ══ */}
      <div
        className="absolute top-[28%] -left-[12%] w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, #7CA89A 0%, #3D6B5E 50%, transparent 72%)",
          filter: "blur(72px)",
          opacity: 0.11,
        }}
      />

      {/* ══ MID-RIGHT — gold glow ══ */}
      <div
        className="absolute top-[32%] -right-[10%] w-[460px] h-[460px] rounded-full"
        style={{
          background: "radial-gradient(circle, #E2C99A 0%, #C9A96E 40%, transparent 70%)",
          filter: "blur(68px)",
          opacity: 0.10,
        }}
      />

      {/* ══ CENTER DEPTH — faint teal bloom ══ */}
      <div
        className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[1000px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, #7CA89A 0%, #2A4A44 50%, transparent 70%)",
          filter: "blur(110px)",
          opacity: 0.07,
        }}
      />

      {/* ══ LOWER-CENTER — lavender deep pool ══ */}
      <div
        className="absolute bottom-[-5%] left-1/2 -translate-x-1/2
                   w-[1100px] h-[480px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, #9B8AC4 0%, #4A3880 50%, transparent 70%)",
          filter: "blur(100px)",
          opacity: 0.12,
        }}
      />

      {/* ══ BOTTOM-LEFT — gold warmth ══ */}
      <div
        className="absolute -bottom-48 -left-24 w-[580px] h-[580px] rounded-full"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, #7A5A28 50%, transparent 70%)",
          filter: "blur(80px)",
          opacity: 0.11,
        }}
      />

      {/* ══ BOTTOM-RIGHT — lavender accent ══ */}
      <div
        className="absolute -bottom-32 -right-20 w-[480px] h-[480px] rounded-full"
        style={{
          background: "radial-gradient(circle, #BDB0DC 0%, #8B7AB8 45%, transparent 70%)",
          filter: "blur(70px)",
          opacity: 0.09,
        }}
      />

      {/* ══ MICRO ACCENT — center top shimmer ══ */}
      <div
        className="absolute top-[8%] left-[30%] w-[280px] h-[280px] rounded-full"
        style={{
          background: "radial-gradient(circle, #E2C99A 0%, transparent 70%)",
          filter: "blur(48px)",
          opacity: 0.09,
        }}
      />
      <div
        className="absolute top-[12%] right-[25%] w-[240px] h-[240px] rounded-full"
        style={{
          background: "radial-gradient(circle, #BDB0DC 0%, transparent 70%)",
          filter: "blur(44px)",
          opacity: 0.08,
        }}
      />

      {/* ══ EDGE VIGNETTE — frames the page ══ */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 110% 110% at 50% 50%, transparent 45%, rgba(4,4,10,0.65) 100%)",
        }}
      />
    </div>
  );
}
