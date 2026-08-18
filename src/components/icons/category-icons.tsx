import type { ComponentType } from 'react';
import Svg, { Path } from 'react-native-svg';

import type { CategoryId } from '@/src/types';
import type { IconProps } from './types';

const STROKE = 1.7;

function EspressoIcon({ size = 30, color = 'currentColor' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path
        d="M7 12h15v5a6 6 0 0 1-6 6h-3a6 6 0 0 1-6-6z"
        stroke={color}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Path d="M22 13h2.5a2.5 2.5 0 0 1 0 5H22" stroke={color} strokeWidth={STROKE} />
      <Path d="M11 5c-.6 1 .6 2 0 3M15 5c-.6 1 .6 2 0 3" stroke={color} strokeWidth={STROKE} strokeLinecap="round" />
    </Svg>
  );
}

function FilterIcon({ size = 30, color = 'currentColor' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path d="M8 7h16l-2 5H10z" stroke={color} strokeWidth={STROKE} strokeLinejoin="round" />
      <Path d="M11 12l2 8h6l2-8" stroke={color} strokeWidth={STROKE} strokeLinejoin="round" />
      <Path d="M13 24h6" stroke={color} strokeWidth={STROKE} strokeLinecap="round" />
    </Svg>
  );
}

function ColdBrewIcon({ size = 30, color = 'currentColor' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path
        d="M9 9h14l-1.5 15a2 2 0 0 1-2 1.8h-7A2 2 0 0 1 8.5 24z"
        stroke={color}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Path d="M11 14h10M16 5v3" stroke={color} strokeWidth={STROKE} strokeLinecap="round" />
    </Svg>
  );
}

function SeasonalIcon({ size = 30, color = 'currentColor' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path
        d="M16 6c4 0 7 3 7 7 0 5-7 13-7 13S9 18 9 13c0-4 3-7 7-7z"
        stroke={color}
        strokeWidth={STROKE}
        strokeLinejoin="round"
      />
      <Path d="M16 10v6M13 13h6" stroke={color} strokeWidth={STROKE} strokeLinecap="round" />
    </Svg>
  );
}

export const CATEGORY_ICONS: Record<CategoryId, ComponentType<IconProps>> = {
  espresso: EspressoIcon,
  filter: FilterIcon,
  coldbrew: ColdBrewIcon,
  seasonal: SeasonalIcon,
};
