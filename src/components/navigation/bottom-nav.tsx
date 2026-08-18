import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import type { ComponentType } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandMark, HomeIcon, UserIcon, type IconProps } from '@/src/components/icons';
import { AppText, PressableScale } from '@/src/components/ui';
import { brandShadow, colors } from '@/src/theme';

/** Height of the bar itself, excluding the device's bottom inset. */
export const BOTTOM_NAV_HEIGHT = 92;

const TAB_ICONS: Record<string, ComponentType<IconProps>> = {
  index: HomeIcon,
  profile: UserIcon,
};

const TAB_LABELS: Record<string, string> = {
  index: 'Home',
  buy: 'Buy',
  profile: 'Profile',
};

export function BottomNav({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const go = (index: number) => {
    const route = state.routes[index];
    const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (!event.defaultPrevented) navigation.navigate(route.name);
  };

  return (
    <View
      className="flex-row items-start justify-around border-t border-[#EFF1EE] bg-card px-8 pt-3"
      style={{ height: BOTTOM_NAV_HEIGHT + insets.bottom, paddingBottom: insets.bottom }}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const label = TAB_LABELS[route.name] ?? route.name;

        if (route.name === 'buy') {
          return <BuyTab key={route.key} label={label} onPress={() => go(index)} />;
        }

        const Icon = TAB_ICONS[route.name] ?? HomeIcon;
        const tint = focused ? colors.brand : colors.muted;

        return (
          <PressableScale
            key={route.key}
            onPress={() => go(index)}
            activeScale={0.92}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            className="items-center gap-1.5 px-3.5 py-1.5"
          >
            <Icon size={23} color={tint} />
            <AppText weight="semibold" className="text-center text-[11px]" style={{ color: tint }}>
              {label}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

/** Raised centre action — the app's primary "order now" affordance. */
function BuyTab({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.97}
      accessibilityRole="tab"
      className="-mt-7 items-center gap-[7px]"
    >
      <LinearGradient
        colors={[colors.brandLight, colors.brand]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={{
          width: 64,
          height: 64,
          borderRadius: 22,
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: brandShadow(24, 0.45),
        }}
      >
        <BrandMark size={34} color={colors.white} strokeWidth={1.8} />
      </LinearGradient>
      <AppText weight="bold" className="text-center text-xs text-brand">
        {label}
      </AppText>
    </PressableScale>
  );
}
