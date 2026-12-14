import type { Config } from "tailwindcss";

// All colours are CSS variables (see app/globals.css) so light and dark share one token set.
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: c("bg"),
        panel: c("panel"),
        line: c("line"),
        ink: c("ink"),
        dim: c("dim"),
        brand: c("brand"),
        "brand-text": c("brand-text"),
        accent: c("accent"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "IBM Plex Sans", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["var(--font-mono)", "IBM Plex Mono", "ui-monospace", "Consolas", "monospace"],
      },
      // Sharp, architectural corners.
      borderRadius: { sm: "2px", md: "3px", lg: "4px", xl: "4px", "2xl": "6px" },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { rise: "rise .5s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
