import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CloseIcon } from '@/src/components/icons';
import {
  AppText,
  BottomSheet,
  DrinkThumb,
  IconButton,
  OptionCard,
  OptionRow,
  PrimaryButton,
  QtyStepper,
  SegmentedOption,
} from '@/src/components/ui';
import {
  DEFAULT_OPTIONS,
  MAX_QTY,
  MILK_OPTIONS,
  SHOT_OPTIONS,
  SIZE_OPTIONS,
  TEMPERATURE_OPTIONS,
} from '@/src/data/options';
import { useOrderActions } from '@/src/hooks/use-order-actions';
import { formatMoney } from '@/src/lib/money';
import { unitPrice } from '@/src/lib/pricing';
import { useOverlay } from '@/src/store/overlay-store';
import { colors } from '@/src/theme';
import type { DrinkOptions, MenuItem } from '@/src/types';
import { OptionGroup } from './components/option-group';

/** Drink customization sheet. Mounted once; the body remounts per item. */
export function ProductSheet() {
  const { detailItem, closeDetail } = useOverlay();

  return (
    <BottomSheet visible={detailItem !== null} onClose={closeDetail}>
      {detailItem ? (
        <ProductSheetBody key={detailItem.id} item={detailItem} onClose={closeDetail} />
      ) : null}
    </BottomSheet>
  );
}

function ProductSheetBody({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const { addCustomized } = useOrderActions();

  const [options, setOptions] = useState<DrinkOptions>(DEFAULT_OPTIONS);
  const [qty, setQty] = useState(1);

  const patch = (next: Partial<DrinkOptions>) => setOptions((current) => ({ ...current, ...next }));
  const total = unitPrice(item, options) * qty;

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 22, paddingTop: 8 }}>
        <View className="flex-row items-start gap-3.5">
          <DrinkThumb size={68} radius={18} markSize={40} />

          <View className="flex-1 pt-0.5">
            <AppText weight="extrabold" className="text-[22px] leading-7">
              {item.name}
            </AppText>
            <AppText className="mt-1 text-[11px] text-muted">{item.origin}</AppText>
            <AppText className="mt-1.5 text-[12.5px] leading-[18px] text-body">{item.notes}</AppText>
          </View>

          <IconButton size={34} onPress={onClose} accessibilityLabel="Close">
            <CloseIcon color={colors.ink} />
          </IconButton>
        </View>

        <OptionGroup title="Temperature" className="mt-6">
          {TEMPERATURE_OPTIONS.map((option) => (
            <SegmentedOption
              key={option.value}
              label={option.label}
              selected={options.temp === option.value}
              onPress={() => patch({ temp: option.value })}
            />
          ))}
        </OptionGroup>

        <OptionGroup title="Size" className="mt-5">
          {SIZE_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              label={option.label}
              sub={option.sub}
              selected={options.size === option.value}
              onPress={() => patch({ size: option.value })}
            />
          ))}
        </OptionGroup>

        {/* Two per row. The basis must leave room for the container's 10px gap
            — at 48.5% the two cells plus the gap exceed 100% on anything
            narrower than a 377dp screen, so the grid silently fell back to one
            column on most Android phones (360dp) while staying two-up on a
            desktop browser. 48% clears the gap down to ~294dp, and flexGrow
            spends the remainder so the grid lines up with the rows above. */}
        <OptionGroup title="Milk" layout="grid" className="mt-5">
          {MILK_OPTIONS.map((option) => (
            <View key={option.value} style={{ flexBasis: '48%', flexGrow: 1 }}>
              <OptionRow
                label={option.label}
                sub={option.sub}
                selected={options.milk === option.value}
                onPress={() => patch({ milk: option.value })}
              />
            </View>
          ))}
        </OptionGroup>

        <OptionGroup title="Espresso shots" className="mt-5">
          {SHOT_OPTIONS.map((option) => (
            <OptionCard
              key={option.value}
              label={option.label}
              sub={option.sub}
              selected={options.shots === option.value}
              onPress={() => patch({ shots: option.value })}
            />
          ))}
        </OptionGroup>
      </ScrollView>

      <View
        className="flex-row items-center gap-3 border-t border-divider bg-card px-5 pt-3.5"
        style={{ paddingBottom: 22 + insets.bottom }}
      >
        <QtyStepper
          qty={qty}
          onChange={(delta) => setQty((current) => Math.min(Math.max(current + delta, 1), MAX_QTY))}
        />
        <PrimaryButton
          label="Add to cart"
          trailing={formatMoney(total)}
          onPress={() => addCustomized(item, options, qty)}
          className="flex-1"
        />
      </View>
    </>
  );
}
