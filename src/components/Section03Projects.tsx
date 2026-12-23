"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import TypewriterOnScroll from "@/components/TypewriterOnScroll";
import LightboxModal, { type LightboxItem } from "@/components/LightboxModal";
import SpotlightCard from "@/components/SpotlightCard";

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface CaseStudy {
  sectionId: string;
  sectionNum: string;
  code: string;
  title: string;
  category: string;
  stack: string[];
  badge: string;
  highlight?: string;
  image: string;
  imageAlt: string;
  situation: ReactNode;
  task: ReactNode;
  action: ReactNode;
  result: ReactNode;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    sectionId: "section-03",
    sectionNum: "03",
    code: "PB-1",
    title: "ClassOS Family Smart TV",
    category: "EdTech · Smart TV Interface",
    stack: ["Svelte 5", "TypeScript", "Tailwind CSS"],
    badge: "Repositori Internal / Magang",
    image: "/images/classos-beranda.png",
    imageAlt: "Antarmuka beranda ClassOS Family Smart TV",
    situation: (
      <>
        Platform pembelajaran keluarga di perangkat Smart TV membutuhkan navigasi
        yang ramah <em>remote control</em> dan tetap ringan pada{" "}
        <em>hardware</em> terbatas.
      </>
    ),
    task:
      "Merancang dan mengimplementasikan tampilan beranda serta komponen interaktif ClassOS Family yang konsisten dan mudah dibaca dari jarak ruang tamu.",
    action: (
      <>
        Membangun arsitektur <em>UI</em> modular menggunakan Svelte 5,
        TypeScript ketat, dan Tailwind CSS dengan hierarki fokus{" "}
        <em>D-pad</em> yang jelas.
      </>
    ),
    result:
      "Antarmuka beranda siap digunakan dalam lingkup magang internal dengan alur navigasi layar TV yang lebih terstruktur dan responsif.",
  },
  {
    sectionId: "section-04",
    sectionNum: "04",
    code: "PB-2",
    title: "Klasifikasi & Disposisi Pengaduan Denpasar",
    category: "Civic Tech · ML / NLP",
    stack: ["FastAPI", "Python", "MongoDB", "ML"],
    badge: "Riset & Analitik Sistem",
    highlight: "304 aduan · 71 urgensi tinggi · 100 selesai · 15,8 jam",
    image: "/images/pengaduan-ui.png",
    imageAlt: "Dashboard Klasifikasi dan Disposisi Pengaduan Denpasar",
    situation:
      "Volume laporan masyarakat yang masuk ke kanal pengaduan kota perlu dipilah cepat agar kasus berprioritas tinggi tidak tertunda.",
    task:
      "Menyusun alur klasifikasi otomatis dan disposisi tiket berbasis urgensi lengkap dengan ringkasan metrik operasional.",
    action: (
      <>
        Mengembangkan <em>backend</em> FastAPI dan MongoDB terintegrasi{" "}
        <em>pipeline</em> ML Python untuk mengelompokkan kategori aduan dan
        memantau status penyelesaian.
      </>
    ),
    result:
      "Mengolah 304 aduan dengan identifikasi 71 kasus urgensi tinggi, 100 tiket selesai, dan rata-rata waktu respons 15,8 jam.",
  },
  {
    sectionId: "section-05",
    sectionNum: "05",
    code: "CB-1",
    title: "Vault",
    category: "Personal Finance · Full-Stack",
    stack: ["Next.js", "Supabase"],
    badge: "Proyek Pilihan",
    highlight: "Manajemen keuangan pribadi & ekspor CSV",
    image: "/images/vault-ui.png",
    imageAlt: "Antarmuka aplikasi keuangan pribadi Vault",
    situation:
      "Catatan pemasukan dan pengeluaran harian yang tersebar menyulitkan evaluasi arus kas bulanan secara akurat.",
    task: (
      <>
        Membangun aplikasi web pencatatan keuangan pribadi yang sederhana, aman,
        dan mendukung pengolahan data lanjutan di <em>spreadsheet</em>.
      </>
    ),
    action: (
      <>
        Mengimplementasikan Next.js dan Supabase untuk autentikasi, penyimpanan
        transaksi <em>real-time</em>, filter periode, serta fitur ekspor CSV
        sekali klik.
      </>
    ),
    result: (
      <>
        Seluruh histori transaksi terpusat dalam satu <em>dashboard</em> ringan
        dengan format ekspor CSV yang rapi untuk analisis lanjutan.
      </>
    ),
  },
  {
    sectionId: "section-06",
    sectionNum: "06",
    code: "CB-2",
    title: "Hidden Gems Factory Bali",
    category: "Travel Discovery · Interactive UI",
    stack: ["TanStack", "Framer Motion"],
    badge: "Proyek Pilihan",
    highlight: "Eksplorasi itinerary & kurasi destinasi Bali",
    image: "/images/hiddengems-ui.jpeg",
    imageAlt: "Tampilan antarmuka Hidden Gems Factory Bali",
    situation:
      "Wisatawan sering kewalahan menyusun rute ke tempat tersembunyi di Bali dari terlalu banyak referensi yang terpisah.",
    task: (
      <>
        Menghadirkan pengalaman eksplorasi destinasi dan penyusunan{" "}
        <em>itinerary</em> yang intuitif, cepat, dan menyenangkan untuk
        dijelajahi.
      </>
    ),
    action: (
      <>
        Memanfaatkan TanStack untuk manajemen <em>state/routing</em> data
        destinasi serta Framer Motion untuk transisi kartu dan umpan balik
        interaksi yang halus.
      </>
    ),
    result:
      "Pengguna dapat menelusuri kurasi destinasi Bali dan menyusun rencana perjalanan dengan alur visual yang ringkas.",
  },
];

