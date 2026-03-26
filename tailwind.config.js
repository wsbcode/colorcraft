/** @type {import('tailwindcss').Config} */
export default {
   content: ["./index.html", "./src/**/*.{js,jsx}"],
   theme: {
      extend: {
         fontFamily: {
            sans: ["Manrope", "sans-serif"],
            titulo: ["Sora", "sans-serif"],
         },
         keyframes: {
            entrada: {
               "0%": { opacity: "0", transform: "translateY(8px) scale(0.99)" },
               "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
            },
         },
         animation: {
            entrada: "entrada 0.35s ease-out",
         },
      },
   },
   plugins: [],
};
