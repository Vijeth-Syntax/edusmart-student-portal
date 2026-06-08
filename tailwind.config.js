// const defaultTheme = require("tailwindcss/defaultTheme");
// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./src/**/*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       keyframes: {
//         slide: {
//           "0%": {
//             transform: "translateY(-30px)",
//             opacity: "0.1",
//           },
//           "70%": {
//             transform: "translateY(10px)",
//           },
//           "100%": {
//             transform: "translateY(0px)",
//             opacity: "1",
//           },
//         },
//         circle: {
//           "50%": {
//             transform: "scale(0.99)",
//             opacity: "0.9",
//             // filter: "blur(0px)",
//           },
//         },
//         fadeIn: {
//           "0%": {
//             opacity: "0.1",
//           },
//           "100%": {
//             opacity: "1",
//           },
//         },
//       },
//       fontFamily: {
//         spectral: ["Spectral SC", ...defaultTheme.fontFamily.serif],
//         sans: ["Inter var", ...defaultTheme.fontFamily.sans],
//       },
//       animation: {
//         slide: "slide 0.2s ease-in-out 1",
//         fadeIn: "fadeIn 1s ease-in-out 1",
//         fadeInFast: "fadeIn 0.5s ease-out 1",
//         circle: "circle 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
//       },
//     },
//   },
//   plugins: [],
// };

const defaultTheme = require("tailwindcss/defaultTheme");
const colors = require("tailwindcss/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // 🎨 CUSTOM GLOBAL COLOR THEME OVERRIDES
      // This swaps out default colors for yours instantly across the app without breaking anything!
      colors: {
        blue: colors.violet, // Everywhere they used blue, it will now be a modern violet
        indigo: colors.purple, // Everywhere they used indigo, it will now be rich purple
        sky: colors.fuchsia, // Everywhere they used sky-blue, it becomes bright fuchsia
        teal: colors.emerald, // Everywhere they used teal, it becomes crisp emerald green
      },
      keyframes: {
        slide: {
          "0%": {
            transform: "translateY(-30px)",
            opacity: "0.1",
          },
          "70%": {
            transform: "translateY(10px)",
          },
          "100%": {
            transform: "translateY(0px)",
            opacity: "1",
          },
        },
        circle: {
          "50%": {
            transform: "scale(0.99)",
            opacity: "0.9",
          },
        },
        fadeIn: {
          "0%": {
            opacity: "0.1",
          },
          "100%": {
            opacity: "1",
          },
        },
      },
      fontFamily: {
        spectral: ["Spectral SC", ...defaultTheme.fontFamily.serif],
        sans: ["Inter var", ...defaultTheme.fontFamily.sans],
      },
      animation: {
        slide: "slide 0.2s ease-in-out 1",
        fadeIn: "fadeIn 1s ease-in-out 1",
        fadeInFast: "fadeIn 0.5s ease-out 1",
        circle: "circle 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
