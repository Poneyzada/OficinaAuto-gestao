/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        tosta: {
          obsidian: '#070D17',
          navy: '#0A2239',
          navyLight: '#123254',
          royal: '#2563EB',
          gold: '#D4AF37',
          goldLight: '#E8C962',
          paper: '#F4F3EF',
          ink: '#101522'
        }
      },
      fontFamily: {
        display: ['"Archivo Black"', 'Impact', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
};
