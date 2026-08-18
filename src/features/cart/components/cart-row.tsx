import { Pressable, View } from 'react-native';

import { AppText, DrinkThumb, QtyStepper } from '@/src/components/ui';
import { formatMoney } from '@/src/lib/money';
import { describeOptions } from '@/src/lib/pricing';
import type { CartItem } from '@/src/types';

interface CartRowProps {
  line: CartItem;
  onChangeQty: (delta: number) => void;
  onRemove: () => void;
}

export function CartRow({ line, onChangeQty, onRemove }: CartRowProps) {
  return (
    <View className="flex-row items-start gap-3 border-b border-divider py-3.5">
      <DrinkThumb size={48} radius={13} markSize={26} simple />

      <View className="min-w-0 flex-1">
        <AppText weight="bold" className="text-[14.5px]">
          {line.name}
        </AppText>
        <AppText numberOfLines={1} className="mt-0.5 text-[11px] text-muted">
          {describeOptions(line)}
        </AppText>

        <View className="mt-2.5 flex-row items-center gap-3.5">
          <QtyStepper qty={line.qty} onChange={onChangeQty} size="sm" />
          <Pressable onPress={onRemove} hitSlop={8} accessibilityRole="button">
            <AppText weight="semibold" className="text-[11px] text-muted">
              Remove
            </AppText>
          </Pressable>
        </View>
      </View>

      <AppText weight="bold" family="numeric" className="text-[15px]">
        {formatMoney(line.unitPrice * line.qty)}
      </AppText>
    </View>
  );
}
