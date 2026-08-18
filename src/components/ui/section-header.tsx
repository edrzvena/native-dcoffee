import { Pressable, View } from 'react-native';

import { AppText } from './app-text';

interface SectionHeaderProps {
  title: string;
  /** Optional trailing link, e.g. "See all". */
  actionLabel?: string;
  onActionPress?: () => void;
  className?: string;
}

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
  className = '',
}: SectionHeaderProps) {
  // `items-baseline` only aligns on web: React Native gives the wrapping
  // Pressable no baseline, so it falls back to the view's bottom edge and the
  // action label rides above the title. Centring matches on every platform.
  return (
    <View className={`flex-row items-center justify-between ${className}`}>
      <AppText weight="bold" className="text-[17px] text-ink">
        {title}
      </AppText>
      {actionLabel ? (
        <Pressable onPress={onActionPress} accessibilityRole="link" hitSlop={8}>
          <AppText weight="semibold" className="text-[12.5px] text-brand">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
