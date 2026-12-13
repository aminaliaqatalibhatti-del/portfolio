"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate, useReducedMotion } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { projects, certifications, skills } from "@/lib/data";
import {
  Code2, Cpu, Sparkles, Gamepad2,
  Layers, FlaskConical, Zap, ArrowRight,
  CheckCircle2,
} from "lucide-react";

/* ─── Types ─────────────────────────────────── */
interface PassionCard {
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
  gradient: string;
  border: string;
  glow: string;
  iconColor: string;
}

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

/* ─── Data ──────────────────────────────────── */
const PASSIONS: PassionCard[] = [
  {
    icon: Code2,
    title: "Backend Development",
    desc: "Building APIs and application back ends in Python, with database integration and clear application structure.",
    tags: ["Python", "FastAPI", "Flask", "REST APIs"],
    gradient: "from-[#C9A96E]/10 via-[#C9A96E]/5 to-transparent",
    border: "rgba(201,169,110,0.2)",
    glow: "rgba(201,169,110,0.1)",
    iconColor: "#E2C99A",
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    desc: "Learning machine learning fundamentals and applying AI features, such as LLM integration and prompt engineering, in practical projects.",
    tags: ["ML Fundamentals", "LLM Integration", "Prompt Engineering", "NLP"],
    gradient: "from-[#9B8AC4]/10 via-[#9B8AC4]/5 to-transparent",
    border: "rgba(155,138,196,0.2)",
    glow: "rgba(155,138,196,0.1)",
    iconColor: "#BDB0DC",
  },
  {
    icon: Layers,
    title: "Full-Stack Web & Mobile",
    desc: "Building responsive interfaces with React and Next.js, and mobile screens with React Native, connected to my own back ends.",
    tags: ["React", "Next.js", "React Native", "Tailwind CSS"],
    gradient: "from-[#7CA89A]/10 via-[#7CA89A]/5 to-transparent",
    border: "rgba(124,168,154,0.2)",
    glow: "rgba(124,168,154,0.1)",
    iconColor: "#A3C4B8",
  },
  {
    icon: Sparkles,
    title: "Hackathons & Teamwork",
    desc: "Leading small teams from idea to final submission at the Alibaba Cloud AI Hackathon and the Google Anti Gravity Hackathon.",
    tags: ["Team Lead", "Planning", "Collaboration"],
    gradient: "from-[#9B8AC4]/10 via-[#9B8AC4]/5 to-transparent",
    border: "rgba(155,138,196,0.18)",
    glow: "rgba(155,138,196,0.08)",
    iconColor: "#BDB0DC",
  },
  {
    icon: Gamepad2,
    title: "Unreal Engine",
    desc: "Additional exposure to real-time 3D through Unreal Engine 5 training and a Three.js browser game.",
    tags: ["UE5", "Three.js"],
    gradient: "from-[#C9A96E]/10 via-[#C9A96E]/5 to-transparent",
    border: "rgba(201,169,110,0.18)",
    glow: "rgba(201,169,110,0.08)",
    iconColor: "#E2C99A",
  },
  {
    icon: FlaskConical,
    title: "Problem Solving",
    desc: "Breaking problems into small steps, with a computer science foundation in programming fundamentals, data structures, and algorithms.",
    tags: ["Algorithms", "Data Structures", "SDLC"],
    gradient: "from-[#7CA89A]/10 via-[#7CA89A]/5 to-transparent",
    border: "rgba(124,168,154,0.18)",
    glow: "rgba(124,168,154,0.08)",
    iconColor: "#A3C4B8",
  },
];

const STATS: Stat[] = [
  { value: projects.length,                         suffix: "", label: "Projects",     icon: Layers,       color: "#C9A96E" },
  { value: 3,                                       suffix: "", label: "Hackathons",   icon: Zap,          color: "#E2C99A" },
  { value: certifications.length,                   suffix: "", label: "Certificates", icon: CheckCircle2, color: "#9B8AC4" },
  { value: Object.values(skills).flat().length,     suffix: "", label: "Technologies", icon: Cpu,          color: "#A3C4B8" },
];

