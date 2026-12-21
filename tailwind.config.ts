import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        // older pages still use font-poppins; it now resolves to the brand font
        'poppins': ['var(--font-inter)', 'sans-serif'],
        // Inter for body text, descriptions
        'inter': ['var(--font-inter)', 'sans-serif'],
        // Default sans falls back to Inter
        'sans': ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: { bg: '#f4f6f9', ink: '#121826', muted: '#4c556b', line: '#dce1ea', blue: '#2446d8', teal: '#0a726d', rasp: '#b02a55', tint: '#e9edfc' },
      },
    },
  },
  plugins: [],
}

export default config
