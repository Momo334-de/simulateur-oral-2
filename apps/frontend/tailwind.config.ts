import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ministry: {
          50: '#f0f7ff',
          100: '#e0effe',
          500: '#3b82f6',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        nature: {
          50: '#f0fdf4',
          500: '#22c55e',
          700: '#15803d',
        }
      }
    }
  },
  plugins: [],
};

export default config;
