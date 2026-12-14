"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { MapPin, Calendar, ChevronDown, CheckCircle2, Sparkles } from "lucide-react";
import { experience } from "@/lib/data";

type ExperienceEntry = (typeof experience)[number];

const categoryStyle: Record<string, { bg: string; text: string; border: string }> = {
  "Software Development": { bg: "rgba(201,169,110,0.1)",  text: "#E2C99A", border: "rgba(201,169,110,0.22)" },
  "Leadership":           { bg: "rgba(155,138,196,0.1)",  text: "#BDB0DC", border: "rgba(155,138,196,0.22)" },
  "Social Impact":        { bg: "rgba(124,168,154,0.1)",  text: "#A3C4B8", border: "rgba(124,168,154,0.22)" },
  "Academic":             { bg: "rgba(155,138,196,0.1)",  text: "#BDB0DC", border: "rgba(155,138,196,0.22)" },
  "Hackathon":            { bg: "rgba(226,201,154,0.1)",  text: "#E2C99A", border: "rgba(226,201,154,0.22)" },
};

function SectionLabel({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
      <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>{text}</span>
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
    </motion.div>
  );
}

function TimelineSpine() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  return (
    <div ref={ref} className="absolute left-[22px] top-0 bottom-0 w-px overflow-hidden hidden sm:block" aria-hidden>
      <div className="absolute inset-0" style={{ background: "rgba(255,255,255,0.03)" }} />
      <motion.div initial={{ height: 0 }} animate={inView ? { height: "100%" } : {}} transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }} className="absolute top-0 left-0 right-0"
        style={{ background: "linear-gradient(180deg, #C9A96E 0%, #9B8AC4 50%, #7CA89A 85%, transparent 100%)", opacity: 0.6 }} />
    </div>
  );
}

function TimelineDot({ accent, active }: { accent: string; active: boolean }) {
  return (
    <div className="absolute left-[11px] top-8 w-[22px] h-[22px] hidden sm:flex items-center justify-center z-10" aria-hidden>
      <AnimatePresence>
        {active && (
          <motion.div key="pulse" initial={{ scale: 0.6, opacity: 0.8 }} animate={{ scale: 2.2, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }} className="absolute w-[22px] h-[22px] rounded-full" style={{ background: accent }} />
        )}
      </AnimatePresence>
      <div className="w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center transition-all duration-300"
        style={{ borderColor: accent, background: active ? accent + "28" : "#09090E", boxShadow: active ? `0 0 14px ${accent}70` : "none" }}>
        <div className="w-2 h-2 rounded-full" style={{ background: accent }} />
      </div>
    </div>
  );
}

function YearBadge({ period, accent }: { period: string; accent: string }) {
  const year = period.split(" – ")[0].split(" ").pop() ?? period;
  return (
    <div className="hidden sm:inline-flex absolute -left-[1px] -top-4 z-20 items-center px-3 py-0.5 rounded-full text-[10px] font-mono font-bold border whitespace-nowrap"
      style={{ background: `${accent}15`, borderColor: `${accent}35`, color: accent, transform: "translateX(-50%) translateX(22px)" }}>
      {year}
    </div>
  );
}

