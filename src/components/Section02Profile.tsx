"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import SpotlightCard from "@/components/SpotlightCard";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const TOC_ROOT_MARGIN = "-25% 0px -55% 0px";

interface KpiItem {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

const KPI_ITEMS: KpiItem[] = [
  {
    id: "sem",
    target: 7,
    prefix: "Sem ",
    label: "Akademik",
    detail: "Semester aktif Teknik Informatika",
  },
  {
    id: "projects",
    target: 15,
    suffix: "+ Proyek",
    label: "Portofolio",
    detail: "4 studi kasus utama STAR · Web, ML/NLP & analitik",
  },
  {
    id: "toefl",
    target: 603,
    suffix: " TOEFL",
    label: "Bahasa Inggris",
    detail: "Skor resmi TOEFL ITP",
  },
];

interface OfferCard {
  index: string;
  title: string;
  desc: ReactNode;
  tilt: string;
}

const OFFER_CARDS: OfferCard[] = [
  {
    index: "01",
    title: "Frontend Engineering",
    desc: "Antarmuka cepat & responsif dengan Next.js, Svelte 5, TypeScript, dan Tailwind CSS.",
    tilt: "-rotate-2 hover:rotate-0",
  },
  {
    index: "02",
    title: "Full-Stack Systems",
    desc: "API FastAPI & Supabase, pemodelan data MongoDB/Postgres, hingga ekspor laporan otomatis.",
    tilt: "rotate-1 hover:rotate-0",
  },
  {
    index: "03",
    title: "Data & ML Workflow",
    desc: (
      <>
        Klasifikasi teks, penentuan urgensi, dan <em>dashboard</em> analitik untuk
        keputusan operasional.
      </>
    ),
    tilt: "-rotate-1 hover:rotate-0",
  },
  {
    index: "04",
    title: "Product Craft",
    desc: (
      <>
        Struktur informasi jelas, <em>micro-interaction</em> terukur, dan perhatian
        penuh pada aksesibilitas.
      </>
    ),
    tilt: "rotate-2 hover:rotate-0",
  },
];

const TECHNICAL_CHIPS = [
  "Next.js",
  "TypeScript",
  "Svelte 5",
  "Tailwind CSS",
  "Framer Motion",
  "FastAPI",
  "Python",
  "MongoDB",
  "Supabase",
  "TanStack",
];

const ANALYTICAL_CHIPS = [
  "STAR Case Framing",
  "Text Classification",
  "Requirement Scoping",
  "UX Architecture",
  "System Design",
  "Data Cleaning",
  "CSV / Reporting",
  "QA Verification",
];

interface TocItem {
  num: string;
  title: string;
  tag: string;
  href: string;
  previewImage?: string;
}

const TOC_ITEMS: TocItem[] = [
  { num: "01", title: "Hero & Identitas", tag: "Light", href: "#section-01" },
  { num: "02", title: "Profil, KPI & Daftar Isi", tag: "Light", href: "#section-02" },
  {
    num: "03",
    title: "ClassOS Family Smart TV",
    tag: "PB-1 · Magang",
    href: "#section-03",
    previewImage: "/images/classos-beranda.png",
  },
  {
    num: "04",
    title: "Klasifikasi Pengaduan Denpasar",
    tag: "PB-2 · ML/NLP",
    href: "#section-04",
    previewImage: "/images/pengaduan-ui.png",
  },
  {
    num: "05",
    title: "Vault Personal Finance",
    tag: "CB-1 · Web App",
    href: "#section-05",
    previewImage: "/images/vault-ui.png",
  },
  {
    num: "06",
    title: "Hidden Gems Factory Bali",
    tag: "CB-2 · Discovery",
    href: "#section-06",
    previewImage: "/images/hiddengems-ui.jpeg",
  },
  { num: "07", title: "Timeline & Let's Talk", tag: "Light", href: "#section-07" },
];

function CountUpValue({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState<number>(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    const durationMs = 450;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Fast spring-like ease-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(1 - progress, 4);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export default function Section02Profile() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeTocNum, setActiveTocNum] = useState("01");
  const shouldReduceMotion = useReducedMotion();
  const tocRef = useRef<HTMLDivElement | null>(null);
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const previewX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const previewY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });
  const { scrollYProgress: tocProgress } = useScroll({
    target: tocRef,
    offset: ["start 85%", "end 35%"],
  });
  const tocScaleY = useTransform(tocProgress, [0, 1], [0, 1]);

