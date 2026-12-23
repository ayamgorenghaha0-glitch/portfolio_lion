"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  variant?: "sand" | "obsidian";
}

export default function SpotlightCard({
  children,
  className = "",
  variant = "sand",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--mouse-x", `${x}px`);
    el.style.setProperty("--mouse-y", `${y}px`);
  };

  const surfaceClass =
    variant === "obsidian"
      ? "border-[#D4AF37]/25 bg-[#141416] text-[#F6F1E7] shadow-[0_14px_36px_rgba(20,20,22,0.22)]"
      : "border-[#9E7E3E]/25 bg-[#EFE8D8] text-[#1A1816] shadow-[0_6px_20px_rgba(26,24,22,0.06)]";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card group relative overflow-hidden rounded-2xl border ${surfaceClass} ${className}`}
    >
      {/* Radial-gradient cursor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            variant === "obsidian"
              ? "radial-gradient(260px circle at var(--mouse-x, -300px) var(--mouse-y, -300px), rgba(212, 175, 55, 0.16), transparent 70%)"
              : "radial-gradient(260px circle at var(--mouse-x, -300px) var(--mouse-y, -300px), rgba(212, 175, 55, 0.14), transparent 70%)",
        }}
      />
      {/* 1px shining gold border rim following cursor */}
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
}
