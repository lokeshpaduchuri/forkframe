/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
        brandbg: 'rgb(var(--color-background) / <alpha-value>)',
        brandtext: 'rgb(var(--color-text) / <alpha-value>)'
      }
    }
  },
  plugins: []
};
