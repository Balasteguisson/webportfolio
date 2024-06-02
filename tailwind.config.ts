import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        customBackground: {
          default: '#081b29'
        },
        text: {
          'hoverBlue': '#00abf0'
        }
      },
      minHeight: {
        'bodyCalc': 'calc(100vh-6rem)'
      },
      boxShadow: {
        '3xl': '0 25px 50px -12px rgba(0, 0, 0, 0.75)'
      },
      borderWidth: {
        'careerBorder': '0.2rem'
      },
      borderRadius: {
        'careerBorder': '0.6rem'
      }
    }
  },
  plugins: [],
}
export default config
