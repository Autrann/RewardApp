/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0B',
        surface: {
          DEFAULT: '#141416',
          elevated: '#1C1C1F',
        },
        hairline: 'rgba(255, 255, 255, 0.08)',
        ink: {
          primary: '#FAFAFA',
          muted: '#A1A1AA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      height: {
        dvh: '100dvh',
      },
      minHeight: {
        dvh: '100dvh',
      },
      maxWidth: {
        mobile: '430px',
      },
      borderColor: {
        DEFAULT: 'rgba(255, 255, 255, 0.08)',
        hairline: 'rgba(255, 255, 255, 0.08)',
      },
      boxShadow: {
        card: '0 20px 40px -16px rgba(0, 0, 0, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'cta-tactile': '0 1px 0 0 rgba(255, 255, 255, 0.25) inset, 0 8px 24px -6px rgba(0, 0, 0, 0.7)',
      },
    },
  },
  plugins: [],
}
