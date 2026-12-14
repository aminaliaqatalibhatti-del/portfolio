"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Github, ExternalLink, Star, Layers, ChevronRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";

const CATEGORY_META: Record<string, { icon: string; color: string }> = {
  "All":              { icon: "✦",  color: "#8A8A9E" },
  "Generative AI":    { icon: "🧠", color: "#C9A96E" },
  "AI Applications":  { icon: "🤖", color: "#9B8AC4" },
  "AI Agents":        { icon: "✈️", color: "#7CA89A" },
  "Machine Learning": { icon: "🎵", color: "#BDB0DC" },
  "Unreal Engine":    { icon: "🎮", color: "#E2C99A" },
  "C++ / Systems":    { icon: "⚙️", color: "#A3C4B8" },
  "Web Development":  { icon: "🌐", color: "#C9A96E" },
};

const CATEGORIES = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { dot: string; text: string; bg: string; border: string }> = {
    "Live":        { dot: "#7CA89A", text: "#7CA89A", bg: "rgba(124,168,154,0.08)",  border: "rgba(124,168,154,0.22)" },
    "Open Source": { dot: "#9B8AC4", text: "#9B8AC4", bg: "rgba(155,138,196,0.08)", border: "rgba(155,138,196,0.22)" },
    "Training":    { dot: "#E2C99A", text: "#E2C99A", bg: "rgba(226,201,154,0.08)", border: "rgba(226,201,154,0.22)" },
    "Hackathon":   { dot: "#C9A96E", text: "#C9A96E", bg: "rgba(201,169,110,0.08)", border: "rgba(201,169,110,0.22)" },
    "In Progress": { dot: "#E2C99A", text: "#E2C99A", bg: "rgba(226,201,154,0.08)", border: "rgba(226,201,154,0.22)" },
    "WIP":         { dot: "#E2C99A", text: "#E2C99A", bg: "rgba(226,201,154,0.08)", border: "rgba(226,201,154,0.22)" },
  };
  const s = cfg[status] ?? cfg["Open Source"];
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full"
      style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
      {status}
    </span>
  );
}

