import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#090D16",
        surface: "#0F1424",
        "surface-2": "#141B30",
        brand: {
          50: "#EEF2FF", 100: "#E0E7FF", 400: "#818CF8",
          500: "#6366F1", 600: "#4F46E5", 700: "#4338CA",
        },
        accent: { 400: "#22D3EE", 500: "#06B6D4" },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        glow: { "0%": { boxShadow: "0 0 20px rgba(99,102,241,0.3)" }, "100%": { boxShadow: "0 0 40px rgba(99,102,241,0.6)" } },
      },
    },
  },
  plugins: [],
};
export default config;
