import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nilai tema ada di app/tema.css
        canvas: {
          base: "rgb(var(--base) / <alpha-value>)",
          raised: "rgb(var(--raised) / <alpha-value>)",
          overlay: "rgb(var(--overlay) / <alpha-value>)",
        },
        line: {
          subtle: "rgb(var(--line-subtle) / <alpha-value>)",
          DEFAULT: "rgb(var(--line) / <alpha-value>)",
        },
        ink: {
          primary: "rgb(var(--ink) / <alpha-value>)",
          secondary: "rgb(var(--ink-2) / <alpha-value>)",
          muted: "rgb(var(--ink-3) / <alpha-value>)",
          faint: "rgb(var(--ink-4) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          hover: "rgb(var(--accent-hover) / <alpha-value>)",
          on: "rgb(var(--on-accent) / <alpha-value>)",
          soft: "rgb(var(--accent) / 0.20)",
        },
        danger: {
          DEFAULT: "rgb(var(--danger) / <alpha-value>)",
          hover: "rgb(var(--danger-hover) / <alpha-value>)",
          on: "rgb(var(--on-danger) / <alpha-value>)",
          teks: "rgb(var(--danger-teks) / <alpha-value>)",
          soft: "rgb(var(--danger) / 0.16)",
        },
        success: {
          DEFAULT: "rgb(var(--success) / <alpha-value>)",
          soft: "rgb(var(--success) / 0.16)",
        },
        paper: {
          a4: "#FAF9F5",
          ink: "#141416",
          soft: "#55554F",
          line: "#D9D6CB",
          accent: "#92400E",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        legal: ["'Times New Roman'", "Times", "serif"],
      },
      fontSize: {
        caption: ["13px", { lineHeight: "1.5" }],
        btn: ["15px", { lineHeight: "1.45" }],
        "display-sm": ["36px", { lineHeight: "1.14", letterSpacing: "-0.015em" }],
        "display-md": ["42px", { lineHeight: "1.12", letterSpacing: "-0.015em" }],
        "display-lg": ["56px", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(40px, 6vw, 84px)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
      },
      borderRadius: {
        sm: "3px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      maxWidth: {
        reading: "720px",
        stage: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
