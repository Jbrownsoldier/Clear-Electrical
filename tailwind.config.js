/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#001f34',
          container: '#003554',
        },
        secondary: {
          DEFAULT: '#E8860A',   // exact brand orange from Symmetric Electric logo
          fixed: '#ffd08a',
          container: '#E8860A',
        },
        'on-secondary-container': '#001f34',
        tertiary: {
          DEFAULT: '#f24236',
        },
        surface: {
          DEFAULT: '#0a1628',    // deep navy dark
          container: {
            lowest: '#070d1a',   // near-true-black for max contrast panels
            low: '#0d1c31',
            DEFAULT: '#122347',
            highest: '#1a2f52',
          }
        },
        outline: {
          variant: '#2a3f60',
        },
        // High-contrast text scale
        prose: {
          high:   '#F1F5F9',  // near white for primary body text
          mid:    '#94A3B8',  // slate-400 for secondary text
          low:    '#475569',  // slate-600 for muted/captions
          accent: '#E8860A',  // brand amber for highlights
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Work Sans', 'sans-serif'],
        headline: ['Work Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      letterSpacing: {
        'headline-tight': '-0.04em',
        'headline-ultra': '-0.06em',
        'label':           '0.12em',
        'label-wide':      '0.18em',
      },
      lineHeight: {
        'display': '0.92',
        'heading': '1.1',
        'relaxed-body': '1.75',
      },
      boxShadow: {
        ambient:  '0 4px 32px rgba(0, 31, 52, 0.08)',
        'glow-sm': '0 0 16px rgba(232,134,10,0.18)',
        'glow-md': '0 0 32px rgba(232,134,10,0.24)',
        'glow-lg': '0 0 64px rgba(232,134,10,0.30)',
        'glass':   '0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-lg':'0 24px 64px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