function FilterTabs({ active, onChange }: { active: string; onChange: (c: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5 mb-14">
      {CATEGORIES.map((cat) => {
        const meta = CATEGORY_META[cat] ?? { icon: "✦", color: "#8A8A9E" };
        const isActive = active === cat;
        return (
          <motion.button key={cat} onClick={() => onChange(cat)} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} aria-pressed={isActive}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 overflow-hidden focus-visible:outline-none focus-visible:ring-2"
            style={{
              background: isActive ? `${meta.color}18` : "rgba(255,255,255,0.03)",
              border: `1px solid ${isActive ? meta.color + "45" : "rgba(255,255,255,0.06)"}`,
              color: isActive ? meta.color : "#8A8A9E",
              boxShadow: isActive ? `0 0 18px ${meta.color}18` : "none",
            }}>
            {isActive && (
              <motion.div layoutId="filter-pill" className="absolute inset-0 rounded-xl" style={{ background: `${meta.color}08` }} transition={{ type: "spring", stiffness: 380, damping: 30 }} />
            )}
            <span className="relative z-10 text-base leading-none">{meta.icon}</span>
            <span className="relative z-10">{cat}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

function ProjectCard({ project, index, featured }: { project: Project; index: number; featured: boolean }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={featured ? "md:col-span-2 lg:col-span-1" : ""}>
      <div className="relative rounded-2xl overflow-hidden h-full flex flex-col"
        style={{ background: "rgba(13,13,20,0.85)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="h-[2px] w-full" style={{ background: project.accent, opacity: 0.7 }} />

        {project.screenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.screenshot} alt={`${project.title} screenshot`} loading="lazy"
            className="w-full h-48 object-cover object-top" />
        )}

        <div className="flex flex-col flex-1 p-5">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full"
              style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}30`, color: project.accent }}>
              {project.category}
            </span>
            <StatusBadge status={project.status} />
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "rgba(226,201,154,0.1)", border: "1px solid rgba(226,201,154,0.25)", color: "#E2C99A" }}>
                <Star className="w-2.5 h-2.5 fill-current" />Featured
              </span>
            )}
          </div>

          <h3 className="font-bold text-lg leading-tight" style={{ color: "#F0EEE9" }}>{project.title}</h3>
          <p className="text-sm mt-0.5 mb-4" style={{ color: project.accent }}>{project.subtitle}</p>

          <dl className="flex flex-col gap-3 text-sm leading-relaxed flex-1 mb-4">
            {project.problem && (
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: "#4A4A5E" }}>Problem</dt>
                <dd style={{ color: "#8A8A9E" }}>{project.problem}</dd>
              </div>
            )}
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: "#4A4A5E" }}>What it does</dt>
              <dd style={{ color: "#8A8A9E" }}>{project.description}</dd>
            </div>
            {project.ai && (
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: "#4A4A5E" }}>AI functionality</dt>
                <dd style={{ color: "#8A8A9E" }}>{project.ai}</dd>
              </div>
            )}
            <div>
              <dt className="text-[10px] font-mono uppercase tracking-widest mb-0.5" style={{ color: "#4A4A5E" }}>My contribution</dt>
              <dd style={{ color: "#B0AEBB" }}>{project.contribution}</dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tech.map((t, ti, list) => (
              <span key={t} className="text-[10px] font-mono px-2.5 py-1 rounded-full"
                style={{ background: `${project.accent}10`, border: `1px solid ${project.accent}20`, color: project.accent }}>
                {t}
                {ti < list.length - 1 && <span className="sr-only"> · </span>}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} GitHub repository`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors duration-200 hover:text-white"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#8A8A9E" }}>
                <Github className="w-3.5 h-3.5" />GitHub
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium"
                style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}35`, color: project.accent }}>
                <ExternalLink className="w-3.5 h-3.5" />Live Demo
              </a>
            )}
            {!project.github && !project.live && (
              <span className="text-xs" style={{ color: "#4A4A5E" }}>Repository not public</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SectionLabel({ text }: { text: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
      className="flex items-center justify-center gap-3 mb-4">
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
      <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>{text}</span>
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
    </motion.div>
  );
}

function EmptyState({ filter }: { filter: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="text-5xl mb-4">🔍</div>
      <p className="text-sm" style={{ color: "#8A8A9E" }}>No projects found in <span style={{ color: "#F0EEE9" }} className="font-medium">{filter}</span></p>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative w-full py-28 md:py-36 overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 35% at 50% 0%, rgba(201,169,110,0.05), transparent)" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel text="Featured Projects" />
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4" style={{ color: "#F0EEE9" }}>
            Things I&apos;ve{" "}
            <span style={{ background: "linear-gradient(135deg, #E2C99A 0%, #C9A96E 45%, #9B8AC4 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Built
            </span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "#8A8A9E" }}>
            Hackathon platforms, AI-powered applications, and independent software projects built with Python, JavaScript, and modern web tools.
          </motion.p>
          <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }} style={{ transformOrigin: "center" }} className="mt-6 h-px w-24 mx-auto" aria-hidden>
            <div className="h-full w-full rounded-full" style={{ background: "linear-gradient(90deg, #C9A96E, #9B8AC4, #7CA89A)" }} />
          </motion.div>
        </div>

        <FilterTabs active={filter} onChange={setFilter} />

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0
              ? <EmptyState key="empty" filter={filter} />
              : filtered.map((project, i) => <ProjectCard key={project.id} project={project} index={i} featured={project.featured} />)
            }
          </AnimatePresence>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
          <a href="https://github.com/aminaliaqatalibhatti-del" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #C9A96E, #9B8AC4)", color: "#09090E", boxShadow: "0 0 20px rgba(201,169,110,0.2)" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 36px rgba(201,169,110,0.35)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(201,169,110,0.2)"; }}>
            <Github className="w-4 h-4" />See All Projects on GitHub<ChevronRight className="w-4 h-4" />
          </a>
          <a href="#contact"
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)", color: "#B0AEBB" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(155,138,196,0.35)"; (e.currentTarget as HTMLElement).style.color = "#F0EEE9"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.09)"; (e.currentTarget as HTMLElement).style.color = "#B0AEBB"; }}>
            <Layers className="w-4 h-4" />Discuss a Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
