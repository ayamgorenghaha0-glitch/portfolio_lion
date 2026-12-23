"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { AnchorHTMLAttributes, PointerEvent } from "react";

const MAX = 8;
const SPRING = { stiffness: 350, damping: 28 };
const clamp = (v: number) => Math.max(-MAX, Math.min(MAX, v));

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { innerClassName?: string };

/** The <a> stays put (stable hit area); only its visual content is pulled. */
export default function MagneticButton({ children, innerClassName = "", ...rest }: Props) {
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const pull = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(clamp((e.clientX - r.left - r.width / 2) * 0.35));
    y.set(clamp((e.clientY - r.top - r.height / 2) * 0.35));
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <a {...rest} onPointerMove={pull} onPointerLeave={release}>
      <motion.span className={`inline-block ${innerClassName}`} style={{ x, y }}>
        {children}
      </motion.span>
    </a>
  );
}
