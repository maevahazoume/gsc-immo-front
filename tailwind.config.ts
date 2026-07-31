import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A2540",
          50: "#E8EEF5",
          100: "#C6D3E4",
          200: "#8FA7C9",
          300: "#5A7BAE",
          400: "#2D4F80",
          500: "#0A2540",
          600: "#081E33",
          700: "#061726",
          800: "#04101A",
          900: "#02080D",
        },
        gold: {
          DEFAULT: "#D4A574",
          50: "#FBF6EF",
          100: "#F5E7D2",
          200: "#EBCFA5",
          300: "#E1B778",
          400: "#D4A574",
          500: "#C48A47",
          600: "#9E6E39",
          700: "#77532B",
          800: "#50371D",
          900: "#291C0E",
        },
        gray: {
          soft: "#F5F7FA",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "shimmer": "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
