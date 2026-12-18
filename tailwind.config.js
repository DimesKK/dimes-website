/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F5F5F5',
        surface: '#FFFFFF',
        ink: '#151D32',
        muted: '#626B7A',
        accent: '#4263A5',
        navy: '#202A40',
        line: '#E3E5E8',
      },
      fontFamily: {
        sans: [
          'TT Norms Pro',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        editorial: ['Instrument Serif', 'Georgia', 'Times New Roman', 'serif'],
      },
      maxWidth: {
        shell: '88rem',
      },
      letterSpacing: {
        tighter: '-0.03em',
        tightest: '-0.045em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(21, 29, 50, 0.04)',
        lift: '0 18px 40px -24px rgba(21, 29, 50, 0.28)',
        panel: '0 40px 90px -60px rgba(21, 29, 50, 0.45)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
