import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        night: "#0A0B10", // page background
        charcoal: "#111420", // alternate section background
        surface: "#171B29", // card surfaces
        raised: "#1E2333", // hovered / raised surfaces
        pulse: {
          DEFAULT: "#4DA3FF", // electric blue accent
          deep: "#2E7CF6",
          soft: "#8FC4FF",
        },
        ember: {
          DEFAULT: "#B8434B", // subtle deep red accent
          soft: "#D8646C",
        },
        fog: "#9AA3B5", // secondary text
        snow: "#F4F6FB", // primary text
        mint: "#3DD68C", // success
        amber: "#F5B04C", // warning
        coral: "#F0565C", // error
      },
      borderColor: {
        seam: "rgba(244, 246, 251, 0.10)", // soft transparent white
        "seam-strong": "rgba(244, 246, 251, 0.18)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 32px rgba(77, 163, 255, 0.28)",
        "glow-sm": "0 0 18px rgba(77, 163, 255, 0.22)",
        card: "0 8px 30px rgba(0, 0, 0, 0.35)",
        lift: "0 16px 44px rgba(0, 0, 0, 0.5)",
      },
      maxWidth: {
        wrap: "72rem",
      },
      borderRadius: {
        blob: "42% 58% 55% 45% / 50% 44% 56% 50%",
      },
    },
  },
  plugins: [],
};
export default config;
