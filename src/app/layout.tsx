import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lion Tan — Full-Stack & Creative Frontend Engineer",
  description:
    "Portfolio of Lion Tan, crafted with Melayu Champagne restraint and scroll-linked editorial motion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="font-sans text-[16px] leading-relaxed bg-[var(--bg-light)] text-[var(--ink-light)] antialiased selection:bg-[#9E7E3E]/25 selection:text-[#1D1D1F]">
        {children}
      </body>
    </html>
  );
}
