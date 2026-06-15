import type { Config } from "tailwindcss";

/**
 * Design tokens for MediCare Plus.
 * Direction: calm, clinical but warm. Deep teal as the trust colour,
 * a soft mint surface, and a warm coral reserved for the single most
 * important action on a screen (booking an appointment).
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B2027", // primary text
        teal: {
          DEFAULT: "#0F766E",
          dark: "#115E59",
          soft: "#E6F4F1", // mint surface
        },
        coral: {
          DEFAULT: "#F26B5E", // reserved for primary CTAs
          dark: "#E0554A",
        },
        sand: "#F7FAF9", // page background
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,32,39,0.04), 0 8px 24px -12px rgba(11,32,39,0.12)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