const JOURNEY = [
  {
    year: "2024",
    title: "Started Building Software",
    body: "Began Intermediate in Computer Science and started independent development in Python and C++, publishing projects on GitHub.",
    color: "#C9A96E",
  },
  {
    year: "2025",
    title: "Projects & Deployment",
    body: "Completed ICS with Grade A+ and built and deployed practical web projects, including TripPilot AI and an emotion-based music recommender.",
    color: "#9B8AC4",
  },
  {
    year: "2026",
    title: "University & Hackathons",
    body: "Started BS Computer Science at LCWU, led teams on ReliefLink and PANIR AI at AI hackathons, and took part in Ship with Kiro and the Zindigi Prize as Team AI Studio.",
    color: "#A3C4B8",
  },
];

/* ─── Animated Counter ──────────────────────── */
function Counter({ value, suffix, color }: { value: number; suffix: string; color: string }) {
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  // Starts at the real value so the number is never shown as 0 (SSR, reduced motion, no scroll).
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums" style={{ color }}>
      {display}{suffix}
    </span>
  );
}

/* ─── Stat Card ─────────────────────────────── */
function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const Icon = stat.icon;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-default rounded-2xl p-6 overflow-hidden transition-all duration-300"
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${stat.color}14 0%, rgba(255,255,255,0.03) 100%)`
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? stat.color + "35" : "rgba(255,255,255,0.06)"}`,
        boxShadow: hovered ? `0 0 28px ${stat.color}18, 0 4px 24px rgba(0,0,0,0.4)` : "0 4px 24px rgba(0,0,0,0.3)",
        transform: hovered ? "translateY(-4px)" : "none",
      }}
    >
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-15 transition-opacity duration-300 group-hover:opacity-30"
        style={{ background: `radial-gradient(circle, ${stat.color}, transparent 70%)`, filter: "blur(16px)" }}
      />
      <div className="relative z-10 flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${stat.color}14`, border: `1px solid ${stat.color}28` }}
        >
          <Icon className="w-5 h-5" style={{ color: stat.color }} />
        </div>
        <motion.div animate={{ rotate: hovered ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <ArrowRight className="w-4 h-4 text-slate-700 group-hover:text-slate-500 transition-colors" />
        </motion.div>
      </div>
      <div className="relative z-10">
        <div className="text-4xl font-extrabold font-mono mb-1 leading-none">
          <Counter value={stat.value} suffix={stat.suffix} color={stat.color} />
        </div>
        <p className="text-sm font-medium" style={{ color: "#8A8A9E" }}>{stat.label}</p>
      </div>
    </motion.div>
  );
}

