import type { ReactNode } from 'react';
import { ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BOTTOM_NAV_HEIGHT } from '@/src/components/navigation/bottom-nav';

interface ScreenProps extends Pick<ScrollViewProps, 'stickyHeaderIndices'> {
  children: ReactNode;
  /** Set false when the screen manages its own horizontal padding. */
  padded?: boolean;
}

/** Scrollable screen body that clears the status bar and the floating tab bar. */
export function Screen({ children, padded = true, ...scrollProps }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: BOTTOM_NAV_HEIGHT + 44,
          paddingHorizontal: padded ? 20 : 0,
        }}
        {...scrollProps}
      >
        {children}
      </ScrollView>
    </View>
  );
}
