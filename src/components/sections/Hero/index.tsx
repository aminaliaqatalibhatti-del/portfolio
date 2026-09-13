"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  GithubIcon, LinkedinIcon, Mail,
  ArrowDown, Eye, MessageCircle,
} from "lucide-react";
import TypingEffect from "./TypingEffect";

const CodeCube = dynamic(() => import("./CodeCube"), { ssr: false });

const SOCIALS = [
  { icon: GithubIcon,   href: "https://github.com/aminaliaqatalibhatti-del", label: "GitHub",   color: "#E2C99A" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/amina-liaqat",   label: "LinkedIn", color: "#9B8AC4" },
  { icon: Mail,         href: "mailto:aminaliaqatalibhatti@gmail.com",       label: "Email",    color: "#7CA89A" },
];

const TAGS = [
  "AI Engineer", "Generative AI", "LLM Systems",
  "AI Agents", "Web Developer", "App Developer",
  "Machine Learning", "Full Stack Dev", "Unreal Engine",
];

/* ─── Subtle grid background ────────────────────── */
function AnimatedGrid() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Perspective grid floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-[50%]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,169,110,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,169,110,0.07) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          transform: "perspective(900px) rotateX(65deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 65%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 65%)",
        }}
      />
      {/* Flat top grid — very subtle */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)
          `,
          backgroundSize: "88px 88px",
        }}
      />
    </div>
  );
}

/* ─── Glow orbs ─────────────────────────────────── */
function GlowOrbs() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Gold — top center */}
      <div
        className="absolute top-[-18%] left-1/2 -translate-x-1/2
                   w-[860px] h-[560px] rounded-full opacity-[0.13]"
        style={{ background: "radial-gradient(ellipse, #C9A96E 0%, transparent 65%)", filter: "blur(90px)" }}
      />
      {/* Lavender — left */}
      <div
        className="absolute top-[22%] -left-[12%]
                   w-[480px] h-[480px] rounded-full opacity-[0.08]"
        style={{ background: "radial-gradient(circle, #9B8AC4 0%, transparent 70%)", filter: "blur(70px)" }}
      />
      {/* Sage — right */}
      <div
        className="absolute top-[28%] -right-[10%]
                   w-[420px] h-[420px] rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #7CA89A 0%, transparent 70%)", filter: "blur(65px)" }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-52 z-10"
        style={{ background: "linear-gradient(to top, #09090E, transparent)" }}
      />
    </div>
  );
}

/* ─── Main Hero ─────────────────────────────────── */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY   = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpa = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ background: "#09090E" }}
    >
      <GlowOrbs />
      <AnimatedGrid />

      {/* ── Content wrapper ── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpa }}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10
                   pt-24 pb-16 flex flex-col lg:flex-row items-center
                   justify-between gap-12 lg:gap-6 min-h-screen"
      >
        {/* ════════════════════════════════
            LEFT — Text content
        ════════════════════════════════ */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left max-w-2xl">

          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7"
            style={{
              border: "1px solid rgba(124,168,154,0.22)",
              background: "rgba(124,168,154,0.06)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7CA89A] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7CA89A]" />
            </span>
            <span
              className="text-xs font-mono font-semibold tracking-widest uppercase"
              style={{ color: "#7CA89A" }}
            >
              Open to AI, Web &amp; App Dev Roles Worldwide
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg font-mono mb-1 tracking-wide"
            style={{ color: "#8A8A9E" }}
          >
            Hi, I&apos;m
          </motion.p>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-3 leading-[0.95]"
          >
            <span style={{ color: "#F0EEE9" }}>Amina </span>
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #E2C99A 0%, #C9A96E 45%, #9B8AC4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Liaqat
              {/* Underline accent */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full"
                style={{
                  background: "linear-gradient(90deg, #C9A96E, #9B8AC4)",
                  transformOrigin: "left",
                  opacity: 0.7,
                }}
              />
            </span>
          </motion.h1>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 h-10"
            style={{
              background: "linear-gradient(135deg, #E2C99A, #C9A96E)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            <TypingEffect />
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="text-sm sm:text-base leading-relaxed mb-8 max-w-xl"
            style={{ color: "#8A8A9E" }}
          >
            I build{" "}
            <span style={{ color: "#F0EEE9", fontWeight: 500 }}>AI products</span>,{" "}
            <span style={{ color: "#C9A96E", fontWeight: 500 }}>web applications</span>, and{" "}
            <span style={{ color: "#9B8AC4", fontWeight: 500 }}>mobile apps</span> — from
            autonomous{" "}
            <span style={{ color: "#C9A96E", fontWeight: 500 }}>AI agents</span> and{" "}
            <span style={{ color: "#E2C99A", fontWeight: 500 }}>LLM systems</span> to
            full-stack{" "}
            <span style={{ color: "#F0EEE9", fontWeight: 500 }}>React &amp; Flask</span> platforms
            deployed live. Combining{" "}
            <span style={{ color: "#7CA89A", fontWeight: 500 }}>Machine Learning</span> depth
            with{" "}
            <span style={{ color: "#F0EEE9", fontWeight: 500 }}>end-to-end engineering</span>{" "}
            to ship things that actually work.
          </motion.p>

          {/* Tag cloud */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85 }}
            className="flex flex-wrap gap-2 mb-10 justify-center lg:justify-start"
          >
            {TAGS.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.06 }}
                whileHover={{ scale: 1.06, y: -1 }}
                className="text-xs font-mono px-3 py-1 rounded-full cursor-default
                           transition-colors duration-200"
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  background: "rgba(255,255,255,0.03)",
                  color: "#8A8A9E",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,169,110,0.3)";
                  (e.currentTarget as HTMLElement).style.color = "#C9A96E";
                  (e.currentTarget as HTMLElement).style.background = "rgba(201,169,110,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.color = "#8A8A9E";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="flex flex-wrap gap-3 mb-10 justify-center lg:justify-start"
          >
            {/* View Projects */}
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                         font-semibold text-sm overflow-hidden transition-all duration-300
                         hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #C9A96E 0%, #E2C99A 100%)",
                color: "#0A0A0F",
                boxShadow: "0 0 20px rgba(201,169,110,0.2)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 36px rgba(201,169,110,0.35), 0 0 70px rgba(201,169,110,0.1)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 20px rgba(201,169,110,0.2)";
              }}
            >
              {/* Shine sweep */}
              <span
                className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%]
                           transition-transform duration-700 ease-in-out"
                style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)" }}
                aria-hidden="true"
              />
              <Eye className="w-4 h-4" />
              View Projects
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl
                         font-semibold text-sm transition-all duration-300
                         hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "#B0AEBB",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(155,138,196,0.38)";
                (e.currentTarget as HTMLElement).style.background   = "rgba(155,138,196,0.07)";
                (e.currentTarget as HTMLElement).style.color        = "#F0EEE9";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.09)";
                (e.currentTarget as HTMLElement).style.background   = "rgba(255,255,255,0.03)";
                (e.currentTarget as HTMLElement).style.color        = "#B0AEBB";
              }}
            >
              <MessageCircle className="w-4 h-4" />
              Contact Me
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="flex items-center gap-3"
          >
            <span className="text-xs font-mono mr-1" style={{ color: "#4A4A5E" }}>Find me on</span>
            {SOCIALS.map(({ icon: Icon, href, label, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + i * 0.1, type: "spring", stiffness: 260 }}
                whileHover={{ scale: 1.16, y: -3 }}
                whileTap={{ scale: 0.92 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center
                           transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#8A8A9E",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = color;
                  (e.currentTarget as HTMLElement).style.borderColor = `${color}44`;
                  (e.currentTarget as HTMLElement).style.background = `${color}12`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "#8A8A9E";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                }}
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ════════════════════════════════
            RIGHT — 3D visual
        ════════════════════════════════ */}
        <div className="flex-shrink-0 flex flex-col items-center gap-6 lg:gap-8 lg:flex-1 lg:items-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex justify-center lg:justify-end"
          >
            <CodeCube />
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10
                   flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] font-mono tracking-[0.25em] uppercase"
          style={{ color: "#4A4A5E" }}
        >
          Scroll
        </span>
        <div
          className="w-5 h-8 rounded-full flex justify-center pt-1.5"
          style={{ border: "1px solid rgba(255,255,255,0.12)" }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 rounded-full"
            style={{ background: "linear-gradient(180deg, #C9A96E, #9B8AC4)" }}
          />
        </div>
        <motion.div
          animate={{ y: [0, 5, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5" style={{ color: "#4A4A5E" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
