import { ScrollView, View } from 'react-native';

import { CATEGORY_ICONS } from '@/src/components/icons';
import { AppText, PressableScale } from '@/src/components/ui';
import { CATEGORIES } from '@/src/data/categories';
import type { CategoryId } from '@/src/types';

interface CategoryRailProps {
  onSelect: (id: CategoryId) => void;
}

/** Home screen shortcut into a Buy category. */
export function CategoryRail({ onSelect }: CategoryRailProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 10, paddingBottom: 4 }}
      className="-mx-5"
    >
      {CATEGORIES.map((category) => {
        const Icon = CATEGORY_ICONS[category.id];
        return (
          <PressableScale
            key={category.id}
            onPress={() => onSelect(category.id)}
            accessibilityRole="button"
            className="items-center gap-2"
          >
            <View
              className="h-16 w-16 items-center justify-center rounded-[20px]"
              style={{ backgroundColor: category.bg }}
            >
              <Icon size={30} color={category.fg} />
            </View>
            <AppText weight="semibold" className="text-xs">
              {category.label}
            </AppText>
          </PressableScale>
        );
      })}
    </ScrollView>
  );
}
