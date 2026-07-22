/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#0F172A",
        foreground: "#E2E8F0",
        card: "rgba(30, 41, 59, 0.7)",
        "card-hover": "rgba(51, 65, 85, 0.8)",
        primary: "#06B6D4",
        "primary-glow": "rgba(6, 182, 212, 0.3)",
        secondary: "#8B5CF6",
        accent: "#F97316",
        muted: "rgba(148, 163, 184, 0.1)",
        "muted-foreground": "#94A3B8",
        border: "rgba(148, 163, 184, 0.15)",
        github: "#24292F",
        vercel: "#000000",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(6, 182, 212, 0.2)",
        "glow-lg": "0 0 40px rgba(6, 182, 212, 0.3)",
        card: "0 4px 20px rgba(0, 0, 0, 0.3)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient": "gradient 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        gradient: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
