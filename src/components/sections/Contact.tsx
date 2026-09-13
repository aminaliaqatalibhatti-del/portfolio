"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, GithubIcon, LinkedinIcon, Clock, CheckCircle2, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import { personal } from "@/lib/data";

type FormState = "idle" | "loading" | "success" | "error";

const LIMITS = {
  name:    { min: 2,  max: 100 },
  email:   { min: 5,  max: 254 },
  subject: { min: 3,  max: 200 },
  message: { min: 10, max: 2000 },
};

function sanitise(value: string): string {
  return value.replace(/[\x00-\x1F\x7F]/g, "").trim();
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

interface ValidationResult { ok: boolean; message: string; }

function validate(fields: Record<string, string>): ValidationResult {
  const name    = sanitise(fields.name);
  const email   = sanitise(fields.email).toLowerCase();
  const subject = sanitise(fields.subject);
  const message = sanitise(fields.message);

  if (name.length    < LIMITS.name.min)    return { ok: false, message: "Name must be at least 2 characters." };
  if (name.length    > LIMITS.name.max)    return { ok: false, message: "Name is too long (max 100 characters)." };
  if (!EMAIL_RE.test(email))               return { ok: false, message: "Please enter a valid email address." };
  if (email.length   > LIMITS.email.max)   return { ok: false, message: "Email address is too long." };
  if (subject.length < LIMITS.subject.min) return { ok: false, message: "Subject must be at least 3 characters." };
  if (subject.length > LIMITS.subject.max) return { ok: false, message: "Subject is too long (max 200 characters)." };
  if (message.length < LIMITS.message.min) return { ok: false, message: "Message must be at least 10 characters." };
  if (message.length > LIMITS.message.max) return { ok: false, message: `Message is too long (max ${LIMITS.message.max} characters).` };

  return { ok: true, message: "" };
}

const SOCIAL_LINKS = [
  { label: "Email",    value: personal.email,                           href: `mailto:${personal.email}`, icon: Mail,         color: "#C9A96E", glow: "rgba(201,169,110,0.2)" },
  { label: "GitHub",   value: personal.github.replace("https://",""),   href: personal.github,            icon: GithubIcon,   color: "#9B8AC4", glow: "rgba(155,138,196,0.2)" },
  { label: "LinkedIn", value: personal.linkedin.replace("https://",""), href: personal.linkedin,          icon: LinkedinIcon, color: "#7CA89A", glow: "rgba(124,168,154,0.2)" },
];

const inputBase = "w-full rounded-xl px-4 py-3 text-sm placeholder-[#4A4A5E] outline-none transition-all duration-200";
const inputStyle = { background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.07)", color: "#F0EEE9" };

export default function Contact() {
  const [formState, setFormState]       = useState<FormState>("idle");
  const [fields, setFields]             = useState({ name: "", email: "", subject: "", message: "" });
  const [validationMsg, setValidationMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (validationMsg) setValidationMsg("");
    setFields((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validate(fields);
    if (!result.ok) { setValidationMsg(result.message); setFormState("error"); return; }
    setFormState("loading"); setValidationMsg("");
    await new Promise((r) => setTimeout(r, 1200));
    setFormState("success");
    setFields({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden" style={{ background: "#09090E" }}>
      <div aria-hidden className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(201,169,110,0.05) 0%, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="flex justify-center mb-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
            <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>Get In Touch</span>
            <span className="h-px w-6 inline-block" style={{ background: "rgba(201,169,110,0.5)" }} />
          </div>
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-3" style={{ color: "#F0EEE9" }}>
          Let&apos;s Build Something{" "}
          <span style={{ background: "linear-gradient(135deg, #E2C99A, #9B8AC4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Remarkable
          </span>
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center text-base sm:text-lg mb-14 max-w-xl mx-auto" style={{ color: "#8A8A9E" }}>
          Have a project in mind or an opportunity to discuss? I&apos;d love to hear from you.
        </motion.p>

        <div className="flex flex-col lg:flex-row gap-8 items-start">

          {/* Left panel */}
          <motion.div initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:w-2/5 flex flex-col gap-5">

            <div className="rounded-2xl p-5" style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ background: "#7CA89A" }} />
                  <span className="relative inline-flex rounded-full h-3 w-3" style={{ background: "#7CA89A" }} />
                </span>
                <p className="font-semibold text-sm" style={{ color: "#F0EEE9" }}>Available for Work</p>
              </div>
              <p className="text-sm" style={{ color: "#8A8A9E" }}>Open to AI engineering roles, consulting, and collaboration opportunities.</p>
            </div>

            {SOCIAL_LINKS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.a key={s.label} href={s.href} target={s.label !== "Email" ? "_blank" : undefined} rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  whileHover={{ x: 6 }} className="flex items-center gap-4 rounded-2xl p-4 group"
                  style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", transition: "border-color 0.25s, box-shadow 0.25s" }}
                  onMouseEnter={(e) => { const el = e.currentTarget; el.style.borderColor = `${s.color}45`; el.style.boxShadow = `0 0 20px ${s.glow}`; }}
                  onMouseLeave={(e) => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,0.06)"; el.style.boxShadow = "none"; }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${s.color}14`, border: `1px solid ${s.color}28` }}>
                    <Icon className="w-4 h-4" style={{ color: s.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs mb-0.5" style={{ color: "#4A4A5E" }}>{s.label}</p>
                    <p className="text-sm font-medium truncate transition-colors" style={{ color: "#B0AEBB" }}>{s.value}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200" style={{ color: s.color }} />
                </motion.a>
              );
            })}

            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.6 }}
              className="flex items-center gap-3 rounded-2xl p-4" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <Clock className="w-4 h-4 flex-shrink-0" style={{ color: "#4A4A5E" }} />
              <p className="text-sm" style={{ color: "#8A8A9E" }}>Typical response: <span className="font-semibold" style={{ color: "#7CA89A" }}>&lt; 24 hours</span></p>
            </motion.div>
          </motion.div>

          {/* Right panel — form */}
          <motion.div initial={{ opacity: 0, x: 28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.25 }}
            className="lg:w-3/5 rounded-2xl p-7"
            style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)", boxShadow: "0 8px 40px rgba(0,0,0,0.3)" }}>

            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                  <CheckCircle2 className="w-14 h-14" style={{ color: "#7CA89A" }} />
                  <h3 className="text-xl font-bold" style={{ color: "#F0EEE9" }}>Message Sent!</h3>
                  <p className="text-sm max-w-xs" style={{ color: "#8A8A9E" }}>Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                  <button onClick={() => setFormState("idle")} className="mt-2 text-sm transition-colors underline underline-offset-2" style={{ color: "#C9A96E" }}>Send another message</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="cf-name" className="text-xs font-medium" style={{ color: "#8A8A9E" }}>Full Name</label>
                      <input id="cf-name" name="name" type="text" placeholder="Jane Smith" required value={fields.name} onChange={handleChange}
                        maxLength={LIMITS.name.max} autoComplete="name" className={inputBase} style={inputStyle} disabled={formState === "loading"} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="cf-email" className="text-xs font-medium" style={{ color: "#8A8A9E" }}>Email Address</label>
                      <input id="cf-email" name="email" type="email" placeholder="jane@example.com" required value={fields.email} onChange={handleChange}
                        maxLength={LIMITS.email.max} autoComplete="email" className={inputBase} style={inputStyle} disabled={formState === "loading"} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-subject" className="text-xs font-medium" style={{ color: "#8A8A9E" }}>Subject</label>
                    <input id="cf-subject" name="subject" type="text" placeholder="AI project collaboration" required value={fields.subject} onChange={handleChange}
                      maxLength={LIMITS.subject.max} className={inputBase} style={inputStyle} disabled={formState === "loading"} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="cf-message" className="text-xs font-medium" style={{ color: "#8A8A9E" }}>
                      Message
                      <span className="ml-2 font-mono" style={{ color: "#4A4A5E" }}>{fields.message.length}/{LIMITS.message.max}</span>
                    </label>
                    <textarea id="cf-message" name="message" rows={5} placeholder="Tell me about your project or opportunity..." required
                      value={fields.message} onChange={handleChange} maxLength={LIMITS.message.max}
                      className={`${inputBase} resize-none`} style={inputStyle} disabled={formState === "loading"} />
                  </div>

                  <AnimatePresence>
                    {formState === "error" && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2 text-sm" style={{ color: "#F87171" }}>
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {validationMsg || "Something went wrong. Please try again."}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button type="submit" disabled={formState === "loading"} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                    className="relative w-full py-3.5 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    style={{ background: "linear-gradient(135deg, #C9A96E, #9B8AC4)", color: "#09090E", boxShadow: "0 0 24px rgba(201,169,110,0.25)" }}
                    onMouseEnter={(e) => { if (formState !== "loading") (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(201,169,110,0.4)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 24px rgba(201,169,110,0.25)"; }}>
                    <span aria-hidden className="absolute inset-0 -translate-x-full hover:translate-x-full transition-transform duration-700"
                      style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)" }} />
                    <span className="relative flex items-center justify-center gap-2">
                      {formState === "loading"
                        ? <><Loader2 className="w-4 h-4 animate-spin" />Sending…</>
                        : <>Send Message<ArrowRight className="w-4 h-4" /></>}
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
