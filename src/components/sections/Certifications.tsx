"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { certifications } from "@/lib/data";
import CertificateLightbox from "@/components/ui/CertificateLightbox";

const COLOR_MAP: Record<string, { accent: string; glow: string }> = {
  blue:   { accent: "#C9A96E", glow: "rgba(201,169,110,0.2)" },
  cyan:   { accent: "#9B8AC4", glow: "rgba(155,138,196,0.2)" },
  purple: { accent: "#BDB0DC", glow: "rgba(189,176,220,0.2)" },
  indigo: { accent: "#A3C4B8", glow: "rgba(163,196,184,0.2)" },
};

function CheckmarkSVG({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
      <motion.path d="M2.5 8.5L6.5 12.5L13.5 4" stroke="#7CA89A" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.6, delay, ease: "easeOut" }} />
    </svg>
  );
}

export default function Certifications() {
  const [active, setActive] = useState<{ src: string; title: string } | null>(null);

  return (
    <section id="certifications" className="relative py-28 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 40% at 70% 50%, rgba(155,138,196,0.05) 0%, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Certifications</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Certificates{" "}
          <span style={{ background: "linear-gradient(135deg, #E2C99A, #9B8AC4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            &amp; Recognition
          </span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-base sm:text-lg mb-14 max-w-xl mx-auto" style={{ color: "#8A8A9E" }}>
          Certificates, training records, and participation from courses, hackathons, and competitions.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => {
            const colors = COLOR_MAP[cert.color] ?? COLOR_MAP.blue;
            const open = cert.image ? () => setActive({ src: cert.image as string, title: cert.name }) : undefined;
            return (
              <motion.div key={cert.name} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -2 }}
                className={`relative rounded-2xl p-6 flex flex-col gap-3 group ${open ? "cursor-pointer" : "cursor-default"}`}
                onClick={open}
                {...(open ? { role: "button", tabIndex: 0, "aria-label": `View ${cert.name} certificate`, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } } } : {})}
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)", transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s" }}>

                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                  style={{ border: `1px solid ${colors.accent}45`, boxShadow: `0 0 24px ${colors.glow} inset, 0 0 32px ${colors.glow}` }} />

                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: `${colors.accent}14`, border: `1px solid ${colors.accent}28` }}>
                    {cert.icon}
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold"
                    style={{ background: "rgba(124,168,154,0.1)", border: "1px solid rgba(124,168,154,0.22)", color: "#7CA89A" }}>
                    <CheckmarkSVG delay={0.3 + i * 0.07} />{cert.status}
                  </div>
                </div>

                <h3 className="font-bold text-sm leading-snug mt-1" style={{ color: "#F0EEE9" }}>{cert.name}</h3>
                <p className="text-sm font-semibold" style={{ color: colors.accent }}>{cert.issuer}</p>
                {cert.description && (
                  <p className="text-xs leading-relaxed" style={{ color: "#8A8A9E" }}>{cert.description}</p>
                )}
                {cert.verifyUrl && (
                  <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                    className="text-xs underline underline-offset-2" style={{ color: colors.accent }}>
                    Verify certificate
                  </a>
                )}
                {cert.image && (
                  <span className="text-xs underline underline-offset-2 self-start transition-opacity duration-300 opacity-80 group-hover:opacity-100"
                    style={{ color: colors.accent }}>
                    View certificate
                  </span>
                )}
                <div className="flex-1" />

                <div className="flex items-center justify-between pt-3 mt-1" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <span className="text-xs font-mono" style={{ color: "#4A4A5E" }}>
                    {[cert.date, cert.detail].filter(Boolean).join(" · ")}
                  </span>
                  {cert.credentialId && (
                    <span className="text-xs font-mono truncate max-w-[160px]" style={{ color: "#4A4A5E" }} title={cert.credentialId}>
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {active && (
        <CertificateLightbox src={active.src} title={active.title} onClose={() => setActive(null)} />
      )}
    </section>
  );
}

