import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { Screen } from '@/src/components/layout';
import { AppText, SectionHeader } from '@/src/components/ui';
import { requireMenuItem } from '@/src/data/menu';
import { FAVORITE_IDS, ORDER_HISTORY } from '@/src/data/profile';
import { useOrderActions } from '@/src/hooks/use-order-actions';
import { FavoriteRow } from './components/favorite-row';
import { HistoryRow } from './components/history-row';
import { LoyaltyCard } from './components/loyalty-card';
import { ProfileHeader } from './components/profile-header';
import { SettingsList } from './components/settings-list';

export function ProfileScreen() {
  const router = useRouter();
  const { reorder } = useOrderActions();

  return (
    <Screen>
      <ProfileHeader />
      <LoyaltyCard />

      <SectionHeader
        title="Favorites"
        actionLabel="Order"
        onActionPress={() => router.push('/buy')}
        className="mb-3 mt-6"
      />
      <View className="gap-2.5">
        {FAVORITE_IDS.map(({ itemId, sub }) => (
          <FavoriteRow
            key={itemId}
            item={requireMenuItem(itemId)}
            sub={sub}
            onPress={() => reorder(itemId)}
          />
        ))}
      </View>

      <AppText weight="bold" className="mb-3 mt-7 text-base">
        Order history
      </AppText>
      <View className="gap-2.5">
        {ORDER_HISTORY.map((entry) => (
          <HistoryRow
            key={entry.id}
            entry={entry}
            onReorder={() => reorder(entry.reorderItemId)}
          />
        ))}
      </View>

      <AppText weight="bold" className="mb-3 mt-7 text-base">
        Wallet & settings
      </AppText>
      <SettingsList />
    </Screen>
  );
}
