import { View } from 'react-native';

import { PlusIcon } from '@/src/components/icons';
import { AppText, DrinkThumb, IconButton, PressableScale } from '@/src/components/ui';
import { formatMoney } from '@/src/lib/money';
import { colors } from '@/src/theme';
import type { MenuItem } from '@/src/types';

interface MenuRowProps {
  item: MenuItem;
  onPress: (item: MenuItem) => void;
  /** Buy screen shows the origin plus a roast badge; Home shows tasting notes. */
  variant?: 'compact' | 'detailed';
}

export function MenuRow({ item, onPress, variant = 'compact' }: MenuRowProps) {
  const detailed = variant === 'detailed';

  return (
    <PressableScale
      onPress={() => onPress(item)}
      activeScale={0.99}
      accessibilityRole="button"
      accessibilityLabel={`${item.name}, ${formatMoney(item.price)}`}
      className="flex-row items-center gap-3 rounded-[18px] border border-line bg-card p-3"
    >
      <DrinkThumb size={detailed ? 66 : 62} radius={detailed ? 15 : 14} />

      <View className="min-w-0 flex-1">
        <AppText weight="bold" className={detailed ? 'text-[15.5px]' : 'text-[15px]'}>
          {item.name}
        </AppText>
        <AppText numberOfLines={1} className="mt-0.5 text-[11px] text-muted">
          {detailed ? item.origin : item.notes}
        </AppText>

        <View className="mt-2 flex-row items-center gap-2.5">
          <AppText weight="bold" family="numeric" className="text-[15px]">
            {formatMoney(item.price)}
          </AppText>
          {detailed ? (
            <View className="rounded-full bg-brand-soft px-2 py-[3px]">
              <AppText weight="semibold" className="text-[10.5px] text-brand">
                {item.roast} roast
              </AppText>
            </View>
          ) : null}
        </View>
      </View>

      <IconButton
        variant="soft"
        size={detailed ? 36 : 34}
        onPress={() => onPress(item)}
        accessibilityLabel={`Customize ${item.name}`}
      >
        <PlusIcon size={detailed ? 16 : 15} color={colors.brand} />
      </IconButton>
    </PressableScale>
  );
}
