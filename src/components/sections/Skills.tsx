"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit, Code2, Layers3, Server, Database, Wrench,
  type LucideIcon,
} from "lucide-react";
import { skills } from "@/lib/data";

type Category = keyof typeof skills;

const CATEGORY_META: Record<Category, { color: string; Icon: LucideIcon }> = {
  "Programming Languages": { color: "#C9A96E", Icon: Code2 },
  "Backend Development": { color: "#E2C99A", Icon: Server },
  "Frontend & Mobile Development": { color: "#7CA89A", Icon: Layers3 },
  "Artificial Intelligence & Machine Learning": { color: "#9B8AC4", Icon: BrainCircuit },
  "Databases": { color: "#A3C4B8", Icon: Database },
  "Developer Tools & Platforms": { color: "#BDB0DC", Icon: Wrench },
};

export default function Skills() {
  const categories = Object.keys(skills) as Category[];

  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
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
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mb-3 text-center text-3xl font-bold sm:text-4xl lg:text-5xl"
          style={{ color: "#F0EEE9" }}
        >
          Skills &amp; Tools
        </motion.h2>

        <p className="mx-auto mb-12 max-w-xl text-center text-base sm:text-lg" style={{ color: "#8A8A9E" }}>
          Technologies I have used in my projects and coursework.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const meta = CATEGORY_META[category];
            return (
              <motion.article
                key={category}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-xl"
                    style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}28`, color: meta.color }}
                  >
                    <meta.Icon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-bold leading-tight" style={{ color: "#F0EEE9" }}>{category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills[category].map((skill, si, list) => (
                    <span
                      key={skill}
                      className="rounded-full px-2.5 py-1 font-mono text-[11px] leading-none"
                      style={{ background: `${meta.color}0D`, border: `1px solid ${meta.color}25`, color: meta.color }}
                    >
                      {skill}
                      {si < list.length - 1 && <span className="sr-only"> · </span>}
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
