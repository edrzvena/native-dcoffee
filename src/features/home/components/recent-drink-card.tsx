import { View } from 'react-native';

import { BrandMark, PlusIcon } from '@/src/components/icons';
import { AppText, IconButton } from '@/src/components/ui';
import { formatMoney } from '@/src/lib/money';
import { colors } from '@/src/theme';
import type { MenuItem } from '@/src/types';

interface RecentDrinkCardProps {
  item: MenuItem;
  /** The exact configuration that will be re-added, e.g. "M · Oat · Double". */
  sub: string;
  onReorder: () => void;
}

/** Card in the horizontal "Order again" rail. */
export function RecentDrinkCard({ item, sub, onReorder }: RecentDrinkCardProps) {
  return (
    <View className="w-[150px] gap-2.5 rounded-[18px] border border-line bg-card p-3">
      <View className="h-[74px] w-full items-center justify-center rounded-xl bg-brand-soft">
        <BrandMark size={34} strokeWidth={1.5} />
      </View>

      <View>
        <AppText weight="bold" className="text-[14.5px] leading-[19px]">
          {item.name}
        </AppText>
        <AppText numberOfLines={1} className="mt-0.5 text-[11px] text-muted">
          {sub}
        </AppText>
      </View>

      <View className="mt-auto flex-row items-center justify-between">
        <AppText weight="bold" family="numeric" className="text-sm">
          {formatMoney(item.price)}
        </AppText>
        <IconButton
          variant="brand"
          size={30}
          onPress={onReorder}
          accessibilityLabel={`Reorder ${item.name}`}
        >
          <PlusIcon size={14} color={colors.white} />
        </IconButton>
      </View>
    </View>
  );
}