function ExperienceCard({ job, index, isOpen, onToggle }: { job: ExperienceEntry; index: number; isOpen: boolean; onToggle: () => void }) {
  const accent   = job.accentColor ?? "#C9A96E";
  const catStyle = categoryStyle[job.category ?? ""] ?? categoryStyle["Software Development"];

  return (
    <motion.div initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-6%" }} transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }} className="relative sm:pl-14 pt-6">
      <div className="hidden sm:block"><YearBadge period={job.period} accent={accent} /></div>
      <TimelineDot accent={accent} active={isOpen} />

      <motion.div
        animate={{ borderColor: isOpen ? `${accent}45` : "rgba(255,255,255,0.055)", boxShadow: isOpen ? `0 0 0 1px ${accent}25, 0 8px 48px ${accent}14, 0 4px 24px rgba(0,0,0,0.5)` : "0 4px 24px rgba(0,0,0,0.35)" }}
        transition={{ duration: 0.35 }} className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(255,255,255,0.025)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.055)" }}>

        <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}35, transparent)` }} />

        <button onClick={onToggle} className="w-full text-left p-6 group" aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${job.role} at ${job.company}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${accent}14`, border: `1px solid ${accent}28` }}>
                {job.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-base leading-snug mb-1" style={{ color: "#F0EEE9" }}>{job.role}</h3>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-semibold text-sm" style={{ color: accent }}>{job.company}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border" style={catStyle}>{job.type}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border" style={catStyle}>{job.category}</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "#8A8A9E" }}>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{job.period}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{job.location}</span>
                </div>
              </div>
            </div>
            <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0 mt-1">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{ background: isOpen ? `${accent}18` : "rgba(255,255,255,0.04)", border: `1px solid ${isOpen ? accent + "35" : "rgba(255,255,255,0.07)"}` }}>
                <ChevronDown className="w-4 h-4" style={{ color: isOpen ? accent : "#4A4A5E" }} />
              </div>
            </motion.div>
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div key="body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
              <div className="px-6 pb-7 pt-1 space-y-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="text-sm leading-relaxed pt-4" style={{ color: "#8A8A9E" }}>{job.description}</motion.p>

                {job.highlights.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-3.5 h-3.5" style={{ color: accent }} />
                    <span className="text-xs font-mono font-semibold tracking-widest uppercase" style={{ color: accent }}>Key Achievements</span>
                  </div>
                  <ul className="space-y-3">
                    {job.highlights.map((h, j) => (
                      <motion.li key={j} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 + j * 0.07 }} className="flex gap-3 text-sm leading-relaxed" style={{ color: "#B0AEBB" }}>
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: accent }} />
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
                )}

                <div>
                  <span className="text-xs font-mono font-semibold tracking-widest uppercase" style={{ color: "#4A4A5E" }}>Technologies</span>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.tech.map((t, j, list) => (
                      <motion.span key={t} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + j * 0.04 }}
                        className="text-xs font-mono px-3 py-1 rounded-full transition-all duration-200 hover:-translate-y-0.5 cursor-default"
                        style={{ background: `${accent}10`, border: `1px solid ${accent}25`, color: accent }}>
                        {t}
                        {j < list.length - 1 && <span className="sr-only"> · </span>}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {(("github" in job && job.github) || ("live" in job && job.live)) && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                    className="flex flex-wrap items-center gap-3 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="text-xs font-mono font-semibold tracking-widest uppercase mr-1" style={{ color: "#4A4A5E" }}>Links</span>
                    {"github" in job && job.github && (
                      <a href={job.github as string} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 hover:-translate-y-0.5"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)", color: "#8A8A9E" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#F0EEE9"; }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#8A8A9E"; }}>
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.38.6.11.82-.26.82-.58v-2.02c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.004 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
                        GitHub Repo
                      </a>
                    )}
                    {"live" in job && job.live && (
                      <a href={job.live as string} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 hover:-translate-y-0.5"
                        style={{ background: `${accent}12`, border: `1px solid ${accent}30`, color: accent }}>
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Live Demo
                      </a>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const [openIdx, setOpenIdx] = useState<number[]>(experience.map((_, i) => i));
  const toggle = (i: number) => setOpenIdx((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  return (
    <section id="experience" className="relative w-full py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 35% at 50% 0%, rgba(155,138,196,0.05), transparent)" }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <SectionLabel text="Experience" />
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4" style={{ color: "#F0EEE9" }}>
            Where I&apos;ve{" "}
            <span style={{ background: "linear-gradient(135deg, #E2C99A 0%, #C9A96E 45%, #9B8AC4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Built &amp; Led
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base leading-relaxed max-w-xl" style={{ color: "#8A8A9E" }}>
            Independent backend development and team leadership at AI hackathons.
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} style={{ transformOrigin: "left" }} className="mt-6 h-px w-24 rounded-full">
            <div className="h-full w-full rounded-full" style={{ background: "linear-gradient(90deg, #C9A96E, #9B8AC4)" }} />
          </motion.div>
        </div>

        <div className="relative">
          <TimelineSpine />
          <div className="space-y-4">
            {experience.map((job, i) => (
              <ExperienceCard key={job.role} job={job} index={i} isOpen={openIdx.includes(i)} onToggle={() => toggle(i)} />
            ))}
          </div>
          <motion.div initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.5 }}
            className="hidden sm:flex items-center gap-3 mt-6 pl-[5px]">
            <div className="w-[34px] h-[34px] rounded-full border-2 border-dashed border-slate-800 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-800" />
            </div>
            <span className="text-xs font-mono" style={{ color: "#4A4A5E" }}>More chapters ahead…</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
