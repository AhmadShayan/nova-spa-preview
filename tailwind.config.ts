import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: { 300: "#fda4af", 400: "#fb7185", 500: "#f43f5e", 600: "#e11d48", 700: "#be123c" },
        dark: "#0a0a0a", charcoal: "#141414", smoke: "#1e1e1e", chalk: "#f5f5f5",
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      animation: { "fire-glow": "fireGlow 3s ease-in-out infinite" },
      keyframes: { fireGlow: { "0%, 100%": { boxShadow: "0 0 40px #f43f5e4d" }, "50%": { boxShadow: "0 0 80px #f43f5e99" } } },
    },
  },
  plugins: [],
};
export default config;