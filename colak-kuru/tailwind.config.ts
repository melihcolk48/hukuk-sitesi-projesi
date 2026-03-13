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
        // Primary backgrounds
        "bg-dark": "#0D0F1A",
        "bg-darker": "#0A0C14",
        "bg-light": "#F5F4F0",
        // Text colors
        "text-cream": "#F0EDE6",
        "text-dark": "#1A1A1A",
        // Accent
        "gold": "#B8965A",
        "gold-light": "#D4A96A",
        "gold-border": "rgba(184,150,90,0.4)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display": ["clamp(48px,6vw,72px)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "h1": ["clamp(40px,5vw,64px)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "h2": ["clamp(28px,3.5vw,48px)", { lineHeight: "1.2" }],
        "h3": ["clamp(20px,2.5vw,30px)", { lineHeight: "1.3" }],
        "body": ["17px", { lineHeight: "1.75" }],
        "small": ["15px", { lineHeight: "1.6" }],
        "label": ["12px", { lineHeight: "1.5", letterSpacing: "0.2em" }],
      },
      spacing: {
        "section": "clamp(80px,10vw,140px)",
      },
      maxWidth: {
        "site": "1280px",
      },
      transitionTimingFunction: {
        "ease-gold": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease forwards",
        "bounce-slow": "bounce-slow 2s ease-in-out infinite",
        "fade-in": "fade-in 0.15s ease",
      },
    },
  },
  plugins: [],
};

export default config;
