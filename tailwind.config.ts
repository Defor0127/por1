import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-montserrat)', 'var(--font-inter)', 'sans-serif'],
      },
      colors: {
        pure: {
          white: '#FFFFFF',
          black: '#000000',
        },
      },
      spacing: {
        'section': 'clamp(4rem, 12vw, 10rem)',
        'section-sm': 'clamp(2rem, 6vw, 5rem)',
      },
    },
  },
  plugins: [],
}
export default config
