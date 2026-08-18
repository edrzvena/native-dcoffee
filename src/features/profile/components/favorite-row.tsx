import { View } from 'react-native';

import { HeartIcon } from '@/src/components/icons';
import { AppText, DrinkThumb, PressableScale } from '@/src/components/ui';
import type { MenuItem } from '@/src/types';

interface FavoriteRowProps {
  item: MenuItem;
  sub: string;
  onPress: () => void;
}

export function FavoriteRow({ item, sub, onPress }: FavoriteRowProps) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.99}
      accessibilityRole="button"
      accessibilityLabel={`Reorder ${item.name}`}
      className="flex-row items-center gap-3 rounded-2xl border border-line bg-card p-3"
    >
      <DrinkThumb size={44} radius={12} markSize={24} simple />
      <View className="flex-1">
        <AppText weight="bold" className="text-[14.5px]">
          {item.name}
        </AppText>
        <AppText className="mt-0.5 text-[11px] text-muted">{sub}</AppText>
      </View>
      <HeartIcon />
    </PressableScale>
  );
}
