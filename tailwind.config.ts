import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // SBI-inspired professional banking palette
        sbi: {
          navy: "#0b1f57",
          blue: "#1b3a8f",
          royal: "#2451b8",
          sky: "#3d7ee8",
          accent: "#00b9c6", // teal accent for "digital / YONO"
          gold: "#f2a900",
          ink: "#0a0f1f",
        },
        surface: {
          base: "#f6f8fc",
          card: "#ffffff",
          muted: "#eef2f9",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(11, 31, 87, 0.08), 0 8px 30px -6px rgba(11, 31, 87, 0.10)",
        glow: "0 0 0 1px rgba(0,185,198,0.25), 0 12px 40px -8px rgba(0,185,198,0.35)",
        card: "0 1px 3px rgba(16,24,40,0.06), 0 12px 28px -10px rgba(16,24,40,0.16)",
      },
      keyframes: {
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.8s infinite",
        "pulse-ring": "pulse-ring 1.6s cubic-bezier(0.4,0,0.6,1) infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(11,31,87,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,31,87,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
