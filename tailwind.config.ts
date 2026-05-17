import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ira: {
          cream: "#FAF6F1",
          beige: "#E8DDD0",
          "warm-tan": "#C4A882",
          blush: "#E8C4B8",
          deep: "#2C1810",
          white: "#FEFEFE",
          sage: "#A8B89C",
        }
      },
      fontFamily: {
        display: ["var(--font-cormorant)"],
        heading: ["var(--font-playfair)"],
        sans: ["var(--font-dmsans)"],
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
