import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#FDF8F5',
        card: '#FFF9F5',
        accent: '#E8D5C4',
        'accent-2': '#D4BBA5',
        primary: '#C4A88A',
        foreground: '#4A3F3A',
        muted: '#8B7A6E',
        border: '#EDE0D8',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      borderRadius: {
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(212, 187, 165, 0.12)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
