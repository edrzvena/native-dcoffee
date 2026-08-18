/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Brand greens
        brand: {
          DEFAULT: '#0E4D3C',
          dark: '#0A3A2B',
          light: '#17795A',
          soft: '#E7F1EB',
          mint: '#8FD6B4',
        },
        // Text
        ink: '#16201C',
        body: '#6B746F',
        muted: '#9AA39E',
        faint: '#C2C8C3',
        // Surfaces
        canvas: '#F7F8F6',
        card: '#FFFFFF',
        line: '#EAEDEA',
        divider: '#F1F2EF',
        dot: '#CBD3CE',
        success: '#2F8F5F',
      },
      // Keys are deliberately prefixed so they never collide with Tailwind's
      // built-in `font-medium` / `font-bold` *weight* utilities.
      fontFamily: {
        sans: ['PlusJakartaSans_500Medium'],
        'sans-semibold': ['PlusJakartaSans_600SemiBold'],
        'sans-bold': ['PlusJakartaSans_700Bold'],
        'sans-extrabold': ['PlusJakartaSans_800ExtraBold'],
        'mono-medium': ['SpaceGrotesk_500Medium'],
        'mono-bold': ['SpaceGrotesk_700Bold'],
      },
      borderRadius: {
        sheet: '28px',
      },
    },
  },
  plugins: [],
};
