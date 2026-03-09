import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0A0A0F",
        obsidian: "#12111A",
        aureate: "#C9A96E",
        silk: "#F5EFE6",
        mist: "#8C8499",
        "violet-dim": "#2E1F4A",
        shimmer: "#E8D5A3",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        jost: ["var(--font-jost)", "sans-serif"],
        cinzel: ["var(--font-cinzel)", "serif"],
      },
      animation: {
        "blob-pulse": "blobPulse 6s ease-in-out infinite",
        "float-up": "floatUp 3s ease-in-out infinite",
        "shimmer-sweep": "shimmerSweep 2.5s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.7s ease forwards",
        "ring-expand": "ringExpand 3s ease-in-out infinite",
      },
      keyframes: {
        blobPulse: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)", opacity: "0.6" },
          "33%": { transform: "translate(40px, -30px) scale(1.1)", opacity: "0.8" },
          "66%": { transform: "translate(-30px, 20px) scale(0.95)", opacity: "0.5" },
        },
        floatUp: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmerSweep: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        ringExpand: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
