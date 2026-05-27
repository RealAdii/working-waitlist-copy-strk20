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
        "strk-bg": "#0d0d0d",
        "strk-card": "#1a1a1a",
        "strk-text": "#fafafa",
        "strk-muted": "#888",
        "strk-muted2": "#616161",
        "strk-border": "#262626",
        "strk-dark": "#111",
        "strk-orange": "#fa4300",
        "strk-orange-dark": "#c53400",
        "strk-orange-light": "#ff8b61",
      },
      fontFamily: {
        unison: ['"Unison Pro Bold"', "sans-serif"],
        montreal: ['"PP Neue Montreal Regular"', "sans-serif"],
        "montreal-book": ['"PP Neue Montreal Book"', "sans-serif"],
        "montreal-medium": ['"PP Neue Montreal Medium"', "sans-serif"],
        "montreal-bold": ['"PP Neue Montreal Bold"', "sans-serif"],
        mono: ['"GT America Mono Trial Rg"', "monospace"],
        "mono-bold": ['"GT America Mono Trial Bd"', "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
        "marquee-slow": "marquee 60s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
