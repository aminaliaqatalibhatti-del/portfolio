import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Background scale ──────────────────────────────
        surface: {
          950: "#09090E",   // deepest background
          900: "#0E0E16",   // main bg
          800: "#13131D",   // elevated bg
          700: "#1A1A27",   // card bg
          600: "#222233",   // border/subtle
        },
        // ── Brand accents (professional, muted) ──────────
        gold: {
          DEFAULT: "#C9A96E",
          light:   "#E2C99A",
          dim:     "#8A6E45",
        },
        lavender: {
          DEFAULT: "#9B8AC4",
          light:   "#BDB0DC",
          dim:     "#6A5E8A",
        },
        sage: {
          DEFAULT: "#7CA89A",
          light:   "#A3C4B8",
        },
        // ── Legacy aliases kept for compat ────────────────
        navy: {
          950: "#09090E",
          900: "#0E0E16",
          800: "#13131D",
          700: "#1A1A27",
          600: "#222233",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial":  "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":   "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow":        "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201,169,110,0.12), transparent)",
        "card-glass":       "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
      },
      animation: {
        "float":          "float 7s ease-in-out infinite",
        "pulse-slow":     "pulse 5s cubic-bezier(0.4,0,0.6,1) infinite",
        "shimmer":        "shimmer 3s linear infinite",
        "spin-slow":      "spin 24s linear infinite",
        "gradient-shift": "gradientShift 10s ease infinite",
        "border-flow":    "borderFlow 5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        borderFlow: {
          "0%":   { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      boxShadow: {
        "glow-gold":     "0 0 24px rgba(201,169,110,0.25), 0 0 60px rgba(201,169,110,0.08)",
        "glow-lavender": "0 0 24px rgba(155,138,196,0.25), 0 0 60px rgba(155,138,196,0.08)",
        "glow-sage":     "0 0 24px rgba(124,168,154,0.25), 0 0 60px rgba(124,168,154,0.08)",
        "card":          "0 4px 24px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.04) inset",
        "card-hover":    "0 8px 40px rgba(0,0,0,0.65), 0 0 0 1px rgba(201,169,110,0.2)",
      },
      backdropBlur: {
        xs: "2px",
      },
      screens: {
        xs: "375px",
      },
    },
  },
  plugins: [],
};

export default config;
