"use client";

export default function AmbientGlow() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Top-left gold blob */}
      <div
        className="absolute -top-48 -left-48 w-[680px] h-[680px] rounded-full opacity-[0.055]"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Top-right lavender blob */}
      <div
        className="absolute -top-24 -right-48 w-[560px] h-[560px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #9B8AC4 0%, transparent 70%)",
          filter: "blur(72px)",
        }}
      />
      {/* Mid sage blob — very subtle */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[900px] h-[420px] rounded-full opacity-[0.025]"
        style={{
          background: "radial-gradient(ellipse, #7CA89A 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      {/* Bottom-right gold blob */}
      <div
        className="absolute -bottom-48 -right-24 w-[540px] h-[540px] rounded-full opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, #C9A96E 0%, transparent 70%)",
          filter: "blur(72px)",
        }}
      />
      {/* Bottom-left lavender accent */}
      <div
        className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-[0.035]"
        style={{
          background: "radial-gradient(circle, #9B8AC4 0%, transparent 70%)",
          filter: "blur(64px)",
        }}
      />
    </div>
  );
}
