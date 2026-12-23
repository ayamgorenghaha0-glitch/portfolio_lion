"use client";

import { type ReactNode, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SpotlightCard from "@/components/SpotlightCard";

interface TimelineEntry {
  step: string;
  phase: string;
  title: string;
  subtitle: string;
  location: string;
  side: "left" | "right";
}

const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    step: "01",
    phase: "Awal Perjalanan",
    title: "TK Yos Sudarso Batam",
    subtitle: "Pendidikan Awal",
    location: "Batam",
    side: "left",
  },
  {
    step: "02",
    phase: "Dasar · Awal",
    title: "SD Advent Batam",
    subtitle: "Kelas 1–4",
    location: "Batam",
    side: "right",
  },
  {
    step: "03",
    phase: "Dasar · Pindah",
    title: "SD Mustika Bali",
    subtitle: "Kelas 5–6",
    location: "Bali",
    side: "left",
  },
  {
    step: "04",
    phase: "Menengah Pertama",
    title: "SMPK 1 Harapan",
    subtitle: "Sekolah Menengah Pertama",
    location: "Bali",
    side: "right",
  },
  {
    step: "05",
    phase: "Menengah Kejuruan",
    title: "SMK Teknologi Nasional Denpasar",
    subtitle: "Multimedia · Dasar desain visual & produksi media",
    location: "Denpasar, Bali",
    side: "left",
  },
  {
    step: "06",
    phase: "Perguruan Tinggi",
    title: "ITB STIKOM Bali",
    subtitle: "S1 Sistem Informasi · Semester 7 · Sedang Berjalan",
    location: "Denpasar, Bali",
    side: "right",
  },
  {
    step: "07",
    phase: "Pengalaman Industri",
    title: "Bamboo Media",
    subtitle: "Software Engineer Intern · Web interface, SpeedID/MPP & manual QA",
    location: "Bali",
    side: "left",
  },
];

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}

function MagneticButton({
  href,
  children,
  className = "",
  external = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) * 0.22;
    const y = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

export default function Section04Closing() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const strokeDashoffset = useTransform(scrollYProgress, [0, 1], [1200, 0]);

  return (
    <section
      id="section-07"
      aria-label="Perjalanan Batam ke Bali dan Kontak"
      className="bg-songket-light relative w-full overflow-x-clip border-t border-[#9E7E3E]/25 bg-[#F6F1E7] px-6 py-24 text-[#1A1816] sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#9E7E3E]"
            >
              07 · Perjalanan &amp; Penutup
            </motion.p>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-6xl"
            >
              Batam <span className="text-[#9E7E3E]">→</span> Bali
            </motion.h2>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#6E6E73]"
            >
              Lintasan pendidikan dan pengalaman industri yang membentuk cara Lion
              merancang antarmuka, sistem, dan analisis data.
            </motion.p>
          </div>

          {/* Certification Pill */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#9E7E3E]/40 bg-white px-5 py-2.5 shadow-sm"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#9E7E3E]"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1D1D1F]">
              SERTIFIKASI · TOEFL 603
            </span>
          </motion.div>
        </div>

        {/* Alternating Zigzag Timeline */}
        <div ref={timelineRef} className="relative py-6">
          {/* Desktop Animated Dashed SVG Spine */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 980"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-1/2 hidden h-full w-28 -translate-x-1/2 md:block"
          >
            <path
              d="M60 10 C 110 85, 10 175, 60 250 C 110 325, 10 415, 60 490 C 110 565, 10 655, 60 730 C 110 805, 10 895, 60 970"
              fill="none"
              stroke="#9E7E3E"
              strokeOpacity="0.2"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <motion.path
              d="M60 10 C 110 85, 10 175, 60 250 C 110 325, 10 415, 60 490 C 110 565, 10 655, 60 730 C 110 805, 10 895, 60 970"
              fill="none"
              stroke="#9E7E3E"
              strokeWidth="2"
              strokeDasharray="1200"
              style={shouldReduceMotion ? undefined : { strokeDashoffset }}
            />
          </svg>

          {/* Mobile Vertical Dashed Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-4 w-px border-l border-dashed border-[#9E7E3E]/60 md:hidden"
          />

          <ol className="relative space-y-8 md:space-y-12">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isLeft = entry.side === "left";
              return (
                <motion.li
                  key={entry.step}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.38,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.03, 0.18),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-1 items-center pl-10 md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-[11px] h-2.5 w-2.5 rounded-full border-2 border-[#9E7E3E] bg-[#F5F5F7] md:top-1/2 md:left-1/2 md:h-3.5 md:w-3.5 md:-translate-x-1/2 md:-translate-y-1/2"
                  />

                  <div
                    className={
                      isLeft
                        ? "md:col-start-1 md:justify-self-end md:text-right"
                        : "md:col-start-2 md:justify-self-start md:text-left"
                    }
                  >
                    <SpotlightCard className="w-full max-w-md p-5 sm:p-6">
                      <article>
                        <div
                          className={`mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                            isLeft ? "md:justify-end" : "md:justify-start"
                          }`}
                        >
                          <span className="text-[#9E7E3E]">{entry.step}</span>
                          <span className="text-[#5C554B]">
                            {entry.phase}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.02em] text-[#1A1816] sm:text-xl">
                          {entry.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#5C554B]">
                          {entry.subtitle}
                        </p>
                        <p className="mt-3 text-xs font-medium tracking-[0.12em] text-[#9E7E3E]">
                          {entry.location}
                        </p>
                      </article>
                    </SpotlightCard>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Closing LET'S TALK Banner (Deep Obsidian Highlight) */}
        <SpotlightCard variant="obsidian" className="mt-24 rounded-3xl">
          <div
            id="contact"
            className="px-6 py-14 text-center sm:px-12 sm:py-20"
          >
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-[#D4AF37]"
            >
              Terbuka untuk Kolaborasi &amp; Magang
            </motion.p>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,10vw,6.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-[#F6F1E7]"
            >
              LET&apos;S <span className="text-[#D4AF37]">TALK</span>
            </motion.h2>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#D4CFC5] sm:text-base"
            >
              Punya ide proyek, kebutuhan sistem, atau peluang kolaborasi?
              Hubungi Lion langsung lewat email atau GitHub.
            </motion.p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <MagneticButton
                href="mailto:liontann778@gmail.com"
                ariaLabel="Kirim email ke liontann778@gmail.com"
                className="inline-flex min-w-[240px] items-center justify-center rounded-full bg-[#D4AF37] px-7 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#141416] transition-colors hover:bg-[#e0be4f] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#141416]"
              >
                liontann778@gmail.com
              </MagneticButton>
              <MagneticButton
                href="https://github.com/ayamgorenghaha0-glitch"
                external
                ariaLabel="Buka GitHub @ayamgorenghaha0-glitch"
                className="inline-flex min-w-[240px] items-center justify-center rounded-full border border-[#D4AF37]/35 bg-white/5 px-7 py-3.5 text-sm font-semibold tracking-[0.02em] text-[#F6F1E7] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#141416]"
              >
                GitHub · @ayamgorenghaha0-glitch
              </MagneticButton>
            </div>
          </div>
        </SpotlightCard>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#D2D2D7]/80 pt-8 text-xs text-[#6E6E73] sm:flex-row">
          <p>© {new Date().getFullYear()} Lion — Melayu Champagne Edition.</p>
          <p className="tracking-[0.12em] uppercase">
            Batam → Bali · Sistem Informasi
          </p>
        </footer>
      </div>
    </section>
  );
}
