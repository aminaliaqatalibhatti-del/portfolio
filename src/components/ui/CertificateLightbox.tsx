"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface Props {
  src: string;
  title: string;
  onClose: () => void;
}

const MIN = 1;
const MAX = 5;

export default function CertificateLightbox({ src, title, onClose }: Props) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStart = useRef<{ dist: number; scale: number } | null>(null);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const moved = useRef(false);

  const clampScale = (s: number) => Math.min(MAX, Math.max(MIN, s));

  const zoomTo = useCallback((next: number) => {
    const s = clampScale(next);
    setScale(s);
    if (s === MIN) setPos({ x: 0, y: 0 });
  }, []);

  // Escape to close, lock page scroll, focus close button
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "+" || e.key === "=") zoomTo(scale + 0.5);
      if (e.key === "-") zoomTo(scale - 0.5);
      if (e.key === "0") zoomTo(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, zoomTo, scale]);

  const onWheel = (e: React.WheelEvent) => {
    zoomTo(scale + (e.deltaY < 0 ? 0.3 : -0.3));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved.current = false;
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      pinchStart.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale };
      dragStart.current = null;
    } else if (scale > 1) {
      dragStart.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
      setDragging(true);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinchStart.current) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      zoomTo(pinchStart.current.scale * (dist / pinchStart.current.dist));
      moved.current = true;
    } else if (dragStart.current) {
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved.current = true;
      setPos({ x: dragStart.current.px + dx, y: dragStart.current.py + dy });
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchStart.current = null;
    if (pointers.current.size === 0) {
      dragStart.current = null;
      setDragging(false);
    }
  };

  const toggleZoom = () => {
    if (moved.current) return;
    zoomTo(scale > 1 ? 1 : 2.5);
  };

  const btn =
    "w-10 h-10 rounded-full flex items-center justify-center text-lg font-semibold select-none transition-colors";
  const btnStyle = {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "#F0EEE9",
    backdropFilter: "blur(8px)",
  } as const;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} certificate`}
      className="fixed inset-0 z-[9000] flex flex-col"
      style={{ background: "rgba(8,8,14,0.92)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-2"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold truncate" style={{ color: "#F0EEE9" }}>
          {title}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close certificate viewer"
          className={`${btn} hover:bg-white/20 flex-shrink-0`}
          style={btnStyle}
        >
          ✕
        </button>
      </div>

      {/* Image stage: clicking the empty area closes, clicking the image does not */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden px-3 sm:px-8"
        onWheel={onWheel}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${title} certificate`}
          draggable={false}
          onClick={(e) => {
            e.stopPropagation();
            toggleZoom();
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="max-w-full max-h-full object-contain rounded-lg"
          style={{
            width: "auto",
            height: "auto",
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
            transition: dragging || pointers.current.size > 0 ? "none" : "transform 0.2s ease-out",
            cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
            touchAction: "none",
            boxShadow: "0 12px 60px rgba(0,0,0,0.6)",
          }}
        />
      </div>

      {/* Zoom controls */}
      <div
        className="flex items-center justify-center gap-3 px-4 pt-2 pb-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" aria-label="Zoom out" onClick={() => zoomTo(scale - 0.5)} disabled={scale <= MIN}
          className={`${btn} hover:bg-white/20 disabled:opacity-40`} style={btnStyle}>−</button>
        <button type="button" aria-label="Reset zoom" onClick={() => zoomTo(1)}
          className="h-10 px-4 rounded-full text-xs font-mono hover:bg-white/20 transition-colors" style={btnStyle}>
          {Math.round(scale * 100)}%
        </button>
        <button type="button" aria-label="Zoom in" onClick={() => zoomTo(scale + 0.5)} disabled={scale >= MAX}
          className={`${btn} hover:bg-white/20 disabled:opacity-40`} style={btnStyle}>+</button>
      </div>
    </div>,
    document.body
  );
}
