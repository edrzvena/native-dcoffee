import { View } from 'react-native';

import { BellIcon, BrandMark, ChevronDownIcon, StarIcon } from '@/src/components/icons';
import { AppText, IconButton, PressableScale } from '@/src/components/ui';
import { LOYALTY, USER } from '@/src/data/profile';
import { colors } from '@/src/theme';

export function HomeHeader() {
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <PressableScale activeScale={0.97} className="flex-row items-center gap-2.5">
        <BrandMark size={30} />
        <View>
          <AppText weight="semibold" className="text-[11px] leading-[14px] text-muted">
            Pickup at
          </AppText>
          <View className="mt-0.5 flex-row items-center gap-1">
            <AppText weight="bold" className="text-[14.5px]">
              {USER.store}
            </AppText>
            <ChevronDownIcon />
          </View>
        </View>
      </PressableScale>

      <View className="flex-row items-center gap-2.5">
        <View className="flex-row items-center gap-1.5 rounded-full border border-line bg-card px-3 py-[7px]">
          <StarIcon />
          <AppText weight="bold" family="numeric" className="text-[13px] text-brand">
            {LOYALTY.points}
          </AppText>
        </View>
        <IconButton accessibilityLabel="Notifications">
          <BellIcon size={17} color={colors.ink} />
        </IconButton>
      </View>
    </View>
  );
}
