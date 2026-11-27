import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#080D17",
          secondary: "#0D1625",
          card: "#101D30",
        },
        accent: {
          primary: "#39BDF5",
          secondary: "#75DDFF",
        },
        text: {
          main: "#EDF5FF",
          muted: "#93A4BA",
        },
      },
      borderColor: {
        subtle: "rgba(151,183,220,0.13)",
        hover: "rgba(57,189,245,0.38)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
        arabic: [
          "var(--font-arabic)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
      },
      keyframes: {
        "scroll-dot": {
          "0%, 100%": { transform: "translateY(0)", opacity: "1" },
          "50%": { transform: "translateY(12px)", opacity: "0.3" },
        },
      },
      animation: {
        "scroll-dot": "scroll-dot 1.9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
