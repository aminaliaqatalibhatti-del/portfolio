"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Sparkles, type LucideIcon } from "lucide-react";
import { researchInterests } from "@/lib/data";

const META: { Icon: LucideIcon; color: string }[] = [
  { Icon: BrainCircuit, color: "#9B8AC4" },
  { Icon: Cpu,          color: "#C9A96E" },
  { Icon: Sparkles,     color: "#7CA89A" },
];

export default function ResearchInterests() {
  return (
    <section id="research-interests" className="relative py-20 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Research Interests</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.05 }}
          className="text-2xl sm:text-3xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Academic Interests
        </motion.h2>

        <p className="text-center text-sm sm:text-base mb-10 max-w-xl mx-auto" style={{ color: "#8A8A9E" }}>
          Areas I am studying and exploring as a Computer Science undergraduate. These are learning interests, not published research.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {researchInterests.map((item, i) => {
            const { Icon, color } = META[i % META.length];
            return (
              <motion.article key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rounded-2xl p-5 flex flex-col gap-3"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{ background: `${color}12`, border: `1px solid ${color}28`, color }}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="text-sm font-bold leading-snug" style={{ color: "#F0EEE9" }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#8A8A9E" }}>{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
