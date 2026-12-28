import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070d19",
        foreground: "#f8fafc",
        card: {
          DEFAULT: "#0d1627",
          foreground: "#f8fafc",
          hover: "#121d33",
          border: "#182640",
          glow: "#1a2c4d",
        },
        navy: {
          950: "#050913",
          900: "#070d19",
          850: "#0a1324",
          800: "#0d1627",
          750: "#101d35",
          700: "#152442",
          600: "#1c325c",
        },
        cyan: {
          glow: "#00e5ff",
          DEFAULT: "#00c8f8",
          dim: "#0284c7",
          dark: "#0369a1",
        },
        crypto: {
          green: "#00e676",
          greenBg: "rgba(0, 230, 118, 0.12)",
          greenBorder: "rgba(0, 230, 118, 0.35)",
          red: "#ff3b69",
          redBg: "rgba(255, 59, 105, 0.12)",
          redBorder: "rgba(255, 59, 105, 0.35)",
          yellow: "#ffb800",
          yellowBg: "rgba(255, 184, 0, 0.12)",
          yellowBorder: "rgba(255, 184, 0, 0.35)",
          blue: "#2979ff",
          blueBg: "rgba(41, 121, 255, 0.14)",
          blueBorder: "rgba(41, 121, 255, 0.4)",
        },
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
        "3xl": "24px",
      },
      boxShadow: {
        glow: "0 0 25px -5px rgba(0, 229, 255, 0.25)",
        "glow-sm": "0 0 12px -2px rgba(0, 229, 255, 0.2)",
        "glow-green": "0 0 20px -3px rgba(0, 230, 118, 0.3)",
        "glow-red": "0 0 20px -3px rgba(255, 59, 105, 0.3)",
        "card-depth": "0 10px 30px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
