import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm paper backgrounds
        cream: "#FBF7EF",
        sand: "#F4ECDC",
        parchment: "#F1E9D7",
        // Deep navy ink — text, logo, dark sections
        ink: "#21303E",
        navy: {
          DEFAULT: "#2B3D4F",
          deep: "#233240",
          soft: "#33485C",
        },
        // Medium steel-blue panels
        steel: {
          DEFAULT: "#5C8AA8",
          dark: "#4E7A96",
          light: "#7AA3BD",
        },
        // Azure accent / CTAs / links / progress
        azure: {
          DEFAULT: "#3D84BA",
          soft: "#7FB0D6",
          pale: "#C5DBEC",
        },
        // Neutrals on cream
        line: "#E7E0D0",
        muted: "#8C8676",
        clay: "#C98B6B",
        star: "#E6A93C",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        // editorial copy now uses the same modern sans for a cohesive look
        serif: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        soft: "0 2px 14px -4px rgba(33, 48, 62, 0.10)",
        card: "0 18px 50px -24px rgba(33, 48, 62, 0.32)",
        float: "0 30px 70px -30px rgba(33, 48, 62, 0.45)",
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 24px 60px -28px rgba(61,132,186,0.55)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-16px) rotate(1deg)" },
        },
        blink: {
          "0%, 92%, 100%": { transform: "scaleY(1)" },
          "96%": { transform: "scaleY(0.1)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "pin-drop": {
          "0%": { transform: "translateY(-40px)", opacity: "0" },
          "60%": { transform: "translateY(4px)", opacity: "1" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        blink: "blink 5s ease-in-out infinite",
        shimmer: "shimmer 2.2s infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
        "pin-drop": "pin-drop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "spin-slow": "spin-slow 22s linear infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
