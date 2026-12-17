/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123C35',
          50: '#EEF5F3',
          100: '#D4E6E2',
          700: '#164A41',
          800: '#0F332D',
          900: '#0B2621',
        },
        ivory: {
          DEFAULT: '#F6F4EE',
          100: '#ECE8DD',
          200: '#DFD9C9',
        },
        gold: {
          DEFAULT: '#C59B63',
          50: '#FAF5EE',
          100: '#F2E5D3',
          400: '#D1AD7B',
          500: '#C59B63',
          600: '#A9804A',
        },
        charcoal: {
          DEFAULT: '#202A26',
          muted: '#4A5751',
          subtle: '#68756F',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(18, 60, 53, 0.12)',
        card: '0 8px 28px -12px rgba(18, 60, 53, 0.08)',
        gold: '0 10px 24px -8px rgba(197, 155, 99, 0.38)',
      },
    },
  },
  plugins: [],
};
