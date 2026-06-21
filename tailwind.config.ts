import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Lime-green primary (brand) + near-black ink, per brand guidelines.
        brand: {
          DEFAULT: "#ccdf7d",
          dark: "#b8cc63",
          mint: "#f3f8e2",
          tint: "#e6efbf",
        },
        ink: {
          DEFAULT: "#231f20",
          dark: "#15110f",
          light: "#3a3536",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-arabic)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(15,107,95,0.06), 0 6px 24px rgba(15,107,95,0.06)",
        soft: "0 2px 12px rgba(0,0,0,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
