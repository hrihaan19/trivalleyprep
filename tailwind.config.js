/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111117',
        body: '#2E2E3D',
        muted: '#70707D',
        tint: '#F8F9FC',
        line: 'rgba(17, 17, 23, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(17,17,23,0.04), 0 4px 8px -2px rgba(17,17,23,0.04), 0 12px 24px -6px rgba(17,17,23,0.06)',
      },
      maxWidth: {
        page: '1248px',
      },
    },
  },
  plugins: [],
};
