import type { Category, CategoryId } from '@/src/types';

export const CATEGORIES: Category[] = [
  { id: 'espresso', label: 'Espresso', bg: '#E7F1EB', fg: '#0E4D3C' },
  { id: 'filter', label: 'Filter', bg: '#EEF3F1', fg: '#134E4A' },
  { id: 'coldbrew', label: 'Cold Brew', bg: '#E8F0EC', fg: '#0E7C66' },
  { id: 'seasonal', label: 'Seasonal', bg: '#EAF2EC', fg: '#3E8E5A' },
];

export const DEFAULT_CATEGORY: CategoryId = 'espresso';
