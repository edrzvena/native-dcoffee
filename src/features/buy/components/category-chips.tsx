import { ScrollView } from 'react-native';

import { Chip } from '@/src/components/ui';
import { CATEGORIES } from '@/src/data/categories';
import type { CategoryId } from '@/src/types';

interface CategoryChipsProps {
  selected: CategoryId;
  onSelect: (id: CategoryId) => void;
}

export function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 9 }}
    >
      {CATEGORIES.map((category) => (
        <Chip
          key={category.id}
          label={category.label}
          selected={selected === category.id}
          onPress={() => onSelect(category.id)}
        />
      ))}
    </ScrollView>
  );
}
