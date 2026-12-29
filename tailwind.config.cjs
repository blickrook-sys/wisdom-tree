/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        // Light theme (default)
        bg: '#F3EFE6',
        'bg-elevated': '#FAF8F3',
        text: '#1D211E',
        'text-muted': '#666B64',
        'accent-sage': '#3A5A4A',
        'accent-sage-light': '#E3E9E1',
        'accent-amber': '#B36B2B',
        'accent-amber-light': '#F1E5D7',
        border: '#CFCABD',
        focus: '#315D48',
        danger: '#B85C5C',
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
      },
      transitionDuration: {
        DEFAULT: '360ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}