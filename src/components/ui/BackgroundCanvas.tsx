"use client";

import { useEffect, useRef } from "react";

/* ─ Types ───────────────────────────────────── */
interface Star   { x: number; y: number; r: number; alpha: number; twinkleSpeed: number; drift: number; }
interface Node   { x: number; y: number; vx: number; vy: number; r: number; color: string; }
interface Beam   { x1: number; y1: number; x2: number; y2: number; color: string; alpha: number; speed: number; progress: number; }
interface Ripple { x: number; y: number; r: number; maxR: number; alpha: number; color: string; }

/* ─ Palette ──────────────────────────────────── */
const GOLD     = "#C9A96E";
const LAV      = "#9B8AC4";
const SAGE     = "#7CA89A";
const GOLD_L   = "#E2C99A";
const LAV_L    = "#BDB0DC";
const PALETTE  = [GOLD, LAV, SAGE, GOLD_L, LAV_L];

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0, tick = 0;
    let stars: Star[]   = [];
    let nodes: Node[]   = [];
    let beams: Beam[]   = [];
    let ripples: Ripple[] = [];

    /* ── resize ───────────────────────────────── */
    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      initStars();
      initNodes();
      initBeams();
    };

    /* ── stars (tiny, slow drift) ──────────────── */
    const initStars = () => {
      const n = Math.floor((W * H) / 7000);
      stars = Array.from({ length: n }, () => ({
        x:           Math.random() * W,
        y:           Math.random() * H,
        r:           Math.random() * 1.3 + 0.15,
        alpha:       Math.random() * 0.45 + 0.08,
        twinkleSpeed: Math.random() * 0.012 + 0.004,
        drift:       (Math.random() - 0.5) * 0.09,
      }));
    };

    /* ── constellation nodes ───────────────────── */
    const initNodes = () => {
      const n = Math.min(Math.floor((W * H) / 28000), 32);
      nodes = Array.from({ length: n }, () => ({
        x:     Math.random() * W,
        y:     Math.random() * H,
        vx:    (Math.random() - 0.5) * 0.22,
        vy:    (Math.random() - 0.5) * 0.18,
        r:     Math.random() * 2.2 + 1.0,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      }));
    };

    /* ── shooting beams ─────────────────────────── */
    const initBeams = () => {
      beams = Array.from({ length: 5 }, () => makeBeam());
    };

    const makeBeam = (): Beam => {
      const angle   = (Math.random() * 50 - 25) * (Math.PI / 180);
      const len     = W * (0.18 + Math.random() * 0.28);
      const sx      = Math.random() * W;
      const sy      = (Math.random() * 0.7 + 0.05) * H;
      const color   = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      return {
        x1: sx, y1: sy,
        x2: sx + Math.cos(angle) * len,
        y2: sy + Math.sin(angle) * len,
        color,
        alpha:    0,
        speed:    0.0003 + Math.random() * 0.0004,
        progress: Math.random(),
      };
    };

    /* ── hex to rgba helper ─────────────────────── */
    const hexAlpha = (hex: string, a: number): string => {
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      return `rgba(${r},${g},${b},${a})`;
    };

    /* ── occasionally spawn a ripple ─────────────── */
    let rippleTimer = 0;
    const maybeSpawnRipple = () => {
      rippleTimer++;
      if (rippleTimer > 180 + Math.random() * 240) {
        rippleTimer = 0;
        ripples.push({
          x:     Math.random() * W,
          y:     Math.random() * H,
          r:     0,
          maxR:  80 + Math.random() * 120,
          alpha: 0.18,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        });
      }
    };

    /* ── draw ───────────────────────────────────── */
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      maybeSpawnRipple();

      /* Stars */
      for (const s of stars) {
        const pulse = Math.sin(tick * s.twinkleSpeed * 60) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,238,233,${s.alpha * pulse})`;
        ctx.fill();
        s.x += s.drift * 0.28;
        s.y -= 0.035;
        if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; }
        if (s.x < -2) s.x = W + 2;
        if (s.x > W+2) s.x = -2;
      }

      /* Constellation edges */
      const CONNECT_DIST = Math.min(W, H) * 0.18;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d  = Math.sqrt(dx*dx + dy*dy);
          if (d < CONNECT_DIST) {
            const a = (1 - d / CONNECT_DIST) * 0.12;
            const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
            grad.addColorStop(0, hexAlpha(nodes[i].color, a));
            grad.addColorStop(1, hexAlpha(nodes[j].color, a));
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = grad;
            ctx.lineWidth   = 0.8;
            ctx.stroke();
          }
        }
      }

      /* Constellation nodes */
      for (const n of nodes) {
        /* glow halo */
        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
        halo.addColorStop(0, hexAlpha(n.color, 0.18));
        halo.addColorStop(1, hexAlpha(n.color, 0));
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();
        /* core dot */
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = hexAlpha(n.color, 0.45);
        ctx.fill();
        /* move */
        n.x += n.vx; n.y += n.vy;
        if (n.x < -50) n.x = W + 50;
        if (n.x > W+50) n.x = -50;
        if (n.y < -50) n.y = H + 50;
        if (n.y > H+50) n.y = -50;
      }

      /* Beams */
      for (let i = 0; i < beams.length; i++) {
        const b   = beams[i];
        b.progress = (b.progress + b.speed) % 1;
        const a   = Math.sin(b.progress * Math.PI) * 0.13;

        const grad = ctx.createLinearGradient(b.x1, b.y1, b.x2, b.y2);
        grad.addColorStop(0,   "transparent");
        grad.addColorStop(0.25, hexAlpha(b.color, a));
        grad.addColorStop(0.75, hexAlpha(b.color, a * 0.6));
        grad.addColorStop(1,   "transparent");

        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1);
        ctx.lineTo(b.x2, b.y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = 1.2;
        ctx.stroke();

        /* drift beam slowly */
        b.x1 += 0.05; b.x2 += 0.05;
        b.y1 -= 0.025; b.y2 -= 0.025;
        if (b.x1 > W + 300 || b.y2 < -100) beams[i] = makeBeam();
      }

      /* Ripples */
      ripples = ripples.filter(rp => rp.alpha > 0.005);
      for (const rp of ripples) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = hexAlpha(rp.color, rp.alpha);
        ctx.lineWidth   = 1;
        ctx.stroke();
        rp.r     += 0.6;
        rp.alpha *= 0.978;
        if (rp.r > rp.maxR) rp.alpha = 0;
      }

      tick++;
      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}
