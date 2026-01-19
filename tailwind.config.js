/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#d1fae5",
        "accent": "#4c9a66",
        "background-light": "#fcfbf7",
        "background-dark": "#102216",
        "sage": {
          "50": "#f0fdf4",
          "100": "#dcfce7",
          "200": "#bbf7d0",
          "300": "#86efac",
          "400": "#4ade80",
          "500": "#4c9a66",
          "600": "#3d7a52",
          "700": "#2f5e3f",
          "800": "#234531",
          "900": "#1a3325"
        },
        "rose": {
          "50": "#fef2f2",
          "100": "#fde6e4",
          "200": "#faccca",
          "300": "#f5a9a4",
          "400": "#e2a9a2",
          "500": "#c98680",
          "600": "#a56d67",
          "700": "#85574f",
          "800": "#654440",
          "900": "#4a3633"
        },
        "cream": "#fdfaf4",
        "amber": {
          "50": "#fffbeb",
          "100": "#fef3c7",
          "200": "#fde68a",
          "300": "#fcd34d",
          "400": "#f0ab4f",
          "500": "#d97706",
          "600": "#b45309"
        },
        "forest": {
          "50": "#f0fdf4",
          "100": "#dcfce7",
          "200": "#a7f3d0",
          "300": "#6ee7b7",
          "400": "#34d399",
          "500": "#10b981",
          "600": "#059669",
          "700": "#047857",
          "800": "#065f46",
          "900": "#064e3b"
        }
      },
      fontFamily: {
        "display": ["Playfair Display", "Noto Serif JP", "serif"],
        "sans": ["Spectral", "Noto Serif JP", "serif"],
        "mincho": ["Noto Serif JP", "serif"],
        "playfair": ["Playfair Display", "serif"],
        "spectral": ["Spectral", "serif"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem"
      },
      screens: {
        'xs': '480px',
      }
    },
  },
  plugins: [],
}