/* ─── Passion Card ──────────────────────────── */
function PassionCardComponent({ card, index }: { card: PassionCard; index: number }) {
  const Icon = card.icon;
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group rounded-2xl p-6 overflow-hidden cursor-default transition-all duration-300"
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${card.glow} 0%, rgba(255,255,255,0.03) 100%)`
          : "rgba(255,255,255,0.025)",
        border: `1px solid ${hovered ? card.border : "rgba(255,255,255,0.05)"}`,
        boxShadow: hovered ? `0 8px 40px ${card.glow}, 0 0 0 1px ${card.border}` : "none",
        transform: hovered ? "translateY(-5px) scale(1.01)" : "none",
      }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${card.gradient}
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at top right, ${card.iconColor}, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />
      <div className="relative z-10">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
          style={{ background: `${card.iconColor}14`, border: `1px solid ${card.iconColor}28` }}
        >
          <Icon className="w-5 h-5" style={{ color: card.iconColor }} />
        </div>
        <h3 className="font-bold text-base mb-2" style={{ color: "#F0EEE9" }}>{card.title}</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#8A8A9E" }}>{card.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono px-2 py-0.5 rounded-full transition-colors duration-200"
              style={{
                background: `${card.iconColor}10`,
                border: `1px solid ${card.iconColor}22`,
                color: card.iconColor,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Journey Timeline ──────────────────────── */
function Timeline() {
  return (
    <div className="relative">
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute left-5 top-2 bottom-2 w-px"
        aria-hidden="true"
      >
        <div
          className="w-full h-full"
          style={{
            background: "linear-gradient(180deg, #C9A96E 0%, #9B8AC4 50%, #7CA89A 80%, transparent 100%)",
            opacity: 0.5,
          }}
        />
      </motion.div>

      <div className="space-y-8">
        {JOURNEY.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.55, delay: i * 0.12 }}
            className="relative pl-14 group"
          >
            <div
              className="absolute left-[14px] top-1.5 w-3 h-3 rounded-full border-2 transition-all duration-300 group-hover:scale-125"
              style={{
                background: item.color,
                borderColor: "#09090E",
                boxShadow: `0 0 10px ${item.color}70`,
              }}
            />
            <div
              className="rounded-xl p-4 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = `${item.color}0A`;
                (e.currentTarget as HTMLElement).style.borderColor = `${item.color}35`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.025)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.05)";
              }}
            >
              <div className="flex items-center gap-3 mb-1.5">
                <span
                  className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${item.color}18`, color: item.color }}
                >
                  {item.year}
                </span>
                <h4 className="font-semibold text-sm" style={{ color: "#F0EEE9" }}>{item.title}</h4>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#8A8A9E" }}>{item.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─── Terminal Block ────────────────────────── */
function TerminalBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: "0 4px 40px rgba(0,0,0,0.4)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ background: "rgba(255,255,255,0.025)", borderColor: "rgba(255,255,255,0.05)" }}
      >
        <span className="w-3 h-3 rounded-full bg-red-500/60" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
        <span className="w-3 h-3 rounded-full bg-green-500/60" />
        <span className="ml-3 text-xs font-mono" style={{ color: "#4A4A5E" }}>amina@lcwu:~$</span>
      </div>
      <pre className="p-5 text-xs font-mono leading-7 overflow-x-auto" style={{ color: "#B0AEBB" }}>
        <code>
          <span style={{ color: "#C9A96E" }}>const</span>{" "}
          <span style={{ color: "#F0EEE9" }}>amina</span>{" "}
          <span style={{ color: "#4A4A5E" }}>{"= {"}</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>role</span>
          <span style={{ color: "#4A4A5E" }}>:</span>{" "}
          <span style={{ color: "#7CA89A" }}>&quot;AI &amp; Software Developer&quot;</span>
          <span style={{ color: "#4A4A5E" }}>,</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>university</span>
          <span style={{ color: "#4A4A5E" }}>:</span>{" "}
          <span style={{ color: "#7CA89A" }}>&quot;Lahore College for Women University&quot;</span>
          <span style={{ color: "#4A4A5E" }}>,</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>stack</span>
          <span style={{ color: "#4A4A5E" }}>: [</span>
          <span style={{ color: "#7CA89A" }}>&quot;Python&quot;</span>
          <span style={{ color: "#4A4A5E" }}>, </span>
          <span style={{ color: "#7CA89A" }}>&quot;FastAPI&quot;</span>
          <span style={{ color: "#4A4A5E" }}>, </span>
          <span style={{ color: "#7CA89A" }}>&quot;Flask&quot;</span>
          <span style={{ color: "#4A4A5E" }}>, </span>
          <span style={{ color: "#7CA89A" }}>&quot;React&quot;</span>
          <span style={{ color: "#4A4A5E" }}>, </span>
          <span style={{ color: "#7CA89A" }}>&quot;C++&quot;</span>
          <span style={{ color: "#4A4A5E" }}>],</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>focus</span>
          <span style={{ color: "#4A4A5E" }}>:</span>{" "}
          <span style={{ color: "#7CA89A" }}>&quot;Backend Development &amp; AI&quot;</span>
          <span style={{ color: "#4A4A5E" }}>,</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>deployed</span>
          <span style={{ color: "#4A4A5E" }}>:</span>{" "}
          <span style={{ color: "#7CA89A" }}>&quot;TripPilot AI · ReliefLink&quot;</span>
          <span style={{ color: "#4A4A5E" }}>,</span>{"\n"}
          {"  "}<span style={{ color: "#9B8AC4" }}>available</span>
          <span style={{ color: "#4A4A5E" }}>:</span>{" "}
          <span style={{ color: "#C9A96E" }}>true</span>{"\n"}
          <span style={{ color: "#4A4A5E" }}>{"}"}</span>{"\n\n"}
          <span style={{ color: "#4A4A5E" }}>{"// Open to internships & entry-level roles"}</span>{"\n"}
          <span style={{ color: "#C9A96E" }}>{">"}</span>{" "}
          <span style={{ color: "#F0EEE9" }}>_</span>
        </code>
      </pre>
    </motion.div>
  );
}

