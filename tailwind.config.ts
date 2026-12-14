import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#100D10",
        cardinal: "#651D2A",
        bone: "#EAE2D8",
        champagne: "#B99A68",
        signal: "#E8404F",
        jade: "#17665F",
        blush: "#F2C4B8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
