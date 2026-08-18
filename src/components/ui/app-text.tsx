import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

/**
 * Weights map to real font files, not `fontWeight` — React Native only
 * synthesises weights inconsistently across platforms.
 */
export type TextWeight = 'medium' | 'semibold' | 'bold' | 'extrabold';

/** `numeric` is Space Grotesk, reserved for prices, points and counters. */
export type TextFamily = 'sans' | 'numeric';

const SANS: Record<TextWeight, string> = {
  medium: 'font-sans',
  semibold: 'font-sans-semibold',
  bold: 'font-sans-bold',
  extrabold: 'font-sans-extrabold',
};

const NUMERIC: Record<TextWeight, string> = {
  medium: 'font-mono-medium',
  semibold: 'font-mono-medium',
  bold: 'font-mono-bold',
  extrabold: 'font-mono-bold',
};

/**
 * Android pads every text box with the font's own ascent/descent metrics, so
 * glyphs sit off-centre inside pills, buttons and circles and tight
 * `lineHeight`s clip. Web and iOS have no such padding — turning it off is what
 * makes the three platforms measure text identically.
 */
const base = StyleSheet.create({
  text: Platform.OS === 'android' ? { includeFontPadding: false } : {},
});

export interface AppTextProps extends TextProps {
  weight?: TextWeight;
  family?: TextFamily;
  className?: string;
}

/**
 * Android applies the device's font-size setting to every `<Text>`; web ignores
 * it entirely. Left uncapped, a phone set to "Large" grows type past containers
 * that are sized in fixed px (`w-[150px]`, the 64dp tab button) and the layout
 * stops matching web. Capping bounds the drift without disabling accessibility
 * scaling outright — pass the prop to override per call site.
 */
const MAX_FONT_SCALE = 1.2;

export function AppText({
  weight = 'medium',
  family = 'sans',
  className = '',
  style,
  maxFontSizeMultiplier = MAX_FONT_SCALE,
  ...rest
}: AppTextProps) {
  const fontClass = family === 'numeric' ? NUMERIC[weight] : SANS[weight];
  return (
    <Text
      className={`${fontClass} text-ink ${className}`}
      style={[base.text, style]}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      {...rest}
    />
  );
}