/* ─── Section Label ─────────────────────────── */
function SectionLabel({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-4"
    >
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
      <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>
        {text}
      </span>
      <span className="h-px w-8 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
    </motion.div>
  );
}

/* ─── Main Export ───────────────────────────── */
export default function About() {
  return (
    <section id="about" className="relative w-full py-28 md:py-36 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(201,169,110,0.05), transparent)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-20">
          <SectionLabel text="About Me" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4"
            style={{ color: "#F0EEE9" }}
          >
            Passion meets{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #E2C99A 0%, #C9A96E 45%, #9B8AC4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Precision
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#8A8A9E" }}
          >
            I build practical software and explore AI-powered solutions through
            independent projects, coursework, and hackathons.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ transformOrigin: "center" }}
            className="mt-6 h-px w-24 mx-auto rounded-full"
            aria-hidden="true"
          >
            <div
              className="h-full w-full rounded-full"
              style={{ background: "linear-gradient(90deg, #C9A96E, #9B8AC4, #7CA89A)" }}
            />
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Bio + Timeline */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-start">
          <div>
            <SectionLabel text="My Story" />
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-bold mb-5"
              style={{ color: "#F0EEE9" }}
            >
              Building{" "}
              <span style={{ color: "#C9A96E" }}>practical software</span>
              {" "}step by step
            </motion.h3>

            <div className="space-y-4 text-[15px] leading-relaxed mb-8" style={{ color: "#8A8A9E" }}>
              {[
                { key: "bio-1", text: "I'm Amina Liaqat, a Computer Science undergraduate at Lahore College for Women University, focused on Artificial Intelligence, Backend Development, and Software Engineering." },
                { key: "bio-2", text: "I led the development team for ReliefLink at the Alibaba Cloud AI Hackathon Pakistan 2026 and led the team behind PANIR AI at the Google Anti Gravity Hackathon (AISECO)." },
                { key: "bio-3", text: "Alongside hackathons, I build and maintain independent projects on GitHub, mainly with Python, FastAPI, Flask, JavaScript, and React, including TripPilot AI and an emotion-based music recommender." },
              ].map(({ key, text }, i) => (
                <motion.p
                  key={key}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <TerminalBlock />
          </div>

          <div>
            <SectionLabel text="Journey" />
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-bold mb-8"
              style={{ color: "#F0EEE9" }}
            >
              How I got{" "}
              <span style={{ color: "#9B8AC4" }}>here</span>
            </motion.h3>
            <Timeline />
          </div>
        </div>

        {/* Passions */}
        <div>
          <div className="text-center mb-12">
            <SectionLabel text="What I Love" />
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl font-bold"
              style={{ color: "#F0EEE9" }}
            >
              My{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #E2C99A, #9B8AC4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Domains of Passion
              </span>
            </motion.h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PASSIONS.map((card, i) => (
              <PassionCardComponent key={card.title} card={card} index={i} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
