import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F14",
        green: {
          900: "#004D26", // dark sections, primary buttons
          800: "#00602F", // primary button hover
          700: "#006C35", // icons, links, highlighted words on light bg
          600: "#00502A", // link hover
        },
        mint: { DEFAULT: "#A8E6BF", hover: "#C2F0D3" },
        "text-on-dark": "#D7EBDF",
        muted: { DEFAULT: "#3A4D41", 2: "#4B5E52" },
        border: "#DCE6DF",
        divider: "#E8EFEA",
        tint: "#F3F7F4",
        placeholder: { DEFAULT: "#E6EFE9", dark: "#0B5E33" },
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
