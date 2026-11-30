/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        paper: "#ffffff",
        panel: "#f7f7f7",
        night: "#070707",
        line: "#e5e5e5",
        coral: "#e5533d",
        muted: "#767676",
        // decorative only (never text)
        "soft-muted": "#8a8a8a",
      },
      fontFamily: {
        sans: ["Manrope", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.06em",
        wide2: "0.12em",
      },
      maxWidth: {
        site: "1440px",
        copy: "800px",
        statement: "1100px",
      },
      transitionDuration: {
        250: "250ms",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        slideUp: {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        toastIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        fadeIn: "fadeIn 250ms ease",
        fadeUp: "fadeUp 500ms ease both",
        slideIn: "slideIn 250ms ease",
        slideUp: "slideUp 250ms ease",
        toastIn: "toastIn 200ms ease",
      },
    },
  },
  plugins: [],
};
