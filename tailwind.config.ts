import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-light": "var(--bg-light)",
        "surface-light": "var(--surface-light)",
        "ink-light": "var(--ink-light)",
        "muted-light": "var(--muted-light)",
        "border-light": "var(--border-light)",
        "bg-dark": "var(--bg-dark)",
        "surface-dark": "var(--surface-dark)",
        "ink-dark": "var(--ink-dark)",
        "muted-dark": "var(--muted-dark)",
        "border-dark": "var(--border-dark)",
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        "accent-soft": "var(--accent-soft)",
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta-sans)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      opacity: {
        12: "0.12",
        35: "0.35",
      },
    },
  },
  plugins: [],
};

export default config;
