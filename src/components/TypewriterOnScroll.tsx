"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface TypewriterOnScrollProps {
  text: string;
  className?: string;
  speedMs?: number;
}

export default function TypewriterOnScroll({
  text,
  className = "",
  speedMs = 12,
}: TypewriterOnScrollProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState<number>(0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduceMotion) {
      const frame = requestAnimationFrame(() => setVisibleCount(text.length));
      return () => cancelAnimationFrame(frame);
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setVisibleCount(current);
      if (current >= text.length) {
        window.clearInterval(interval);
      }
    }, speedMs);

    return () => window.clearInterval(interval);
  }, [inView, shouldReduceMotion, speedMs, text]);

  const renderedText = shouldReduceMotion ? text : text.slice(0, visibleCount);
  const isTyping = !shouldReduceMotion && inView && visibleCount < text.length;

  return (
    <h3
      ref={ref}
      className={`whitespace-normal break-words mb-4 ${className}`}
      aria-label={text}
    >
      <span>{renderedText || "\u00A0"}</span>
      {isTyping ? (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.08em] bg-[#9E7E3E] animate-pulse"
        />
      ) : null}
    </h3>
  );
}
