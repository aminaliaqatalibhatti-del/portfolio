"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin, Calendar } from "lucide-react";
import { education } from "@/lib/data";

const STRIPE_COLORS = ["#C9A96E", "#9B8AC4"];
const TIER_LABELS   = ["Top 10 World Ranking", "Top 50 World Ranking"];
const TIER_WIDTHS   = ["90%", "75%"];
const TIER_COLORS   = ["#C9A96E", "#9B8AC4"];

export default function Education() {
  return (
    <section id="education" className="relative py-28 overflow-hidden" style={{ background: "#09090E" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 40% at 30% 50%, rgba(155,138,196,0.05) 0%, transparent 65%)" }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Education</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Academic{" "}
          <span style={{ background: "linear-gradient(135deg, #E2C99A, #9B8AC4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Foundation
          </span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-base sm:text-lg mb-14 max-w-xl mx-auto" style={{ color: "#8A8A9E" }}>
          Built on rigorous academic training at world-class institutions.
        </motion.p>

        <div className="flex flex-col gap-6">
          {education.map((edu, idx) => (
            <motion.div key={edu.school} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: idx * 0.12 }}
              whileHover={{ y: -4 }} className="relative rounded-2xl overflow-hidden group cursor-default"
              style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 4px 32px rgba(0,0,0,0.35)", transition: "border-color 0.3s, box-shadow 0.3s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = `${STRIPE_COLORS[idx]}35`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)"; }}>

              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-300 group-hover:w-[4px]"
                style={{ background: STRIPE_COLORS[idx], boxShadow: `0 0 14px ${STRIPE_COLORS[idx]}60` }} />

              <div className="pl-8 pr-6 py-7 sm:pl-10">
                <div className="flex items-start gap-5 mb-5">
                  <div className="flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-4xl"
                    style={{ background: `${STRIPE_COLORS[idx]}14`, border: `1px solid ${STRIPE_COLORS[idx]}28` }}>
                    {edu.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg sm:text-xl leading-snug mb-1" style={{ color: "#F0EEE9" }}>{edu.degree}</h3>
                    <p className="font-semibold text-base" style={{ color: STRIPE_COLORS[idx] }}>{edu.school}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <span className="flex items-center gap-1.5 text-sm" style={{ color: "#8A8A9E" }}><Calendar className="w-3.5 h-3.5" style={{ color: "#4A4A5E" }} />{edu.period}</span>
                  <span className="flex items-center gap-1.5 text-sm" style={{ color: "#8A8A9E" }}><MapPin className="w-3.5 h-3.5" style={{ color: "#4A4A5E" }} />{edu.location}</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold px-3 py-1 rounded-lg"
                    style={{ color: "#C9A96E", background: "rgba(201,169,110,0.1)", border: "1px solid rgba(201,169,110,0.22)" }}>
                    <Award className="w-3.5 h-3.5" />GPA {edu.gpa}
                  </span>
                </div>

                <ul className="flex flex-col gap-2.5 mb-6">
                  {edu.highlights.map((h, hi) => (
                    <motion.li key={hi} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.25 + hi * 0.08 }}
                      className="flex items-start gap-2.5 text-sm" style={{ color: "#B0AEBB" }}>
                      <GraduationCap className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: STRIPE_COLORS[idx] }} />{h}
                    </motion.li>
                  ))}
                </ul>

                <div>
                  <p className="text-xs font-mono mb-2 tracking-wider uppercase" style={{ color: "#4A4A5E" }}>University Prestige Tier</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <motion.div className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${TIER_COLORS[idx]}, ${TIER_COLORS[(idx + 1) % 2]})`, boxShadow: `0 0 8px ${TIER_COLORS[idx]}60` }}
                        initial={{ width: 0 }} whileInView={{ width: TIER_WIDTHS[idx] }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }} />
                    </div>
                    <span className="text-xs font-semibold whitespace-nowrap" style={{ color: TIER_COLORS[idx] }}>{TIER_LABELS[idx]}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
