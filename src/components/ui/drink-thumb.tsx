import { View } from 'react-native';

import { BrandMark } from '@/src/components/icons';

interface DrinkThumbProps {
  /** Box size in dp. */
  size?: number;
  radius?: number;
  /** Logo size; defaults to a little over half the box. */
  markSize?: number;
  /** Drop the inner ring — cleaner below ~30dp. */
  simple?: boolean;
}

/** Mint placeholder tile standing in for product photography. */
export function DrinkThumb({ size = 62, radius = 14, markSize, simple }: DrinkThumbProps) {
  return (
    <View
      className="items-center justify-center bg-brand-soft"
      style={{ width: size, height: size, borderRadius: radius }}
    >
      <BrandMark size={markSize ?? Math.round(size * 0.55)} simple={simple} />
    </View>
  );
}
