"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { personal } from "@/lib/data";

const NAV_LINKS = [
  { label: "About",      href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Education",  href: "#education" },
  { label: "Certificates", href: "#certifications" },
  { label: "Beyond Tech", href: "#beyond-technology" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]    = useState(false);
  const [menuOpen, setMenuOpen]    = useState(false);
  const [activeSection, setActive] = useState("");

  /* ── Scroll detection ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    const sections = NAV_LINKS.map(({ href }) =>
      document.querySelector(href)
    ).filter(Boolean) as Element[];

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { threshold: 0.35, rootMargin: "-60px 0px 0px 0px" }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-xl"
            : "py-5 bg-transparent"
        }`}
        style={
          scrolled
            ? {
                background: "rgba(9,9,14,0.82)",
                borderBottom: "1px solid rgba(255,255,255,0.055)",
              }
            : {}
        }
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group"
            aria-label="Home"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #C9A96E 0%, #9B8AC4 100%)",
                boxShadow: "0 0 16px rgba(201,169,110,0.3)",
              }}
            >
              <Terminal className="w-4 h-4" style={{ color: "#09090E" }} />
            </div>
            <span className="font-mono font-bold tracking-tight" style={{ color: "#F0EEE9" }}>
              {personal.name.split(" ")[0]}
              <span style={{ color: "#C9A96E" }}>.</span>
              <span style={{ color: "#9B8AC4" }}>dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg
                             transition-colors duration-200"
                  style={{
                    color: activeSection === href ? "#F0EEE9" : "#8A8A9E",
                  }}
                  onMouseEnter={(e) => {
                    if (activeSection !== href)
                      (e.currentTarget as HTMLElement).style.color = "#F0EEE9";
                  }}
                  onMouseLeave={(e) => {
                    if (activeSection !== href)
                      (e.currentTarget as HTMLElement).style.color = "#8A8A9E";
                  }}
                >
                  {activeSection === href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(201,169,110,0.08)" }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg glass transition-colors duration-200
                         focus-visible:outline-none focus-visible:ring-2"
              style={{
                color: "#B0AEBB",
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                ["--tw-ring-color" as any]: "#C9A96E",
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen
                ? <X className="w-5 h-5" />
                : <Menu className="w-5 h-5" />
              }
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed inset-y-0 right-0 z-40 w-72 flex flex-col pt-24 px-6 pb-8 overflow-y-auto lg:hidden"
            style={{
              background: "rgba(13,13,20,0.96)",
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              borderLeft: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <nav aria-label="Mobile navigation" id="mobile-nav">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <a
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl
                                 font-medium transition-all duration-200"
                      style={{ color: "#8A8A9E" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "#F0EEE9";
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "#8A8A9E";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }}
                    >
                      <span
                        className="font-mono text-xs"
                        style={{ color: "#C9A96E" }}
                      >
                        0{i + 1}.
                      </span>
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 backdrop-blur-sm lg:hidden"
            style={{ background: "rgba(0,0,0,0.55)" }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
