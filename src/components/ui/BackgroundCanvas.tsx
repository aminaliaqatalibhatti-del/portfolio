"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  drift: number;
}

interface Line {
  x1: number; y1: number;
  x2: number; y2: number;
  alpha: number;
  speed: number;
}

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;
    let stars: Star[] = [];
    let lines: Line[] = [];

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
      initStars();
      initLines();
    };

    const initStars = () => {
      const count = Math.floor((W * H) / 8000);
      stars = Array.from({ length: count }, () => ({
        x:     Math.random() * W,
        y:     Math.random() * H,
        r:     Math.random() * 1.2 + 0.2,
        alpha: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.008 + 0.003,
        drift: (Math.random() - 0.5) * 0.12,
      }));
    };

    const initLines = () => {
      lines = Array.from({ length: 6 }, () => makeLineAt(Math.random()));
    };

    const makeLineAt = (progress: number): Line => {
      const angle = (Math.random() * 40 - 20) * (Math.PI / 180);
      const len   = W * (0.25 + Math.random() * 0.35);
      const sx    = Math.random() * W;
      const sy    = (Math.random() * 0.6 + 0.1) * H;
      return {
        x1: sx - Math.cos(angle) * len * progress,
        y1: sy - Math.sin(angle) * len * progress,
        x2: sx + Math.cos(angle) * len * (1 - progress),
        y2: sy + Math.sin(angle) * len * (1 - progress),
        alpha: 0,
        speed: 0.0004 + Math.random() * 0.0003,
      };
    };

    // Gold / lavender / sage palette
    const COLORS = ["#C9A96E", "#9B8AC4", "#7CA89A", "#E2C99A", "#BDB0DC"];

    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // ── Stars ──
      for (const s of stars) {
        const pulse = Math.sin(tick * s.speed * 80) * 0.25 + 0.75;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,238,233,${s.alpha * pulse})`;
        ctx.fill();

        // drift slowly
        s.x += s.drift * 0.3;
        s.y -= 0.04;
        if (s.y < -2)  { s.y = H + 2; s.x = Math.random() * W; }
        if (s.x < -2)  s.x = W + 2;
        if (s.x > W+2) s.x = -2;
      }

      // ── Floating accent lines ──
      for (let i = 0; i < lines.length; i++) {
        const l = lines[i];
        l.alpha = Math.sin(tick * l.speed * Math.PI * 2) * 0.5 + 0.5;

        const grad = ctx.createLinearGradient(l.x1, l.y1, l.x2, l.y2);
        const col  = COLORS[i % COLORS.length];
        grad.addColorStop(0,   "transparent");
        grad.addColorStop(0.3, col + Math.round(l.alpha * 0.12 * 255).toString(16).padStart(2, "0"));
        grad.addColorStop(0.7, col + Math.round(l.alpha * 0.12 * 255).toString(16).padStart(2, "0"));
        grad.addColorStop(1,   "transparent");

        ctx.beginPath();
        ctx.moveTo(l.x1, l.y1);
        ctx.lineTo(l.x2, l.y2);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.stroke();

        // slowly drift the line
        l.x1 += 0.06; l.x2 += 0.06;
        l.y1 -= 0.03; l.y2 -= 0.03;
        if (l.x1 > W + 200) {
          lines[i] = makeLineAt(0);
          lines[i].x1 = -200;
        }
      }

      tick++;
      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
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
      aria-hidden="true"
    />
  );
}
