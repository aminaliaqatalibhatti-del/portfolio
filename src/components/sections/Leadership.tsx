"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { leadership } from "@/lib/data";

const CARD_ACCENTS   = ["#C9A96E", "#9B8AC4", "#7CA89A", "#E2C99A"];
const COMMUNITY_STATS = [
  { label: "Students Mentored", value: "20+",   color: "#C9A96E" },
  { label: "PRs Reviewed",      value: "200+",  color: "#9B8AC4" },
  { label: "Event Attendees",   value: "1000+", color: "#7CA89A" },
  { label: "Community Members", value: "500+",  color: "#E2C99A" },
];

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-28 overflow-hidden" style={{ background: "#09090E" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 40% at 50% 80%, rgba(155,138,196,0.05) 0%, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Leadership &amp; Volunteering</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Driving{" "}
          <span style={{ background: "linear-gradient(135deg, #E2C99A, #9B8AC4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Community Impact
          </span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-base sm:text-lg mb-14 max-w-xl mx-auto" style={{ color: "#8A8A9E" }}>
          Mentoring the next generation of AI engineers and building inclusive tech communities.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {leadership.map((item, i) => {
            const accent = CARD_ACCENTS[i % CARD_ACCENTS.length];
            return (
              <motion.div key={item.role} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl p-6 group cursor-default overflow-hidden"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 24px rgba(0,0,0,0.3)", transition: "transform 0.3s, box-shadow 0.3s" }}
                whileHover={{ y: -4 }}>

                <div className="absolute left-0 top-0 bottom-0 w-0 group-hover:w-[3px] rounded-l-2xl transition-all duration-300"
                  style={{ background: accent, boxShadow: `0 0 10px ${accent}70` }} />
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
                  style={{ border: `1px solid ${accent}35`, boxShadow: `0 0 24px ${accent}12 inset` }} />

                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
                  style={{ background: `${accent}14`, border: `1px solid ${accent}28` }}>
                  {item.icon}
                </div>

                <h3 className="font-bold text-lg leading-snug mb-1" style={{ color: "#F0EEE9" }}>{item.role}</h3>
                <p className="text-sm font-semibold mb-1" style={{ color: accent }}>{item.organization}</p>
                <p className="text-xs font-mono mb-3" style={{ color: "#4A4A5E" }}>{item.period}</p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#8A8A9E" }}>{item.description}</p>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: `${accent}10`, border: `1px solid ${accent}30`, color: accent }}>
                  <TrendingUp className="w-3.5 h-3.5" aria-hidden />
                  {item.impact}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-2xl p-7" style={{ background: "rgba(255,255,255,0.02)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.055)" }}>
          <p className="text-xs font-mono tracking-[0.2em] uppercase mb-6 text-center" style={{ color: "#4A4A5E" }}>Community Impact</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {COMMUNITY_STATS.map((stat, si) => (
              <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.35 + si * 0.07 }} className="text-center">
                <p className="text-3xl font-bold font-mono mb-1" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-xs leading-snug" style={{ color: "#8A8A9E" }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
