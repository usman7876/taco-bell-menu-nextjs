// Tailwind CSS v4 is processed through PostCSS (@tailwindcss/postcss).
// Without this file, `@import "tailwindcss"` in app/globals.css was treated
// as plain CSS by the build, so no utility classes were ever generated.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
