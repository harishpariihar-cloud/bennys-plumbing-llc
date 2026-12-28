/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F4F7FA',
          100: '#E4EBF3',
          200: '#C2D2E4',
          300: '#93B1CD',
          400: '#5B82A8',
          500: '#35618C',
          600: '#254B71',
          700: '#1C3A5A',
          800: '#172E48',
          900: '#14243A',
          950: '#0D1826',
        },
        problue: {
          100: '#DCEAF7',
          200: '#A5C7E6',
          300: '#6BA3D4',
          400: '#3F82BF',
          500: '#2367A5',
          600: '#1D5790',
          700: '#174775',
        },
        aqua: {
          50: '#E9FAF9',
          100: '#CFF3F1',
          200: '#A5E7E4',
          300: '#7FDCD7',
          400: '#4FCBC5',
          500: '#20B8B0',
          600: '#18968F',
          700: '#13766F',
          800: '#0F5C57',
        },
        charcoal: {
          500: '#52627A',
          600: '#3D4C61',
          700: '#314054',
          800: '#263445',
          900: '#1B2531',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7.5xl': '84rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(13,24,38,.06), 0 8px 24px -8px rgba(13,24,38,.12)',
        'card-lg': '0 2px 4px rgba(13,24,38,.08), 0 20px 48px -16px rgba(13,24,38,.24)',
      },
    },
  },
  plugins: [],
};
