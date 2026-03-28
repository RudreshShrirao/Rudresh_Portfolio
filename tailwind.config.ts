import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f6f8",
          100: "#e2e8f0",
          200: "#cbd5e1",
          300: "#94a3b8",
          400: "#64748b",
          500: "#475569",
          600: "#334155",
          700: "#1e293b",
          800: "#121a24",
          900: "#0a0f14",
        },
        accent: {
          DEFAULT: "#a78bfa",
          dim: "#7c3aed",
          glow: "#c4b5fd",
        },
        brand: {
          purple: "#8b5cf6",
          violet: "#7c3aed",
          teal: "#2dd4bf",
          orange: "#fb923c",
        },
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(10,15,20,0.3), #0a0f14), radial-gradient(ellipse 80% 50% at 50% -20%, rgba(139,92,246,0.12), transparent)",
        "hero-mesh":
          "radial-gradient(ellipse 100% 80% at 70% 0%, rgba(139,92,246,0.35), transparent 55%), radial-gradient(ellipse 80% 60% at 10% 90%, rgba(45,212,191,0.12), transparent 50%), linear-gradient(180deg, #050508 0%, #0c0a14 40%, #080510 100%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        float: "float 5s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "gradient-shift": "gradient-shift 7s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
