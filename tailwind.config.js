/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        "Karantina": ["Karantina", "sans-serif"],
        "Kay-Pho-Du": ["Kay Pho Du", "serif"]
      },
      backgroundColor: {
        "main": "#FF4422",
        "primary": "#FF4422",
        "secondary": "#FDFDFD",
        "accent": "#C8ED00"
      },
      textColor: {
        "main-color": "#FDFDFD",
        "second-color": "#FDFDFD",
        "accent-color": "#C8ED00",
      },
      borderColor: {
        "primary": "#FF4422",
        "accent": "#C8ED00"
      }
    },
  },
  plugins: [],
}

