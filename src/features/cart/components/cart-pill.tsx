import { View } from 'react-native';
import { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BagIcon } from '@/src/components/icons';
import { BOTTOM_NAV_HEIGHT } from '@/src/components/navigation/bottom-nav';
import { AnimatedView, AppText, PressableScale } from '@/src/components/ui';
import { formatMoney } from '@/src/lib/money';
import { useCart } from '@/src/store/cart-store';
import { useOverlay } from '@/src/store/overlay-store';
import { brandShadow, colors } from '@/src/theme';

/** Floating summary above the tab bar; the entry point to checkout. */
export function CartPill() {
  const insets = useSafeAreaInsets();
  const { count, subtotal } = useCart();
  const { isCartOpen, detailItem, confirmName, openCart } = useOverlay();

  // Stay out of the way whenever another surface already owns the screen.
  const hidden = count === 0 || isCartOpen || detailItem !== null || confirmName !== null;
  if (hidden) return null;

  return (
    <AnimatedView
      entering={FadeInDown.duration(300)}
      className="absolute left-5 right-5"
      style={{ bottom: BOTTOM_NAV_HEIGHT + insets.bottom + 12 }}
    >
      <PressableScale
        onPress={openCart}
        activeScale={0.98}
        accessibilityRole="button"
        accessibilityLabel={`Review cart, ${count} items`}
        className="flex-row items-center gap-3 rounded-[18px] bg-brand p-3.5"
        style={{ boxShadow: brandShadow(28, 0.4) }}
      >
        <View className="h-8 w-8 items-center justify-center rounded-[10px] bg-white/20">
          <BagIcon color={colors.white} />
        </View>

        <View className="flex-1">
          <AppText weight="bold" className="text-[14.5px] text-white">
            {count} item{count === 1 ? '' : 's'}
          </AppText>
          <AppText className="text-[11px] text-white/80">Tap to review & check out</AppText>
        </View>

        <AppText weight="bold" family="numeric" className="text-[17px] text-white">
          {formatMoney(subtotal)}
        </AppText>
      </PressableScale>
    </AnimatedView>
  );
}
