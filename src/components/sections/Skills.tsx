"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit, Code2, Layers3, Server, Database, Wrench, Box,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/lib/data";

type Category = keyof typeof skills;

const CATEGORY_META: Record<Category, { color: string; Icon: LucideIcon }> = {
  "Programming Languages": { color: "#C9A96E", Icon: Code2 },
  "Backend Development": { color: "#E2C99A", Icon: Server },
  "Frontend & Mobile Development": { color: "#7CA89A", Icon: Layers3 },
  "AI & Machine Learning": { color: "#9B8AC4", Icon: BrainCircuit },
  "Databases": { color: "#A3C4B8", Icon: Database },
  "Tools & Platforms": { color: "#BDB0DC", Icon: Wrench },
  "Additional Technical Exposure": { color: "#E2C99A", Icon: Box },
};

const DESKTOP_POSITIONS = [
  { left: "2%",  top: "2%",  width: "31%", rotate: -2, size: "large" },
  { left: "37%", top: "0%",  width: "25%", rotate: 2, size: "medium" },
  { right: "2%", top: "3%",  width: "29%", rotate: -1, size: "medium" },
  { left: "3%",  top: "37%", width: "30%", rotate: 2, size: "medium" },
  { left: "37%", top: "40%", width: "25%", rotate: -2, size: "medium" },
  { right: "3%", top: "37%", width: "29%", rotate: 2, size: "large" },
  { left: "37%", top: "74%", width: "26%", rotate: -1, size: "medium" },
] as const;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const reduceMotion = useReducedMotion();
  const categories = Object.keys(skills) as Category[];

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 45% at 50% 46%, rgba(201,169,110,0.055) 0%, transparent 72%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4 flex justify-center"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-6" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: "#C9A96E" }}>
              Technical Skills
            </span>
            <span className="inline-block h-px w-6" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mb-3 text-center text-3xl font-bold sm:text-4xl lg:text-5xl"
          style={{ color: "#F0EEE9" }}
        >
          My{" "}
          <span className="text-gradient">Technical Arsenal</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mx-auto mb-12 max-w-xl text-center text-base sm:text-lg"
          style={{ color: "#8A8A9E" }}
        >
          Tools and technologies I use across my projects.
        </motion.p>

        <div aria-hidden className="relative hidden h-[760px] lg:block">
          <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 1000 760" fill="none">
            <ellipse cx="500" cy="380" rx="390" ry="250" stroke="#C9A96E" strokeOpacity="0.12" strokeDasharray="5 9" transform="rotate(-8 500 380)" />
            <ellipse cx="500" cy="380" rx="270" ry="160" stroke="#9B8AC4" strokeOpacity="0.10" strokeDasharray="3 11" transform="rotate(12 500 380)" />
            <path d="M120 330C220 250 300 450 410 330C520 210 630 410 880 310" stroke="#7CA89A" strokeOpacity="0.10" strokeDasharray="4 12" />
          </svg>

          {categories.map((category, index) => {
            const meta = CATEGORY_META[category];
            const position = DESKTOP_POSITIONS[index];
            const isActive = activeCategory === category;
            const isDimmed = activeCategory !== null && !isActive;

            return (
              <motion.button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(isActive ? null : category)}
                initial={{ opacity: 0, scale: 0.86, y: 24 }}
                whileInView={{ opacity: isDimmed ? 0.42 : 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                animate={reduceMotion ? undefined : { y: [0, index % 2 === 0 ? -7 : 7, 0] }}
                whileHover={{ scale: isDimmed ? 1.02 : 1.045, y: -4, rotate: 0 }}
                style={{
                  left: "left" in position ? position.left : undefined,
                  right: "right" in position ? position.right : undefined,
                  top: position.top,
                  width: position.width,
                  rotate: `${position.rotate}deg`,
                  background: "linear-gradient(135deg, rgba(255,255,255,0.065), rgba(255,255,255,0.018))",
                  border: `1px solid ${isActive ? meta.color + "55" : "rgba(255,255,255,0.075)"}`,
                  boxShadow: isActive
                    ? `0 18px 55px rgba(0,0,0,0.55), 0 0 28px ${meta.color}16`
                    : "0 14px 42px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.035)",
                }}
                className="absolute z-10 rounded-2xl p-5 text-left backdrop-blur-xl transition-[filter,opacity] duration-300"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}28`, color: meta.color }}
                    >
                      <meta.Icon className="h-4 w-4" />
                    </span>
                    <h3 className="max-w-[190px] text-sm font-bold leading-tight" style={{ color: "#F0EEE9" }}>
                      {category}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px]" style={{ color: meta.color }}>
                    {String(skills[category].length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills[category].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full px-2.5 py-1 font-mono text-[10px] leading-none"
                      style={{
                        background: `${meta.color}0D`,
                        border: `1px solid ${meta.color}25`,
                        color: meta.color,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.button>
            );
          })}

          {["top-[18%] left-[33%]", "top-[43%] left-[4%]", "top-[39%] right-[6%]", "bottom-[8%] left-[31%]", "bottom-[6%] right-[21%]", "top-[8%] right-[31%]"].map((position, i) => (
            <motion.span
              key={position}
              aria-hidden
              className={`absolute h-1.5 w-1.5 rounded-full ${position}`}
              style={{ background: i % 2 ? "#7CA89A" : "#C9A96E", boxShadow: `0 0 12px ${i % 2 ? "#7CA89A" : "#C9A96E"}90` }}
              animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25], scale: [0.8, 1.35, 0.8] }}
              transition={{ duration: 2.8 + i * 0.35, repeat: Infinity, delay: i * 0.22 }}
            />
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {categories.map((category, index) => {
            const meta = CATEGORY_META[category];
            return (
              <motion.article
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl p-5"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.055), rgba(255,255,255,0.018))",
                  border: "1px solid rgba(255,255,255,0.075)",
                  boxShadow: "0 12px 36px rgba(0,0,0,0.38)",
                }}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}28`, color: meta.color }}
                  >
                    <meta.Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-bold" style={{ color: "#F0EEE9" }}>{category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills[category].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full px-2.5 py-1 font-mono text-[10px]"
                      style={{ background: `${meta.color}0D`, border: `1px solid ${meta.color}25`, color: meta.color }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

