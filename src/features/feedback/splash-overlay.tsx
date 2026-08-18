import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { FadeOut, ZoomIn } from 'react-native-reanimated';

import { SplashMark } from '@/src/components/icons';
import { AnimatedView, AppText } from '@/src/components/ui';

const SPLASH_MS = 2000;

/** Branded intro that covers the app for two seconds on cold start. */
export function SplashOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <AnimatedView
      exiting={FadeOut.duration(450)}
      pointerEvents="none"
      className="absolute inset-0 items-center justify-center bg-brand"
    >
      <AnimatedView entering={ZoomIn.duration(550)}>
        <SplashMark />
      </AnimatedView>

      <View className="mt-6 flex-row items-baseline">
        <AppText weight="bold" family="numeric" className="text-4xl text-white">
          D.
        </AppText>
        <AppText weight="medium" family="numeric" className="text-4xl text-brand-mint">
          Coffee
        </AppText>
      </View>

      {/* Letter spacing is also applied after the final character, so the
          glyphs sit 1.5px left of true centre. Cancel the trailing gap. */}
      <AppText
        weight="semibold"
        className="mt-3 text-[10.5px] uppercase tracking-[3px] text-white/60"
        style={{ marginRight: -3 }}
      >
        Specialty Roasters · Est. 2019
      </AppText>
    </AnimatedView>
  );
}
