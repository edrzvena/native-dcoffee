/**
 * Single source of truth for brand colours.
 *
 * Tailwind (`tailwind.config.js`) mirrors these values so most styling can stay
 * in `className`. Use this module only where a raw colour string is required —
 * SVG props, gradients, `StatusBar`, etc.
 */
export const colors = {
  brand: '#0E4D3C',
  brandDark: '#0A3A2B',
  brandLight: '#17795A',
  brandSoft: '#E7F1EB',
  brandMint: '#8FD6B4',

  ink: '#16201C',
  body: '#6B746F',
  muted: '#9AA39E',
  faint: '#C2C8C3',

  canvas: '#F7F8F6',
  card: '#FFFFFF',
  line: '#EAEDEA',
  divider: '#F1F2EF',
  dot: '#CBD3CE',
  success: '#2F8F5F',
  white: '#FFFFFF',
} as const;

export type ColorToken = keyof typeof colors;

/**
 * Brand-tinted drop shadow as a CSS `boxShadow` string.
 *
 * React Native 0.76+ implements `boxShadow` on Android too, unlike the legacy
 * `shadowColor`/`shadowRadius` props — those are silently ignored there, so
 * Android fell back to `elevation`'s flat grey while web and iOS got a green
 * glow. One string keeps all three platforms identical.
 */
export function brandShadow(blur: number, opacity: number, y = 10) {
  return `0px ${y}px ${blur}px rgba(14, 77, 60, ${opacity})`;
}
