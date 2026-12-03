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
          DEFAULT: "#5eead4", // subtle icy cyan/teal
          blue: "#38bdf8",   // icy sky blue
          violet: "#a78bfa", // subtle violet
          silver: "#e2e8f0", // platinum silver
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
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          '"SF Mono"',
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.025em",
        widest: "0.2em",
        ultra: "0.3em",
      },
      boxShadow: {
        "glow-subtle": "0 0 50px -10px rgba(56, 189, 248, 0.12)",
        "glow-violet": "0 0 50px -10px rgba(167, 139, 250, 0.12)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "float": "float 8s ease-in-out infinite",
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
