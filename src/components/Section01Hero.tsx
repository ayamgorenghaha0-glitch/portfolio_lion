"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

const EASE_APPLE = [0.22, 1, 0.36, 1] as const;
const SPRING = { stiffness: 120, damping: 20 };
const HERO_SPRING = { type: "spring", stiffness: 220, damping: 24 } as const;

const WIRE_PATHS = [
  { d: "M16 320 H624 M16 330 H624", width: 1.25, delay: 0 },
  { d: "M150 110 V390 M290 110 V390", width: 1.6, delay: 0.05 },
  {
    d: "M150 120 L40 320 M150 148 L72 320 M150 176 L104 320 M150 120 L220 320 M150 148 L195 320 M290 120 L220 320 M290 148 L245 320 M290 120 L390 320 M290 148 L355 320 M290 176 L325 320",
    width: 1.25,
    delay: 0.1,
  },
  {
    d: "M448 320 V260 H462 V215 H476 V172 H490 V134 L504 112 V320",
    width: 1.4,
    delay: 0.15,
  },
  {
    d: "M584 320 V260 H570 V215 H556 V172 H542 V134 L528 112 V320",
    width: 1.4,
    delay: 0.2,
  },
  {
    d: "M462 260 H498 M476 215 H500 M490 172 H502 M570 260 H534 M556 215 H532 M542 172 H530",
    width: 1.25,
    delay: 0.25,
  },
];

export default function Section01Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Subtle pointer parallax on portrait & wireframes.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const imageX = useTransform(sx, [-1, 1], [10, -10]);
  const imageY = useTransform(sy, [-1, 1], [8, -8]);
  const wireX = useTransform(sx, [-1, 1], [-8, 8]);
  const wireY = useTransform(sy, [-1, 1], [-6, 6]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  useEffect(() => {
    if (reduced) {
      px.set(0);
      py.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, px, py]);

  return (
    <section
      ref={ref}
      id="section-01"
      className="bg-songket-light relative flex min-h-[calc(100vh-1rem)] w-full items-center overflow-hidden bg-[#F6F1E7] pt-24 pb-10 text-[#1A1816]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 md:grid-cols-12 md:gap-8 md:px-10">
        {/* Left-center: Portrait with Barelang Bridge & Pura wireframe line drawings behind */}
        <div className="relative flex min-h-[24rem] items-end justify-center md:col-span-6 md:min-h-[34rem] lg:min-h-[38rem]">
          {/* Wireframe SVG background (Barelang bridge + Balinese Pura candi bentar) */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMax meet"
            className="pointer-events-none absolute inset-x-0 bottom-4 z-0 h-[85%] w-full text-[#9E7E3E]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={reduced ? undefined : { x: wireX, y: wireY }}
          >
            {WIRE_PATHS.map((path) => (
              <motion.path
                key={path.d}
                d={path.d}
                strokeWidth={path.width}
                strokeOpacity="0.35"
                pathLength={1}
                initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  duration: 1.0,
                  delay: 0.15 + path.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.svg>

          {/* Portrait */}
          <motion.div
            className="pointer-events-none relative z-10 h-[24rem] w-full max-w-[30rem] [mask-image:linear-gradient(to_bottom,#000_78%,transparent)] md:h-[34rem] lg:h-[38rem]"
            style={reduced ? undefined : { x: imageX, y: imageY }}
            initial={reduced ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_APPLE }}
          >
            <Image
              src="/images/lion-cutout.png"
              alt="Potret Lion"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-contain object-bottom"
            />
          </motion.div>
        </div>

        {/* Right: Unified typography block */}
        <motion.div
          className="flex flex-col items-start text-left md:col-span-6 md:pl-4"
          style={reduced ? undefined : { y: textY, opacity: textOpacity }}
        >
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...HERO_SPRING, delay: 0.18 }}
            className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9E7E3E]"
          >
            MAHASISWA SISTEM INFORMASI • ITB STIKOM BALI
          </motion.p>

          <motion.h1
            className="mt-3 whitespace-nowrap font-display-tight select-none text-[clamp(4.5rem,13vw,9.5rem)] font-extrabold leading-[0.9] tracking-tight text-[#141416]"
          >
            {"LION".split("").map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block cursor-default transition-all duration-200 hover:-translate-y-2 hover:[translate:0_-0.5rem] hover:text-[#9E7E3E]"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: EASE_APPLE,
                  delay: 0.3 + i * 0.08,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...HERO_SPRING, delay: 0.52 }}
            className="mt-4 text-xl font-semibold tracking-[-0.01em] text-[#1A1816] sm:text-2xl"
          >
            Full-Stack &amp; Creative Developer
          </motion.p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...HERO_SPRING, delay: 0.62 }}
            className="mt-3 max-w-md text-sm leading-relaxed text-[#5C554B] sm:text-base"
          >
            Membangun antarmuka cepat, sistem web yang terukur, dan alur analitik
            dengan fokus pada kejelasan produk serta detail visual.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
