import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Screen } from '@/src/components/layout';
import { AppText, SearchField, SectionHeader } from '@/src/components/ui';
import { requireMenuItem } from '@/src/data/menu';
import { RECENT_ORDER_IDS, RECOMMENDED_IDS } from '@/src/data/profile';
import { MenuRow } from '@/src/features/menu/components/menu-row';
import { useOrderActions } from '@/src/hooks/use-order-actions';
import type { CategoryId } from '@/src/types';
import { CategoryRail } from './components/category-rail';
import { HomeHeader } from './components/home-header';
import { PromoCarousel } from './components/promo-carousel';
import { RecentDrinkCard } from './components/recent-drink-card';

export function HomeScreen() {
  const router = useRouter();
  const { openItem, reorder } = useOrderActions();

  const goToMenu = (category?: CategoryId) =>
    router.push(category ? { pathname: '/buy', params: { category } } : '/buy');

  return (
    <Screen>
      <HomeHeader />
      <SearchField placeholder="Search drinks, origins…" className="mb-5" />
      <PromoCarousel />

      <SectionHeader
        title="Order again"
        actionLabel="See all"
        onActionPress={() => goToMenu()}
        className="mb-3.5 mt-6"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12, paddingBottom: 4 }}
        className="-mx-5"
      >
        {RECENT_ORDER_IDS.map(({ itemId, sub }) => (
          <RecentDrinkCard
            key={itemId}
            item={requireMenuItem(itemId)}
            sub={sub}
            onReorder={() => reorder(itemId)}
          />
        ))}
      </ScrollView>

      <AppText weight="bold" className="mb-3.5 mt-7 text-[17px]">
        Categories
      </AppText>
      <CategoryRail onSelect={goToMenu} />

      <SectionHeader
        title="Recommended"
        actionLabel="See all"
        onActionPress={() => goToMenu()}
        className="mb-3.5 mt-6"
      />
      <View className="gap-3">
        {RECOMMENDED_IDS.map((id) => (
          <MenuRow key={id} item={requireMenuItem(id)} onPress={openItem} />
        ))}
      </View>
    </Screen>
  );
}
