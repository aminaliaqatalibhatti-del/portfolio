"use client";

import { motion } from "framer-motion";
import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { beyondTechnology } from "@/lib/data";

const COLORS = {
  gold:     { accent: "#C9A96E", glow: "rgba(201,169,110,0.2)" },
  lavender: { accent: "#9B8AC4", glow: "rgba(155,138,196,0.2)" },
};

export default function BeyondTechnology() {
  return (
    <section id="beyond-technology" className="relative py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Beyond Technology</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl sm:text-3xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Creative{" "}
          <span style={{ background: "linear-gradient(135deg, #E2C99A, #9B8AC4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Interests
          </span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-sm sm:text-base mb-10 max-w-lg mx-auto" style={{ color: "#8A8A9E" }}>
          A couple of creative activities I enjoy outside of software development.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {beyondTechnology.map((item, i) => {
            const colors = COLORS[item.color];
            const Icon = item.platform === "instagram" ? Instagram : Youtube;
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className="relative rounded-2xl p-6 flex flex-col gap-3 group"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)", transition: "border-color 0.3s, box-shadow 0.3s, transform 0.3s" }}>

                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                  style={{ border: `1px solid ${colors.accent}45`, boxShadow: `0 0 24px ${colors.glow} inset, 0 0 32px ${colors.glow}` }} />

                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${colors.accent}14`, border: `1px solid ${colors.accent}28` }}>
                    <Icon className="w-5 h-5" style={{ color: colors.accent }} aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base leading-snug" style={{ color: "#F0EEE9" }}>{item.title}</h3>
                    <p className="text-sm font-semibold" style={{ color: colors.accent }}>{item.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: "#8A8A9E" }}>{item.description}</p>

                {item.images && item.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {item.images.slice(0, 3).map((img) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={img.src} src={img.src} alt={img.alt} loading="lazy"
                        className="w-full aspect-square object-cover rounded-lg"
                        style={{ border: "1px solid rgba(255,255,255,0.06)" }} />
                    ))}
                  </div>
                )}

                <div className="flex-1" />

                <div className="flex items-center justify-between gap-3 pt-3 mt-1" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <span className="text-xs font-mono truncate" style={{ color: "#4A4A5E" }}>{item.handle}</span>
                  <a href={item.url} target="_blank" rel="noopener noreferrer"
                    aria-label={`${item.linkLabel} (opens in a new tab)`}
                    className="inline-flex items-center gap-1 text-xs font-semibold underline-offset-2 hover:underline flex-shrink-0"
                    style={{ color: colors.accent }}>
                    {item.linkLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
