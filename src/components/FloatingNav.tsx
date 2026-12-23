"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState, type MouseEvent } from "react";
import MagneticButton from "./MagneticButton";

const sections = [1, 2, 3, 4, 5, 6, 7];

const icons = [
  { label: "Tanjak — Beranda", covers: [1], d: "M3 18h18M5 18 9 7l3 5 6-8 1 14" },
  { label: "Pucuk rebung — Profil", covers: [2], d: "M4 20 12 3l8 17M8 20l4-9 4 9M3 20h18" },
  { label: "Perahu — Karya 03 dan 04", covers: [3, 4], d: "M3 15h18l-3 5H6zM12 3v12M12 4l6 8h-6" },
  { label: "Jembatan Barelang — Karya 05 dan 06", covers: [5, 6], d: "M2 17h20M8 3v18M16 3v18M8 5 3 17M8 5l4 12M16 5l-4 12M16 5l5 12" },
  { label: "Candi bentar — Perjalanan", covers: [7], d: "M10 3v18H3v-4h2v-4h2V8h2V3zM14 3v18h7v-4h-2v-4h-2V8h-2V3z" },
];

const idOf = (n: number) => `section-0${n}`;
const NAV_ROOT_MARGIN = "-25% 0px -55% 0px";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function handleNavClick(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  scrollToSection(id);
}

export default function FloatingNav() {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState(1);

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
        setActive(Number(current.target.id.split("-")[1]));
      },
      { rootMargin: NAV_ROOT_MARGIN, threshold: 0 },
    );
    sections.forEach((n) => {
      const el = document.getElementById(idOf(n));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed left-1/2 top-4 z-50 flex w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-[#141416]/80 px-4 py-2 text-white shadow-lg backdrop-blur-md md:gap-5"
    >
      <a
        href="#section-01"
        onClick={(e) => handleNavClick(e, "section-01")}
        className="font-display font-bold text-[#F6F1E7] transition-colors duration-200 hover:text-[#D4AF37]"
      >
        Lion
      </a>
      <ul className="hidden items-center gap-1 md:flex">
        {sections.map((n) => (
          <li key={n}>
            <MagneticButton
              href={`#${idOf(n)}`}
              onClick={(e) => handleNavClick(e, idOf(n))}
              aria-current={active === n ? "location" : undefined}
              className="block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60"
              innerClassName={`inline-flex h-8 min-w-8 items-center justify-center rounded-full px-2 text-xs tabular-nums transition-colors duration-200 ${
                active === n
                  ? "bg-[#D4AF37]/15 text-[#D4AF37]"
                  : "text-[#B5AEA1] hover:bg-white/5 hover:text-white"
              }`}
            >
              0{n}
            </MagneticButton>
          </li>
        ))}
      </ul>
      <ul className="flex items-center gap-1">
        {icons.map(({ label, covers, d }) => (
          <li key={label}>
            <a
              href={`#${idOf(covers[0])}`}
              onClick={(e) => handleNavClick(e, idOf(covers[0]))}
              aria-label={label}
              title={label}
              className={`grid size-8 place-items-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 ${
                covers.includes(active)
                  ? "bg-[#D4AF37]/15 text-[#D4AF37]"
                  : "text-[#B5AEA1] hover:bg-white/5 hover:text-white"
              }`}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={d} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <MagneticButton
        href="#section-07"
        onClick={(e) => handleNavClick(e, "section-07")}
        className="inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#141416]"
        innerClassName="inline-flex items-center justify-center rounded-full bg-[#D4AF37] px-4 py-1.5 text-sm font-semibold text-[#141416] transition-colors duration-200 hover:bg-[#e0be4f]"
      >
        Kontak
      </MagneticButton>
      <motion.span
        aria-hidden
        className="absolute inset-x-6 bottom-0 h-0.5 origin-left bg-[#D4AF37]"
        style={{ scaleX: scrollYProgress }}
      />
    </nav>
  );
}