interface CaseStudyBlockProps {
  study: CaseStudy;
  index: number;
  total: number;
  sectionProgress: MotionValue<number>;
  shouldReduceMotion: boolean;
  onOpenLightbox: (item: LightboxItem) => void;
}

function CaseStudyBlock({
  study,
  index,
  total,
  sectionProgress,
  shouldReduceMotion,
  onOpenLightbox,
}: CaseStudyBlockProps) {
  const blockRef = useRef<HTMLDivElement | null>(null);
  const isReversed = index % 2 === 1;
  const hasConnector = index < total - 1;

  const { scrollYProgress } = useScroll({
    target: blockRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.98]);
  const contentY = useTransform(scrollYProgress, [0, 0.45], [20, 0]);

  const connectorCount = Math.max(total - 1, 1);
  const segStart = index / connectorCount;
  const segEnd = (index + 1) / connectorCount;
  const pathLength = useTransform(sectionProgress, [segStart, segEnd], [0, 1]);

  const starRows = [
    { key: "Situation", value: study.situation, isResult: false },
    { key: "Task", value: study.task, isResult: false },
    { key: "Action", value: study.action, isResult: false },
    { key: "Result", value: study.result, isResult: true },
  ];

  return (
    <div ref={blockRef} id={study.sectionId} className="scroll-mt-24">
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Preview Card */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: imageY, scale: imageScale, willChange: "transform" }
          }
          className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <motion.button
            type="button"
            data-cursor="view"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.18, ease: APPLE_EASE }}
            onClick={() =>
              onOpenLightbox({
                src: study.image,
                alt: study.imageAlt,
                title: `${study.code} · ${study.title}`,
                caption: study.stack.join(" · "),
              })
            }
            className="group relative block w-full overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--surface-light)] shadow-sm transition-all duration-300 hover:border-[#9E7E3E] hover:shadow-lg text-left"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECECEE]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border-light)] bg-[var(--surface-light)]">
              <span className="text-xs font-medium text-[var(--muted-light)]">
                {study.badge}
              </span>
              <span className="text-xs font-medium text-[#9E7E3E]">
                Perbesar ↗
              </span>
            </div>
          </motion.button>
        </motion.div>

        {/* STAR Content */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { y: contentY, willChange: "transform" }
          }
          className={`lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono text-xs font-semibold text-[#9E7E3E]">
              {study.sectionNum} · {study.code}
            </span>
            <span className="text-xs text-[var(--muted-light)]">
              {study.category}
            </span>
          </div>

          <TypewriterOnScroll
            text={study.title}
            speedMs={12}
            className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-[var(--ink-light)]"
          />

          {study.highlight ? (
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.03, ease: APPLE_EASE }}
              className="mb-4 inline-flex items-center rounded-full bg-[#F4EFE3] border border-[#9E7E3E]/30 px-3.5 py-1 text-xs font-medium text-[#8A6D32]"
            >
              {study.highlight}
            </motion.p>
          ) : null}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {study.stack.map((tech, techIdx) => (
              <motion.span
                key={tech}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: techIdx * 0.03,
                  ease: APPLE_EASE,
                }}
                className="rounded-full border border-[#9E7E3E]/50 bg-[#9E7E3E]/10 px-3 py-1 text-xs font-medium text-[#8A6D32] transition-colors duration-200 hover:border-[#9E7E3E] hover:bg-[#9E7E3E]/16 hover:text-[#6E5227]"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* STAR Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {starRows.map((row, rowIdx) => (
              <motion.div
                key={row.key}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: rowIdx * 0.03,
                  ease: APPLE_EASE,
                }}
                className="h-full"
              >
                <SpotlightCard
                  className={
                    row.isResult
                      ? "h-full rounded-xl border-[#9E7E3E]/40 p-4"
                      : "h-full rounded-xl p-4"
                  }
                >
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7E3E]">
                    {row.key}
                  </dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.8] text-[#1A1816]">
                    {row.value}
                  </dd>
                </SpotlightCard>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </article>

      {/* Scroll-Scrubbed Dashed SVG Connector */}
      {hasConnector ? (
        <div aria-hidden="true" className="hidden md:flex justify-center my-6">
          <svg
            viewBox="0 0 600 84"
            className="h-20 w-full max-w-2xl overflow-visible"
            fill="none"
          >
            <motion.path
              d={
                isReversed
                  ? "M 480 4 C 480 48, 120 36, 120 80"
                  : "M 120 4 C 120 48, 480 36, 480 80"
              }
              stroke="#9E7E3E"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
              pathLength={shouldReduceMotion ? 1 : undefined}
              style={shouldReduceMotion ? undefined : { pathLength }}
            />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

export default function Section03Projects() {
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 45%"],
  });

  return (
    <section
      ref={sectionRef}
      aria-label="Studi Kasus Pilihan"
      className="bg-songket-light relative w-full bg-[var(--bg-light)] text-[var(--ink-light)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24 max-w-2xl">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, delay: 0, ease: APPLE_EASE }}
            className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7E3E]"
          >
            03–06 · Selected Case Studies
          </motion.p>
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, delay: 0.03, ease: APPLE_EASE }}
            className="mt-3 font-display text-3xl md:text-5xl font-semibold tracking-[-0.03em] leading-tight"
          >
            4 Studi Kasus STAR dari 15+ Proyek
          </motion.h2>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, delay: 0.06, ease: APPLE_EASE }}
            className="mt-4 text-base text-[var(--muted-light)] leading-relaxed"
          >
            Ringkasan terstruktur Situation, Task, Action, dan Result. Klik gambar
            pratinjau untuk membuka tampilan penuh.
          </motion.p>
        </div>

        {/* Zigzag Case Studies */}
        <div className="space-y-12 md:space-y-16">
          {CASE_STUDIES.map((study, index) => (
            <CaseStudyBlock
              key={study.sectionId}
              study={study}
              index={index}
              total={CASE_STUDIES.length}
              sectionProgress={sectionProgress}
              shouldReduceMotion={shouldReduceMotion}
              onOpenLightbox={setLightboxItem}
            />
          ))}
        </div>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
