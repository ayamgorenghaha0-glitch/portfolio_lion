"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const MAX_TILT_DEG = 5;
const SPRING_CONFIG = { stiffness: 260, damping: 22, mass: 0.6 };

export interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  spotlightOpacity?: number;
}

export default function InteractiveCard({
  children,
  className = "",
  spotlightOpacity = 0.22,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const glowOpacity = useMotionValue(0);
  const smoothGlowOpacity = useSpring(glowOpacity, {
    stiffness: 200,
    damping: 26,
  });

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(158, 126, 62, ${spotlightOpacity}), transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const percentX = rect.width > 0 ? x / rect.width : 0.5;
    const percentY = rect.height > 0 ? y / rect.height : 0.5;

    rawRotateY.set((percentX - 0.5) * 2 * MAX_TILT_DEG);
    rawRotateX.set((0.5 - percentY) * 2 * MAX_TILT_DEG);

    mouseX.set(x);
    mouseY.set(y);
    glowOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      style={
        shouldReduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
      className={`group relative overflow-hidden rounded-2xl border border-[#9E7E3E]/25 bg-[#EFE8D8] text-[#1A1816] shadow-[0_10px_28px_rgba(26,24,22,0.08)] transition-colors duration-300 hover:border-[#9E7E3E]/60 ${className}`}
    >
      {!shouldReduceMotion ? (
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlight,
            opacity: smoothGlowOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-0"
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
