import type { ReactNode } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { FadeIn, SlideInDown } from 'react-native-reanimated';

import { AnimatedView } from './animated';

interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Fraction of screen height the sheet may grow to. */
  maxHeight?: `${number}%`;
}

/** Modal sheet with a dimmed backdrop, drag handle and slide-up entrance. */
export function BottomSheet({
  visible,
  onClose,
  children,
  maxHeight = '92%',
}: BottomSheetProps) {
  if (!visible) return null;

  return (
    // `navigationBarTranslucent` is the Android counterpart to
    // `statusBarTranslucent`; without it the modal stops above the gesture bar
    // and leaves a strip of the screen behind, which web never shows.
    <Modal
      transparent
      visible
      statusBarTranslucent
      navigationBarTranslucent
      animationType="none"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        <AnimatedView entering={FadeIn.duration(220)} className="absolute inset-0">
          <Pressable
            className="flex-1 bg-ink/60"
            onPress={onClose}
            accessibilityLabel="Close"
          />
        </AnimatedView>

        <AnimatedView
          entering={SlideInDown.duration(340)}
          className="overflow-hidden rounded-t-sheet bg-card"
          style={{ maxHeight }}
        >
          <View className="items-center pb-1 pt-3">
            <View className="h-1 w-10 rounded-full bg-[#E4E7E3]" />
          </View>
          {children}
        </AnimatedView>
      </View>
    </Modal>
  );
}
