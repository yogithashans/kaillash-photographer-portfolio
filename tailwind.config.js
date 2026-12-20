/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0c',
        lime: '#c6f36b',
        iris: '#8b7cff',
        // Theme-aware colours, defined for light and dark in index.css
        ...Object.fromEntries(
          ['page', 'panel', 'fg', 'soft', 'muted', 'faint', 'accent', 'onaccent'].map((name) => [
            name,
            `rgb(var(--${name}) / <alpha-value>)`,
          ]),
        ),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
