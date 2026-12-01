import type { Config } from "tailwindcss";

// Tailwind setup for the BeFi website (src/v2 only). The legacy Lovable site keeps tailwind.config.ts.
export default {
  content: ["./index.v2.html", "./src/v2/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "860px",
      lg: "1100px",
    },
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      colors: {
        ink: "#111a2e",
        body: "#3a4557",
        muted: "#667085",
        line: "#d8dde6",
        paper: "#ffffff",
        mist: "#f3f5f8",
        navy: {
          DEFAULT: "#1d2a5b",
          deep: "#141d42",
        },
        teal: {
          DEFAULT: "#16808f",
          light: "#30a8b8",
        },
      },
      maxWidth: {
        page: "1240px",
      },
    },
  },
  plugins: [],
} satisfies Config;
