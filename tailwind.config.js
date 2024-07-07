/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        "custom-inset": "inset 0px 0px 20px 2px rgba(140,0,0,0.8)",
        "custom-outset": "0px 0px 10px 1px rgba(140,0,0,0.8)",
      },
      colors: {
        "custom-shadow": "rgba(140,0,0,0.8)",
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["black", "night"],
  },
};
