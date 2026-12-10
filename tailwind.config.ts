import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#08090b",
        surface: "#0f1115",
        "surface-light": "#171920",
        border: "rgba(255, 255, 255, 0.08)",
        "border-highlight": "rgba(255, 255, 255, 0.18)",
        accent: {
          DEFAULT: "#5eead4",
          blue: "#38bdf8",
          violet: "#a78bfa",
          silver: "#e2e8f0",
        },
        charcoal: {
          900: "#050608",
          800: "#0b0c10",
          700: "#13141c",
          600: "#1e202c",
          500: "#2a2d3e",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "var(--font-mono)",
          '"SF Mono"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        tighter: "-0.045em",
        tight: "-0.025em",
        widest: "0.18em",
        ultra: "0.28em",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        "glow-subtle": "0 0 40px -12px rgba(56, 189, 248, 0.16)",
        "glow-accent": "0 0 36px -10px rgba(94, 234, 212, 0.24)",
        "glow-violet": "0 0 40px -12px rgba(167, 139, 250, 0.16)",
        glass: "0 12px 36px -8px rgba(0, 0, 0, 0.55)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
