import { View } from 'react-native';

import { AppText, GhostButton } from '@/src/components/ui';
import type { OrderHistoryEntry } from '@/src/data/profile';

interface HistoryRowProps {
  entry: OrderHistoryEntry;
  onReorder: () => void;
}

export function HistoryRow({ entry, onReorder }: HistoryRowProps) {
  return (
    <View className="flex-row items-center gap-3 rounded-2xl border border-line bg-card p-3.5">
      <View className="w-[42px] items-center">
        <AppText weight="semibold" className="text-[10px] text-muted">
          {entry.month}
        </AppText>
        <AppText weight="bold" family="numeric" className="text-[17px] leading-5">
          {entry.day}
        </AppText>
      </View>

      <View className="min-w-0 flex-1">
        <AppText weight="semibold" numberOfLines={1} className="text-[13.5px]">
          {entry.items}
        </AppText>
        <AppText className="mt-0.5 text-[11px] text-muted">{entry.total} · Picked up</AppText>
      </View>

      <GhostButton label="Reorder" onPress={onReorder} />
    </View>
  );
}
