/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Body, labels and navigation: Iceland. Headings and values: Big Shoulders Display.
        sans: ['"Iceland"', 'ui-monospace', 'system-ui', 'sans-serif'],
        display: ['"Big Shoulders Display"', 'Impact', 'ui-sans-serif', 'sans-serif'],
        accent: ['"Iceberg"', '"Iceland"', 'ui-sans-serif', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        base: {
          DEFAULT: 'rgb(var(--color-base) / <alpha-value>)',
          raised: 'rgb(var(--color-base-raised) / <alpha-value>)',
          overlay: 'rgb(var(--color-base-overlay) / <alpha-value>)',
        },
        card: 'rgb(var(--color-card) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--color-ink-faint) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--color-line) / <alpha-value>)',
          strong: 'rgb(var(--color-line-strong) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          ink: 'rgb(var(--color-accent-ink) / <alpha-value>)',
        },
        red: {
          DEFAULT: 'rgb(var(--color-red) / <alpha-value>)',
          deep: 'rgb(var(--color-red-deep) / <alpha-value>)',
        },
        yellow: 'rgb(var(--color-yellow) / <alpha-value>)',
        'on-yellow': 'rgb(var(--color-on-yellow) / <alpha-value>)',
        signal: {
          blue: 'rgb(var(--color-signal-blue) / <alpha-value>)',
          green: 'rgb(var(--color-signal-green) / <alpha-value>)',
        },
      },
      maxWidth: {
        content: '120rem',
      },
      letterSpacing: {
        hud: '0.075em',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
      },
      transitionTimingFunction: {
        snappy: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
