/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      // colors: {
      //   primary: "var(--color-primary)",
      //   secondary: "var(--color-secondary)",
      //   accent: "var(--color-accent)",
      //   background: "var(--color-background)",
      //   surface: "var(--color-surface)",
      //   surfaceChild: "var(--color-surface-child)",
      //   button: "var(--color-button)",
      //   buttonHover: "var(--color-hover-button)",
      //   buttonActive: "var(--color-active-button)",
      //   buttonDisabled: "var(--color-disabled-button)",
      //   foreground: "var(--color-foreground)",
      //   muted: "var(--color-muted)",
      //   border: "var(--color-border)",
      //   error: "var(--color-error)",
      //   success: "var(--color-success)",
      //   warning: "var(--color-warning)",
      //   info: "var(--color-info)",
      // },
      // fontFamily: {
      //   arabic: "var(--font-arabic)",
      //   latin: "var(--font-latin)",
      //   amiri: "var(--font-amiri)",
      //   inter: "var(--font-inter)",
      // },
      // animation: {
      //   fadeIn: "fadeIn 0.6s ease-in-out",
      //   slideInLeft: "slideInLeft 0.8s ease-out",
      //   slideInRight: "slideInRight 0.8s ease-out",
      //   slideInUp: "slideInUp 0.8s ease-out",
      //   pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      // },
      // keyframes: {
      //   fadeIn: {
      //     "0%": { opacity: "0" },
      //     "100%": { opacity: "1" },
      //   },
      //   slideInLeft: {
      //     "0%": { opacity: "0", transform: "translateX(-50px)" },
      //     "100%": { opacity: "1", transform: "translateX(0)" },
      //   },
      //   slideInRight: {
      //     "0%": { opacity: "0", transform: "translateX(50px)" },
      //     "100%": { opacity: "1", transform: "translateX(0)" },
      //   },
      //   slideInUp: {
      //     "0%": { opacity: "0", transform: "translateY(50px)" },
      //     "100%": { opacity: "1", transform: "translateY(0)" },
      //   },
      // },
    },
  },
  plugins: [require("tailwindcss-logical")],
};
