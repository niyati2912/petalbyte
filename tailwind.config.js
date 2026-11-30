/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cottage: {
          lavender: {
            50: '#F7F5FC',
            100: '#EFEAFC',
            200: '#DDD4F5',
            300: '#C7B7EB',
            400: '#A790DD',
            500: '#8E70D0',
            600: '#7554BC',
            800: '#48307D',
            900: '#2F1E52',
          },
          blush: {
            50: '#FDF6F8',
            100: '#FBE9EF',
            200: '#F7D3DF',
            300: '#EEADC2',
            400: '#E283A1',
            500: '#D15F83',
          },
          cream: {
            50: '#FCFBF9',
            100: '#FAF7F2',
            200: '#F5EFE4',
            300: '#EFE5D3',
            400: '#E4D3BA',
          },
          sage: {
            50: '#F4F7F4',
            100: '#E5EDE4',
            200: '#CEDBCC',
            300: '#ABC2A7',
            400: '#85A581',
            500: '#648560',
            700: '#3D543A',
          },
          butter: {
            50: '#FEFDF8',
            100: '#FEFCE8',
            200: '#FEF7BD',
            300: '#FCEB82',
            400: '#F7D644',
          },
          warmbrown: {
            50: '#FBF9F7',
            100: '#F4EFEB',
            200: '#E6DCCE',
            300: '#CFBC9F',
            400: '#AC906D',
            500: '#8A6D4B',
            700: '#5A432B',
            900: '#382819',
          },
        },
      },
      fontFamily: {
        cottage: ['"Quicksand"', '"Nunito"', 'system-ui', 'sans-serif'],
        handwritten: ['"Caveat"', '"Patrick Hand"', 'cursive'],
        serif: ['"Playfair Display"', '"Lora"', 'serif'],
      },
      boxShadow: {
        'cottage': '0 8px 30px -4px rgba(117, 84, 188, 0.08), 0 4px 12px -2px rgba(142, 112, 208, 0.06)',
        'paper': '0 3px 10px rgba(70, 43, 26, 0.08), 0 1px 3px rgba(70, 43, 26, 0.05)',
        'polaroid': '0 10px 25px -5px rgba(56, 40, 25, 0.15), 0 8px 10px -6px rgba(56, 40, 25, 0.1)',
      },
    },
  },
  plugins: [],
};
