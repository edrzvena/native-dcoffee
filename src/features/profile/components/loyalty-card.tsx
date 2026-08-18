import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';

import { BrandRings } from '@/src/components/icons';
import { AppText } from '@/src/components/ui';
import { LOYALTY } from '@/src/data/profile';
import { colors } from '@/src/theme';

export function LoyaltyCard() {
  const progress = Math.min(LOYALTY.points / LOYALTY.nextRewardAt, 1);
  const remaining = Math.max(LOYALTY.nextRewardAt - LOYALTY.points, 0);

  return (
    <LinearGradient
      colors={[colors.brand, colors.brandLight]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ borderRadius: 24, padding: 22, overflow: 'hidden' }}
    >
      <View className="absolute -bottom-8 -right-6 opacity-50">
        <BrandRings size={170} />
      </View>

      <View>
        {/* Centred, not baseline: the tier badge is a View, and only web
            derives a baseline from a View's last line box. */}
        <View className="flex-row items-center justify-between">
          <AppText weight="semibold" className="text-xs text-white/85">
            Roaster&apos;s Circle balance
          </AppText>
          <View className="rounded-full bg-white/20 px-2.5 py-1">
            <AppText weight="semibold" className="text-[11px] text-white">
              {LOYALTY.tier}
            </AppText>
          </View>
        </View>

        <View className="mt-2 flex-row items-baseline gap-2">
          <AppText weight="bold" family="numeric" className="text-[40px] leading-[42px] text-white">
            {LOYALTY.points}
          </AppText>
          <AppText weight="semibold" className="text-sm text-white/85">
            points
          </AppText>
        </View>

        <View className="mt-4 h-2 overflow-hidden rounded-full bg-white/25">
          <View className="h-full rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
        </View>

        <View className="mt-2 flex-row justify-between">
          <AppText className="text-[11.5px] text-white/90">
            {remaining} pts to a free house brew
          </AppText>
          <AppText className="text-[11.5px] text-white/90">{LOYALTY.nextRewardAt}</AppText>
        </View>
      </View>
    </LinearGradient>
  );
}
