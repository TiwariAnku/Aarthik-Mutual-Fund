import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: {
            DEFAULT: "#0A2540", // Deep finance navy
            light: "#113354",
            dark: "#051321"
          },
          blue: {
            DEFAULT: "#1A56A6", // Core logo brand blue
            hover: "#134280",
            surface: "rgba(26, 86, 166, 0.06)"
          },
          green: {
            DEFAULT: "#72B13B", // Accent logo asset green
            hover: "#5C912E",
            surface: "rgba(114, 177, 59, 0.1)"
          }
        }
      },
      boxShadow: {
        premium: "0 4px 30px rgba(0, 0, 0, 0.03)",
        glow: "0 0 20px rgba(114, 177, 59, 0.15)",
      }
    }
  },
  plugins: []
};
export default config;