import Svg, { Circle, G, Path } from 'react-native-svg';

import { colors } from '@/src/theme';
import type { IconProps } from './types';

interface BrandMarkProps extends IconProps {
  /** Hide the inner ring — used at small sizes where it turns to mud. */
  simple?: boolean;
}

/** The D. Coffee logo: concentric rings with a pour-over stream through them. */
export function BrandMark({
  size = 32,
  color = colors.brand,
  strokeWidth = 1.6,
  simple = false,
}: BrandMarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Circle cx={16} cy={16} r={12.5} stroke={color} strokeWidth={strokeWidth} />
      {!simple && (
        <Circle
          cx={16}
          cy={16}
          r={6.5}
          stroke={color}
          strokeOpacity={0.5}
          strokeWidth={strokeWidth * 0.8}
        />
      )}
      <Path
        d="M16 3.5 C 11.5 10, 20.5 12, 16 16 C 11.5 20, 20.5 22, 16 28.5"
        stroke={color}
        strokeWidth={strokeWidth * 1.12}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Oversized decorative rings used as a watermark on dark cards. */
export function BrandRings({
  size = 180,
  color = 'rgba(255,255,255,.5)',
  withStream = false,
}: {
  size?: number;
  color?: string;
  withStream?: boolean;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 160 160" fill="none">
      <G fill="none" stroke={color}>
        <Circle cx={80} cy={80} r={72} strokeWidth={1} />
        <Circle cx={80} cy={80} r={54} strokeWidth={1} />
        <Circle cx={80} cy={80} r={36} strokeWidth={1.2} />
        <Circle cx={80} cy={80} r={18} strokeWidth={1.2} />
      </G>
      {withStream && (
        <Path
          d="M80 8 C 58 40, 102 56, 80 80 C 58 104, 102 120, 80 152"
          fill="none"
          stroke="rgba(255,255,255,.75)"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      )}
    </Svg>
  );
}

/** Full-bleed splash logo with the mint accent stream. */
export function SplashMark({ size = 106 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120" fill="none">
      <G fill="none" stroke={colors.white}>
        <Circle cx={60} cy={60} r={52} strokeWidth={2.4} />
        <Circle cx={60} cy={60} r={38} strokeOpacity={0.55} strokeWidth={1.6} />
        <Circle cx={60} cy={60} r={24} strokeOpacity={0.38} strokeWidth={1.4} />
      </G>
      <Path
        d="M60 10 C 44 36, 76 48, 60 60 C 44 72, 76 84, 60 110"
        fill="none"
        stroke={colors.brandMint}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
    </Svg>
  );
}
