import { useEffect } from 'react';
import { View } from 'react-native';
import {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { CheckIcon } from '@/src/components/icons';
import { AnimatedView, AppText } from '@/src/components/ui';
import { useOverlay } from '@/src/store/overlay-store';
import { colors } from '@/src/theme';

/** Full-screen "Added to your cart" flash shown for ~1.2s after adding. */
export function AddConfirmOverlay() {
  const { confirmName } = useOverlay();
  if (!confirmName) return null;

  return (
    <AnimatedView
      entering={FadeIn.duration(180)}
      pointerEvents="none"
      className="absolute inset-0 items-center justify-center bg-ink/60"
    >
      <ConfirmMark />
      <AppText weight="bold" className="mt-5 text-center text-xl text-white">
        Added to your cart
      </AppText>
      <AppText weight="semibold" className="mt-1.5 px-8 text-center text-xs text-white/80">
        {confirmName}
      </AppText>
    </AnimatedView>
  );
}

function ConfirmMark() {
  const spin = useSharedValue(0);
  const pop = useSharedValue(0.6);

  useEffect(() => {
    spin.value = withRepeat(withTiming(360, { duration: 2600, easing: Easing.linear }), -1);
    pop.value = withSequence(withTiming(1.06, { duration: 220 }), withSpring(1, { damping: 12 }));
  }, [spin, pop]);

  const ringStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.value}deg` }] }));
  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));

  return (
    <AnimatedView style={popStyle} className="h-[116px] w-[116px] items-center justify-center">
      <AnimatedView style={ringStyle} className="absolute">
        <Svg width={116} height={116} viewBox="0 0 116 116" fill="none">
          <Circle cx={58} cy={58} r={50} stroke="rgba(255,255,255,.28)" strokeWidth={2} />
          <Circle
            cx={58}
            cy={58}
            r={50}
            stroke={colors.white}
            strokeWidth={3.5}
            strokeLinecap="round"
            strokeDasharray="78 236"
          />
        </Svg>
      </AnimatedView>

      <View className="h-[62px] w-[62px] items-center justify-center rounded-full bg-white">
        <CheckIcon size={28} color={colors.brand} />
      </View>
    </AnimatedView>
  );
}
