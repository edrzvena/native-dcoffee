import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { colors } from '@/src/theme';
import type { IconProps } from './types';

type StrokeIcon = Required<Pick<IconProps, 'size' | 'color' | 'strokeWidth'>>;

function defaults(props: IconProps, fallbackStroke = 1.8): StrokeIcon {
  return {
    size: props.size ?? 18,
    color: props.color ?? colors.ink,
    strokeWidth: props.strokeWidth ?? fallbackStroke,
  };
}

export function SearchIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults(props);
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Circle cx={9} cy={9} r={6} stroke={color} strokeWidth={strokeWidth} />
      <Path d="m14 14 3 3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function BellIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults(props, 1.6);
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Path
        d="M10 3a4 4 0 0 0-4 4v3l-1.5 2.5h11L14 10V7a4 4 0 0 0-4-4Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M8.5 16a1.5 1.5 0 0 0 3 0" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function StarIcon({ size = 14, color = colors.brand }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      <Path d="M10 1.5 12.4 7l6 .5-4.6 4 1.4 5.9L10 14.2 4.8 17.4 6.2 11.5 1.6 7.5l6-.5z" fill={color} />
    </Svg>
  );
}

export function HeartIcon({ size = 18, color = colors.brand }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      <Path d="M10 17s-6-4-6-8.2A3.3 3.3 0 0 1 10 6a3.3 3.3 0 0 1 6 2.8C16 13 10 17 10 17Z" fill={color} />
    </Svg>
  );
}

export function PlusIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 15 }, 2);
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <Path d="M8 3v10M3 8h10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function MinusIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 15 }, 2);
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <Path d="M3 8h10" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 13 });
  return (
    <Svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <Path d="m2 2 10 10M12 2 2 12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 28 }, 2.8);
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <Path
        d="M7 15.5 12.5 21 23 9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 10, color = colors.ink }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12" fill="none">
      <Path d="m3 4.5 3 3 3-3" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 13, color = colors.faint }: IconProps) {
  return (
    <Svg width={size * 0.62} height={size} viewBox="0 0 8 13" fill="none">
      <Path d="m1.5 1.5 5 5-5 5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function BagIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 17 }, 1.7);
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <Path
        d="M4 6h14l-1.3 9.5a2 2 0 0 1-2 1.7H7.3a2 2 0 0 1-2-1.7L4 6Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path d="M8 6a3 3 0 0 1 6 0" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function HomeIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 23 });
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3.5 10.5 12 3.5l8.5 7M5.5 9v10.5h13V9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function UserIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 23 });
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8} r={3.6} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function GearIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 18 }, 1.5);
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <Circle cx={10} cy={10} r={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M10 3v2M10 15v2M3 10h2M15 10h2M5.2 5.2l1.4 1.4M13.4 13.4l1.4 1.4M14.8 5.2l-1.4 1.4M6.6 13.4l-1.4 1.4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CardIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 16 }, 1.7);
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <Rect x={2} y={5} width={18} height={13} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M2 9h18" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function PinIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 16 }, 1.7);
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <Path
        d="M11 20s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0C4.5 14 11 20 11 20Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx={11} cy={9} r={2.3} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function SignOutIcon(props: IconProps) {
  const { size, color, strokeWidth } = defaults({ ...props, size: props.size ?? 16 }, 1.7);
  return (
    <Svg width={size} height={size} viewBox="0 0 22 22" fill="none">
      <Path
        d="M14 4h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M9 15l4-4-4-4M13 11H3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
