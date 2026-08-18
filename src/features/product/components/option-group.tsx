import { View } from 'react-native';

import { AppText } from '@/src/components/ui';
import type { ReactNode } from 'react';

interface OptionGroupProps {
  title: string;
  children: ReactNode;
  /** Milk options sit in a 2-column grid; everything else is a single row. */
  layout?: 'row' | 'grid';
  className?: string;
}

export function OptionGroup({ title, children, layout = 'row', className = '' }: OptionGroupProps) {
  return (
    <View className={className}>
      <AppText weight="bold" className="mb-2.5 text-[12.5px]">
        {title}
      </AppText>
      <View className={layout === 'grid' ? 'flex-row flex-wrap gap-2.5' : 'flex-row gap-2.5'}>
        {children}
      </View>
    </View>
  );
}
