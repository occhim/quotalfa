/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#F6F8FC', panel: '#FFFFFF', panel2: '#EEF2F8', line: '#E3E8F0',
        mute: '#5F6B82', soft: '#36425A', text: '#0B1220',
        brand: '#1E5EFF', brand2: '#12C29A', up: '#0E9F6E', down: '#E5484D',
        night: '#0B1220', night2: '#121B2E', nightline: '#22304A', nightmute: '#A7B3C9', teal: '#12C29A',
      },
      fontFamily: {
        display: ['var(--font-display)', '"Plus Jakarta Sans"', '"Segoe UI"', 'Arial', 'sans-serif'],
        sans: ['var(--font-sans)', '"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '"Segoe UI"', 'Roboto', 'Arial', 'sans-serif'],
        mono: ['var(--font-mono)', '"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      maxWidth: { wrap: '80rem' },
      boxShadow: { soft: '0 1px 2px rgba(11,18,32,0.04), 0 8px 24px rgba(11,18,32,0.05)', lift: '0 2px 4px rgba(11,18,32,0.04), 0 18px 48px rgba(11,18,32,0.08)', glow: '0 12px 40px rgba(30,94,255,0.40)' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
