import { View } from 'react-native';

import { GearIcon } from '@/src/components/icons';
import { AppText, IconButton } from '@/src/components/ui';
import { USER } from '@/src/data/profile';
import { colors } from '@/src/theme';

export function ProfileHeader() {
  return (
    <View className="mb-5 flex-row items-center justify-between">
      <View className="flex-row items-center gap-3">
        <View className="h-[52px] w-[52px] items-center justify-center rounded-[18px] bg-brand-soft">
          <AppText weight="extrabold" className="text-[19px] text-brand">
            {USER.initials}
          </AppText>
        </View>
        <View>
          <AppText weight="extrabold" className="text-[19px] leading-[25px]">
            {USER.name}
          </AppText>
          <AppText weight="semibold" className="mt-0.5 text-xs text-muted">
            {USER.subtitle}
          </AppText>
        </View>
      </View>

      <IconButton accessibilityLabel="Settings">
        <GearIcon size={18} color={colors.ink} />
      </IconButton>
    </View>
  );
}
