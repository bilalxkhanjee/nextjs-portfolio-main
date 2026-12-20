/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Taken from the Zynter Soft logo bolt (light top -> deep bottom)
        brand: {
          50: "#EEF7F6",
          100: "#D6ECE9",
          200: "#B0DAD5",
          300: "#85BCB7",
          400: "#58AFA9",
          500: "#178C86",
          600: "#00807B",
          700: "#067775",
          800: "#024C4B",
          900: "#013332",
          950: "#011D1C",
        },
        ink: "#0B1413",
        paper: "#F3F6F5",
      },
      fontFamily: {
        sans: ['"Inter Tight Variable"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      backgroundImage: {
        bolt: "linear-gradient(135deg, #85BCB7 0%, #178C86 38%, #00807B 62%, #024C4B 100%)",
      },
    },
  },
  plugins: [],
};
