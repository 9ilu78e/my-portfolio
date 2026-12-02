/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      xs: "375px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        // Brand
        primary: "#4F5BFF",
        "primary-dark": "#3A44D6",
        secondary: "#8B5CF6",
        accent: "#22D3EE",
        live: "#34D399",
        // Surfaces
        night: "#000000",
        panel: "#0A0A0A",
        mist: "#F4F6FB",
        ink: "#0D1322",
        "neutral-50": "#F9FAFB",
        "neutral-900": "#111827",
      },
      fontFamily: {
        // Hanken Grotesk for reading, Bricolage Grotesque for display
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        // Legacy aliases so older components pick up the new type system
        josefin: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        serif: ["Crimson Text", "serif"],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.1", fontWeight: "700" }],
        h2: ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        h3: ["1.875rem", { lineHeight: "1.3", fontWeight: "600" }],
      },
      animation: {
        gradient: "gradient 15s ease infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
        drift: "drift 22s ease-in-out infinite alternate",
        "drift-slow": "drift 34s ease-in-out infinite alternate-reverse",
      },
      keyframes: {
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(79, 91, 255, 0.22)" },
          "50%": { boxShadow: "0 0 30px rgba(79, 91, 255, 0.38)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "100%": { transform: "translate3d(4%, 6%, 0) scale(1.12)" },
        },
      },
      boxShadow: {
        "elevation-1": "0 2px 8px rgba(0, 0, 0, 0.1)",
        "elevation-2": "0 8px 24px rgba(0, 0, 0, 0.12)",
        "elevation-3": "0 16px 40px rgba(0, 0, 0, 0.15)",
        "glow-primary": "0 0 30px rgba(79, 91, 255, 0.25)",
        "inset-light": "inset 0 1px 2px rgba(255, 255, 255, 0.5)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(7,11,22,0.55)",
      },
      backdropBlur: { xs: "2px" },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
