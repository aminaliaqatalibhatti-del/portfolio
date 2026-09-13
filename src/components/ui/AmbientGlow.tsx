"use client";

export default function AmbientGlow() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">

      {/* ── Aurora sweep — top center wide band ── */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2
                   w-[1400px] h-[500px] rounded-full"
        style={{
          background:
            "conic-gradient(from 200deg at 50% 0%, #C9A96E18 0deg, #9B8AC422 60deg, #7CA89A14 120deg, transparent 180deg)",
          filter: "blur(60px)",
          opacity: 0.7,
        }}
      />

      {/* ── Top-left gold orb ── */}
      <div
        className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, transparent 65%)",
          filter: "blur(90px)",
          opacity: 0.1,
        }}
      />

      {/* ── Top-right lavender orb ── */}
      <div
        className="absolute -top-20 -right-40 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, #9B8AC4 0%, transparent 65%)",
          filter: "blur(80px)",
          opacity: 0.09,
        }}
      />

      {/* ── Center-left sage accent ── */}
      <div
        className="absolute top-[35%] -left-[8%] w-[420px] h-[420px] rounded-full"
        style={{
          background: "radial-gradient(circle, #7CA89A 0%, transparent 70%)",
          filter: "blur(70px)",
          opacity: 0.07,
        }}
      />

      {/* ── Center-right gold mid accent ── */}
      <div
        className="absolute top-[40%] -right-[6%] w-[380px] h-[380px] rounded-full"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, transparent 70%)",
          filter: "blur(65px)",
          opacity: 0.06,
        }}
      />

      {/* ── Bottom-center lavender pool ── */}
      <div
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2
                   w-[900px] h-[400px] rounded-full"
        style={{
          background: "radial-gradient(ellipse, #9B8AC4 0%, transparent 65%)",
          filter: "blur(100px)",
          opacity: 0.07,
        }}
      />

      {/* ── Bottom-left gold ── */}
      <div
        className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, transparent 70%)",
          filter: "blur(75px)",
          opacity: 0.065,
        }}
      />

      {/* ── Subtle full-page vignette ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
