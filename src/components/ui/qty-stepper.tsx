import { View } from 'react-native';

import { MinusIcon, PlusIcon } from '@/src/components/icons';
import { colors } from '@/src/theme';
import { AppText } from './app-text';
import { PressableScale } from './pressable-scale';

interface QtyStepperProps {
  qty: number;
  onChange: (delta: number) => void;
  size?: 'sm' | 'md';
}

/** −/+ control around a numeric quantity. `sm` is used inside cart rows. */
export function QtyStepper({ qty, onChange, size = 'md' }: QtyStepperProps) {
  const isSmall = size === 'sm';
  const button = isSmall
    ? 'h-[26px] w-[26px] border border-line bg-card'
    : 'h-[34px] w-[34px] bg-canvas';

  return (
    <View
      className={
        isSmall
          ? 'flex-row items-center gap-2'
          : 'flex-row items-center gap-0.5 rounded-full border border-line p-1'
      }
    >
      <PressableScale
        onPress={() => onChange(-1)}
        activeScale={0.9}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
        className={`items-center justify-center rounded-full ${button}`}
      >
        <MinusIcon size={isSmall ? 11 : 14} color={colors.ink} />
      </PressableScale>

      <AppText
        weight="bold"
        family="numeric"
        className={`text-center ${isSmall ? 'min-w-[16px] text-sm' : 'min-w-[24px] text-base'}`}
      >
        {qty}
      </AppText>

      <PressableScale
        onPress={() => onChange(1)}
        activeScale={0.9}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
        className={`items-center justify-center rounded-full ${button}`}
      >
        <PlusIcon size={isSmall ? 11 : 14} color={colors.ink} />
      </PressableScale>
    </View>
  );
}