  const activePreviewItem =
    hoveredIndex !== null && TOC_ITEMS[hoveredIndex]?.previewImage
      ? TOC_ITEMS[hoveredIndex]
      : null;

  const handleTocMouseMove = (event: React.MouseEvent<HTMLUListElement>) => {
    if (shouldReduceMotion) return;
    cursorX.set(event.clientX + 24);
    cursorY.set(event.clientY - 72);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const bandCenter = window.innerHeight * 0.45;
        const centerDist = (el: Element) => {
          const rect = el.getBoundingClientRect();
          return Math.abs(rect.top + rect.height / 2 - bandCenter);
        };
        const current = visible.reduce((best, entry) =>
          centerDist(entry.target) < centerDist(best.target) ? entry : best,
        );
        const num = current.target.id.replace("section-", "");
        if (TOC_ITEMS.some((item) => item.num === num)) {
          setActiveTocNum(num);
        }
      },
      { rootMargin: TOC_ROOT_MARGIN, threshold: 0 },
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="section-02"
      aria-label="Profil, KPI dan Daftar Isi"
      className="bg-songket-light relative w-full bg-[#F6F1E7] text-[#1A1816] py-24 md:py-32 border-t border-[#9E7E3E]/25"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 space-y-24">
        {/* Intro & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0, ease: APPLE_EASE }}
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7E3E]"
            >
              02 · Profil
            </motion.p>
            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.03, ease: APPLE_EASE }}
              className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.03em] leading-tight"
            >
              Lion — Software &amp; Analytical Builder
            </motion.h2>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.06, ease: APPLE_EASE }}
              className="text-base md:text-lg leading-relaxed text-[#6E6E73] max-w-2xl"
            >
              Saya <span className="text-[#1D1D1F] font-medium">Lion</span>,
              mahasiswa semester 7 yang membangun produk web end-to-end dengan
              keseimbangan antara presisi rekayasa <em>frontend</em>, keandalan{" "}
              <em>backend</em>, dan
              kejelasan analitik. Dari lebih dari{" "}
              <span className="text-[#1D1D1F] font-medium">15+ proyek</span>{" "}
              yang pernah dikerjakan, empat studi kasus terpilih dirangkum di bawah
              dengan format STAR.
            </motion.p>

            {/* KPI Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {KPI_ITEMS.map((kpi, i) => (
                <motion.div
                  key={kpi.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: APPLE_EASE }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60">
                    <div className="font-display text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-[#1A1816]">
                      <CountUpValue
                        target={kpi.target}
                        prefix={kpi.prefix}
                        suffix={kpi.suffix}
                      />
                    </div>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[#9E7E3E]">
                      {kpi.label}
                    </p>
                    <p className="mt-1 text-sm text-[#5C554B]">
                      {kpi.detail}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Tilted WHAT I OFFER Cards */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, delay: 0, ease: APPLE_EASE }}
                className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7E3E]"
              >
                What I Offer
              </motion.p>
              <motion.h3
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, delay: 0.03, ease: APPLE_EASE }}
                className="mt-2 font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em]"
              >
                Kapabilitas Inti
              </motion.h3>
            </div>
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.38, delay: 0.06, ease: APPLE_EASE }}
              className="text-sm text-[#6E6E73] max-w-md"
            >
              Fokus pada eksekusi yang terukur, mudah dipelihara, dan terasa halus
              saat digunakan.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {OFFER_CARDS.map((card, i) => (
              <motion.article
                key={card.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: APPLE_EASE }}
                className="h-full"
              >
                <SpotlightCard className="h-full p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#9E7E3E]">
                    {card.index}
                  </span>
                  <h4 className="mt-3 font-display text-lg font-semibold tracking-[-0.02em] text-[#1A1816]">
                    {card.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C554B]">
                    {card.desc}
                  </p>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Technical vs Analytical Chips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0, ease: APPLE_EASE }}
            className="h-full"
          >
            <SpotlightCard className="h-full p-6 md:p-8 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#1A1816]">
                    Technical Stack
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E7E3E]">
                    Build
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TECHNICAL_CHIPS.map((chip, chipIdx) => (
                    <motion.span
                      key={chip}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: chipIdx * 0.03,
                        ease: APPLE_EASE,
                      }}
                      className="rounded-full border border-[#9E7E3E]/50 bg-[#9E7E3E]/10 px-3.5 py-1.5 text-xs font-medium text-[#8A6D32] transition-colors duration-200 hover:border-[#9E7E3E] hover:bg-[#9E7E3E]/16 hover:text-[#6E5227]"
                    >
                      {chip}
                    </motion.span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: APPLE_EASE }}
            className="h-full"
          >
            <SpotlightCard className="h-full p-6 md:p-8 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#1A1816]">
                    Analytical &amp; Process
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E7E3E]">
                    Think
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ANALYTICAL_CHIPS.map((chip, chipIdx) => (
                    <motion.span
                      key={chip}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: chipIdx * 0.03,
                        ease: APPLE_EASE,
                      }}
                      className="rounded-full border border-[#9E7E3E]/50 bg-[#9E7E3E]/10 px-3.5 py-1.5 text-xs font-medium text-[#8A6D32] transition-colors duration-200 hover:border-[#9E7E3E] hover:bg-[#9E7E3E]/16 hover:text-[#6E5227]"
                    >
                      {chip}
                    </motion.span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Interactive Hover Index: DAFTAR ISI */}
        <div className="space-y-6 pt-4">
          <div className="flex scroll-mt-24 items-end justify-between border-b border-[#D2D2D7]/80 pb-4 pt-20">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7E3E]">
              Daftar Isi
            </p>
            <p className="text-xs text-[#6E6E73]">
              Arahkan kursor untuk menyorot · klik untuk melompat
            </p>
          </div>

          <div ref={tocRef} className="relative pl-6 md:pl-8">
            {/* Scroll-linked Vertical Progress Bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-0 w-[1.5px] bg-[#D2D2D7]/80"
            >
              <motion.div
                style={{
                  scaleY: shouldReduceMotion ? 1 : tocScaleY,
                  transformOrigin: "top",
                }}
                className="h-full w-full bg-[#9E7E3E]"
              />
            </div>

            <ul
              className="divide-y divide-[#D2D2D7]/80"
              onMouseMove={handleTocMouseMove}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {TOC_ITEMS.map((item, idx) => {
                const isActive = hoveredIndex === idx;
                const isCurrent = activeTocNum === item.num;
                const isDimmed = hoveredIndex !== null && !isActive;

                return (
                  <motion.li
                    key={item.num}
                    initial={
                      shouldReduceMotion
                        ? false
                        : {
                            opacity: 0,
                            y: 12,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.03,
                      ease: APPLE_EASE,
                    }}
                  >
                    <motion.a
                      href={item.href}
                      aria-current={isCurrent ? "location" : undefined}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onFocus={() => setHoveredIndex(idx)}
                      onBlur={() => setHoveredIndex(null)}
                      animate={{
                        opacity: isDimmed ? 0.35 : 1,
                        x: shouldReduceMotion ? 0 : isActive ? 10 : 0,
                      }}
                      transition={{ duration: 0.25, ease: APPLE_EASE }}
                      className="group relative flex items-center justify-between gap-4 py-5"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`w-7 shrink-0 text-right font-mono text-xs tabular-nums transition-colors duration-200 ${
                            isCurrent ? "text-[#8A6D32]" : "text-[#9E7E3E]/70"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`font-display text-xl transition-colors duration-200 md:text-2xl font-medium tracking-[-0.02em] ${
                            isCurrent ? "text-[#1A1816]" : "text-[#1D1D1F]"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 text-xs uppercase tracking-[0.16em] transition-colors duration-200 ${
                          isCurrent ? "text-[#8A6D32]" : "text-[#6E6E73]"
                        }`}
                      >
                        {item.tag}
                      </span>

                      {/* Extending Champagne Underline */}
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        transition={{ duration: 0.28, ease: APPLE_EASE }}
                        style={{ transformOrigin: "left" }}
                        className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full bg-[#9E7E3E]"
                      />
                    </motion.a>
                  </motion.li>
                );
              })}
            </ul>

            {/* Cursor-following preview thumbnail for case study rows */}
            {!shouldReduceMotion ? (
              <AnimatePresence>
                {activePreviewItem && activePreviewItem.previewImage ? (
                  <motion.div
                    key={activePreviewItem.num}
                    aria-hidden="true"
                    style={{ x: previewX, y: previewY }}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.18, ease: APPLE_EASE }}
                    className="pointer-events-none fixed left-0 top-0 z-40 hidden w-56 overflow-hidden rounded-xl border border-[#9E7E3E]/40 bg-[#EFE8D8] shadow-2xl md:block"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={activePreviewItem.previewImage}
                        alt=""
                        fill
                        sizes="224px"
                        className="object-cover"
                      />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
