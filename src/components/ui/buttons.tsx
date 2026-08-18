import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from './app-text';
import { PressableScale } from './pressable-scale';

interface IconButtonProps {
  children: ReactNode;
  onPress?: () => void;
  /** Diameter in dp. */
  size?: number;
  variant?: 'outline' | 'soft' | 'brand';
  accessibilityLabel?: string;
}

const ICON_BUTTON_VARIANTS = {
  outline: 'bg-card border border-line',
  soft: 'bg-brand-soft',
  brand: 'bg-brand',
} as const;

/** Circular icon-only button used in headers, cards and sheets. */
export function IconButton({
  children,
  onPress,
  size = 40,
  variant = 'outline',
  accessibilityLabel,
}: IconButtonProps) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.9}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={`items-center justify-center rounded-full ${ICON_BUTTON_VARIANTS[variant]}`}
      style={{ width: size, height: size }}
    >
      {children}
    </PressableScale>
  );
}

interface PrimaryButtonProps {
  label: string;
  onPress?: () => void;
  /** Optional right-aligned value, e.g. the running total. */
  trailing?: string;
  className?: string;
}

export function PrimaryButton({ label, onPress, trailing, className = '' }: PrimaryButtonProps) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.98}
      accessibilityRole="button"
      className={`flex-row items-center justify-center rounded-2xl bg-brand px-5 py-4 ${className}`}
    >
      <AppText weight="bold" className="text-[15.5px] text-white">
        {label}
      </AppText>
      {trailing ? (
        <>
          <View className="flex-1" />
          <AppText weight="bold" family="numeric" className="text-[15.5px] text-white">
            {trailing}
          </AppText>
        </>
      ) : null}
    </PressableScale>
  );
}

interface GhostButtonProps {
  label: string;
  onPress?: () => void;
}

/** Small pill button on white, e.g. "Reorder" in order history. */
export function GhostButton({ label, onPress }: GhostButtonProps) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.95}
      accessibilityRole="button"
      className="rounded-full border border-line bg-card px-3.5 py-2"
    >
      <AppText weight="bold" className="text-xs text-brand">
        {label}
      </AppText>
    </PressableScale>
  );
}
