/**** Tailwind Configuration for SkillBridge ****/
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        indigo: { 
          600: "#4f46e5", 
          700: "#4338ca",
          900: "#312e81"
        },
        teal: { 
          300: "#5eead4",
          400: "#2dd4bf" 
        },
        purple: {
          900: "#581c87"
        },
      },
      boxShadow: {
        soft: "0 10px 25px -5px rgba(0,0,0,0.4)",
      },
    },
  },
  plugins: [],
};
