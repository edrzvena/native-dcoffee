import { View } from 'react-native';
import { FadeInDown, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CheckIcon } from '@/src/components/icons';
import { BOTTOM_NAV_HEIGHT } from '@/src/components/navigation/bottom-nav';
import { AnimatedView, AppText } from '@/src/components/ui';
import { USER } from '@/src/data/profile';
import { useOverlay } from '@/src/store/overlay-store';
import { colors } from '@/src/theme';

/** Order-placed confirmation toast. */
export function OrderToast() {
  const insets = useSafeAreaInsets();
  const { isToastVisible } = useOverlay();

  if (!isToastVisible) return null;

  return (
    <AnimatedView
      entering={FadeInDown.duration(280)}
      exiting={FadeOut.duration(200)}
      pointerEvents="none"
      className="absolute left-5 right-5 flex-row items-center gap-3 rounded-2xl bg-ink p-3.5"
      style={{ bottom: BOTTOM_NAV_HEIGHT + insets.bottom + 14 }}
    >
      <View className="h-[30px] w-[30px] items-center justify-center rounded-full bg-success">
        <CheckIcon size={15} color={colors.white} strokeWidth={3.4} />
      </View>
      <View>
        <AppText weight="bold" className="text-sm text-white">
          Order placed — thank you
        </AppText>
        <AppText className="mt-px text-[11px] text-white/75">
          Ready in ~8 min · {USER.store} bar
        </AppText>
      </View>
    </AnimatedView>
  );
}
