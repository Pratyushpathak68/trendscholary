/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0f172a',
        },
        neon: {
          pink: '#FF007F',
          purple: '#7c3aed',
        },
      },
      backgroundImage: {
        'neon-radial':
          'radial-gradient(1200px circle at 10% 0%, rgba(255,0,127,0.18), transparent 40%), radial-gradient(1000px circle at 90% 20%, rgba(124,58,237,0.20), transparent 45%)',
        'neon-linear':
          'linear-gradient(135deg, rgba(255,0,127,0.85), rgba(124,58,237,0.85))',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.35)',
        glowPink: '0 0 0 1px rgba(255,0,127,0.35), 0 0 32px rgba(255,0,127,0.18)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
