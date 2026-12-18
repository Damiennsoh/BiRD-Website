import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        birds: {
          green: '#2D6A4F',
          'green-dark': '#1B4332',
          'green-light': '#52B788',
          gold: '#D4A017',
          amber: '#E08A2E',
          'amber-dark': '#C97A22',
          teal: '#1C6E8C',
          cream: '#F8F5F0',
          dark: '#1A1A1A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
