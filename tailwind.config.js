/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0F1512', 2: '#161E1A', 3: '#212B25' },
        bone: { DEFAULT: '#F3EEE6', 2: '#E9E2D6' },
        paper: '#FAF7F2',
        jaggery: { DEFAULT: '#9A5A2B', light: '#D99A5B', deep: '#7A4420' },
        honey: '#E3B66A',
        sage: { DEFAULT: '#A4AF96', deep: '#56664F' },
        mute: '#8A8F87',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: { eyebrow: '0.22em' },
      maxWidth: { frame: '1440px' },
      transitionTimingFunction: { silk: 'cubic-bezier(.22,1,.36,1)' },
    },
  },
  plugins: [],
}
