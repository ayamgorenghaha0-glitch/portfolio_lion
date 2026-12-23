"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine)";
const SPRING = { stiffness: 350, damping: 28 };

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

type Mode = "idle" | "link" | "view";

export default function CustomCursor() {
  const fine = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const [mode, setMode] = useState<Mode>("idle");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      root.classList.add("has-custom-cursor");
      const target = e.target instanceof Element ? e.target : null;
      const view = target?.closest('[data-cursor="view"]');
      const link = target?.closest("a, button");
      // Snap to the centre of links and buttons.
      const rect = !view && link ? link.getBoundingClientRect() : null;
      x.set(rect ? rect.left + rect.width / 2 : e.clientX);
      y.set(rect ? rect.top + rect.height / 2 : e.clientY);
      setMode(view ? "view" : link ? "link" : "idle");
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = { idle: 32, link: 18, view: 72 }[mode];

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className={`flex items-center justify-center rounded-full border border-accent ${mode === "view" ? "bg-accent" : ""}`}
        style={{ translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size }}
        transition={{ type: "spring", ...SPRING }}
      >
        {mode === "view" ? (
          <span className="text-xs font-semibold tracking-wider text-white">VIEW</span>
        ) : (
          <span className="size-1.5 rounded-full bg-accent" />
        )}
      </motion.div>
    </motion.div>
  );
}
