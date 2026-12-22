/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#000000',
        cyan: {
          brand: '#66FCF1',
        },
        canvas: '#FFFFFF',
      },
      fontFamily: {
        display: ['Ubuntu', 'Roboto', '"Times New Roman"', 'serif'],
        sans: ['Roboto', 'Ubuntu', '"Times New Roman"', 'serif'],
        serif: ['"Times New Roman"', 'serif'],
      },
      borderRadius: {
        DEFAULT: '4px',
        brand: '4px',
      },
      spacing: {
        // Explicit 4px-based spacing reference tokens
        18: '4.5rem',
        22: '5.5rem',
        30: '7.5rem',
      },
      fontSize: {
        caption: ['0.875rem', { lineHeight: '1.5' }], // 14px
        secondary: ['1rem', { lineHeight: '1.6' }], // 16px
        'body-ref': ['2.25rem', { lineHeight: '1.3' }], // 36px design reference
        subheading: ['2.625rem', { lineHeight: '1.2' }], // 42px
        'section-heading': ['3.125rem', { lineHeight: '1.12' }], // 50px
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
