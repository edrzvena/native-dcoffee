import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CloseIcon } from '@/src/components/icons';
import { AppText, BottomSheet, IconButton, PrimaryButton } from '@/src/components/ui';
import { USER } from '@/src/data/profile';
import { useOrderActions } from '@/src/hooks/use-order-actions';
import { formatMoney } from '@/src/lib/money';
import { useCart } from '@/src/store/cart-store';
import { useOverlay } from '@/src/store/overlay-store';
import { colors } from '@/src/theme';
import { CartRow } from './components/cart-row';

export function CartSheet() {
  const insets = useSafeAreaInsets();
  const { isCartOpen, closeCart } = useOverlay();
  const { items, subtotal, earnedPoints, isEmpty, changeQty, removeItem } = useCart();
  const { checkout } = useOrderActions();

  return (
    <BottomSheet visible={isCartOpen} onClose={closeCart}>
      <View className="flex-row items-start justify-between px-5 pb-3.5 pt-1.5">
        <View>
          <AppText weight="semibold" className="text-xs text-brand">
            Pickup · {USER.store}
          </AppText>
          <AppText weight="extrabold" className="mt-0.5 text-[23px] leading-[30px]">
            Your order
          </AppText>
        </View>
        <IconButton size={34} onPress={closeCart} accessibilityLabel="Close cart">
          <CloseIcon color={colors.ink} />
        </IconButton>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 22 }}>
        {items.map((line) => (
          <CartRow
            key={line.key}
            line={line}
            onChangeQty={(delta) => changeQty(line.key, delta)}
            onRemove={() => removeItem(line.key)}
          />
        ))}

        {isEmpty ? (
          <AppText className="py-12 text-center text-sm text-muted">Your cart is empty.</AppText>
        ) : null}
      </ScrollView>

      <View
        className="border-t border-divider px-5 pt-4"
        style={{ paddingBottom: 22 + insets.bottom }}
      >
        <View className="mb-2 flex-row justify-between">
          <AppText className="text-[13.5px] text-body">Subtotal</AppText>
          <AppText family="numeric" className="text-[13.5px] text-body">
            {formatMoney(subtotal)}
          </AppText>
        </View>

        <View className="mb-2.5 flex-row justify-between">
          <AppText className="text-[13.5px] text-body">Roaster&apos;s Circle</AppText>
          <AppText weight="bold" className="text-[13.5px] text-brand">
            +{earnedPoints} pts
          </AppText>
        </View>

        <View className="mb-3.5 mt-3 flex-row items-baseline justify-between border-t border-divider pt-3">
          <AppText weight="extrabold" className="text-base">
            Total
          </AppText>
          <AppText weight="bold" family="numeric" className="text-[22px]">
            {formatMoney(subtotal)}
          </AppText>
        </View>

        <PrimaryButton
          label="Place order · ready in ~8 min"
          onPress={isEmpty ? undefined : checkout}
          className={isEmpty ? 'opacity-40' : ''}
        />
      </View>
    </BottomSheet>
  );
}
