import type { ComponentType } from 'react';
import { View } from 'react-native';

import {
  BellIcon,
  CardIcon,
  ChevronRightIcon,
  PinIcon,
  SignOutIcon,
  type IconProps,
} from '@/src/components/icons';
import { AppText, PressableScale } from '@/src/components/ui';
import { SETTINGS_ROWS } from '@/src/data/profile';

const ROW_ICONS: Record<string, ComponentType<IconProps>> = {
  payment: CardIcon,
  pickup: PinIcon,
  notifications: BellIcon,
  help: SignOutIcon,
};

export function SettingsList() {
  return (
    <View className="overflow-hidden rounded-[18px] border border-line bg-card">
      {SETTINGS_ROWS.map((row, index) => {
        const Icon = ROW_ICONS[row.id] ?? CardIcon;
        const isLast = index === SETTINGS_ROWS.length - 1;

        return (
          <PressableScale
            key={row.id}
            activeScale={0.99}
            accessibilityRole="button"
            className={`flex-row items-center gap-3 px-4 py-4 ${
              isLast ? '' : 'border-b border-divider'
            }`}
          >
            <View
              className="h-[34px] w-[34px] items-center justify-center rounded-xl"
              style={{ backgroundColor: row.iconBg }}
            >
              <Icon size={16} color={row.iconFg} />
            </View>

            <View className="flex-1">
              <AppText weight="semibold" className="text-[14.5px]">
                {row.label}
              </AppText>
              <AppText className="mt-px text-[11px] text-muted">{row.sub}</AppText>
            </View>

            <ChevronRightIcon />
          </PressableScale>
        );
      })}
    </View>
  );
}
