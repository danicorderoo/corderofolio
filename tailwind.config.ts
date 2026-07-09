import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // "Memphis at night": base ciruela cálida + acentos saturados que chocan
        ink: "#161016",
        cream: {
          DEFAULT: "#F7EFE0",
          dim: "#C9BCAC",
        },
        bg: {
          DEFAULT: "#221A22",
          soft: "#2C222C",
          card: "#362A34",
        },
        accent: {
          pink: "#FF4FA3",
          yellow: "#FFD23F",
          teal: "#3DDAD7",
          orange: "#FF8552",
          purple: "#9B5DE5",
        },
      },
      boxShadow: {
        "hard-sm": "3px 3px 0 0 #161016",
        hard: "6px 6px 0 0 #161016",
        "hard-lg": "10px 10px 0 0 #161016",
        "hard-pink": "6px 6px 0 0 #FF4FA3",
        "hard-yellow": "6px 6px 0 0 #FFD23F",
        "hard-teal": "6px 6px 0 0 #3DDAD7",
        "hard-orange": "6px 6px 0 0 #FF8552",
        "hard-purple": "6px 6px 0 0 #9B5DE5",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        // semitono: usar con bg-[size:18px_18px] (o 14px para overlays densos)
        "memphis-dots":
          "radial-gradient(circle, rgba(247,239,224,0.16) 1.5px, transparent 1.6px)",
        "diag-lines":
          "repeating-linear-gradient(45deg, rgba(247,239,224,0.06) 0 2px, transparent 2px 10px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 24s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        wiggle: "wiggle 4s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
