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
      },

      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      gradientColorStops:{
        'html-center': '#E34F26',
        'html-edge': 'transparent',
        'css-center': '#1572B6',
        'css-edge': 'transparent',
        'js-center': '#F7DF1E',
        'js-edge': 'transparent',
        'react-center': '#0a3e4d',
        'react-edge': 'transparent',
        'react-native-center': '#61DAFB',
        'react-native-edge': 'transparent',
        'tailwind-center': '#38B2AC',
        'tailwind-edge': 'transparent',
      },
    }
  },
  plugins: [],
}
export default config
