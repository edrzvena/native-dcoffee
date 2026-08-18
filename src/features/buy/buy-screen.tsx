import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BOTTOM_NAV_HEIGHT } from '@/src/components/navigation/bottom-nav';
import { AppText, SearchField } from '@/src/components/ui';
import { CATEGORIES, DEFAULT_CATEGORY } from '@/src/data/categories';
import { getMenuByCategory } from '@/src/data/menu';
import { USER } from '@/src/data/profile';
import { MenuRow } from '@/src/features/menu/components/menu-row';
import { useOrderActions } from '@/src/hooks/use-order-actions';
import type { CategoryId } from '@/src/types';
import { CategoryChips } from './components/category-chips';

const CATEGORY_IDS = CATEGORIES.map((category) => category.id);

function isCategoryId(value: unknown): value is CategoryId {
  return typeof value === 'string' && CATEGORY_IDS.includes(value as CategoryId);
}

export function BuyScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ category?: string }>();
  const { openItem } = useOrderActions();

  // The Home category rail deep-links here with a preselected category.
  const [category, setCategory] = useState<CategoryId>(
    isCategoryId(params.category) ? params.category : DEFAULT_CATEGORY,
  );
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const items = getMenuByCategory(category);
    const needle = query.trim().toLowerCase();
    if (!needle) return items;

    return items.filter((item) =>
      `${item.name} ${item.origin} ${item.notes}`.toLowerCase().includes(needle),
    );
  }, [category, query]);

  return (
    <View className="flex-1 bg-canvas">
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: BOTTOM_NAV_HEIGHT + 44,
        }}
      >
        <View className="px-5">
          <AppText weight="semibold" className="text-xs text-brand">
            The menu · {USER.store}
          </AppText>
          <AppText weight="extrabold" className="mt-0.5 text-[26px] leading-[34px]">
            Order a coffee
          </AppText>
          <SearchField
            placeholder="Search drinks, origins, roasts…"
            value={query}
            onChangeText={setQuery}
            className="mt-3.5"
          />
        </View>

        <View className="py-4">
          <CategoryChips selected={category} onSelect={setCategory} />
        </View>

        <View className="gap-3 px-5">
          {results.map((item) => (
            <MenuRow key={item.id} item={item} onPress={openItem} variant="detailed" />
          ))}

          {results.length === 0 ? (
            <AppText className="py-14 text-center text-sm text-muted">
              No drinks match “{query.trim()}”.
            </AppText>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}
