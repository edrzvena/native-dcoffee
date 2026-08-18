export interface LoyaltyState {
  points: number;
  nextRewardAt: number;
  tier: string;
}

export interface OrderHistoryEntry {
  id: string;
  month: string;
  day: string;
  items: string;
  total: string;
  /** Menu item reordered when tapping "Reorder". */
  reorderItemId: string;
}

export interface SettingsRow {
  id: string;
  label: string;
  sub: string;
  iconBg: string;
  iconFg: string;
}

export const USER = {
  name: 'Dara Mercer',
  initials: 'DM',
  subtitle: 'Gold member · since 2021',
  store: 'Mill District',
} as const;

export const LOYALTY: LoyaltyState = {
  points: 240,
  nextRewardAt: 360,
  tier: 'GOLD',
};

/** Points earned per dollar spent. */
export const POINTS_PER_DOLLAR = 5;

export const RECENT_ORDER_IDS: { itemId: string; sub: string }[] = [
  { itemId: 'flatwhite', sub: 'M · Oat · Double' },
  { itemId: 'nitro', sub: 'L · No milk · Iced' },
  { itemId: 'cortado', sub: 'M · Whole · Double' },
];

export const RECOMMENDED_IDS = ['guji', 'cardamom', 'nitro'];

export const FAVORITE_IDS: { itemId: string; sub: string }[] = [
  { itemId: 'flatwhite', sub: 'House blend · med-dark' },
  { itemId: 'guji', sub: 'Ethiopia · light roast' },
];

export const ORDER_HISTORY: OrderHistoryEntry[] = [
  {
    id: 'h1',
    month: 'AUG',
    day: '01',
    items: 'Flat White · Maple Oat Cortado',
    total: '$10.00',
    reorderItemId: 'flatwhite',
  },
  {
    id: 'h2',
    month: 'JUL',
    day: '29',
    items: 'Nitro Cold Brew',
    total: '$5.40',
    reorderItemId: 'nitro',
  },
  {
    id: 'h3',
    month: 'JUL',
    day: '24',
    items: 'Guji Highlands V60 · Cappuccino',
    total: '$10.20',
    reorderItemId: 'guji',
  },
];

export const SETTINGS_ROWS: SettingsRow[] = [
  {
    id: 'payment',
    label: 'Payment methods',
    sub: 'Visa ···· 4471 · Apple Pay',
    iconBg: '#E7F1EB',
    iconFg: '#0E4D3C',
  },
  {
    id: 'pickup',
    label: 'Pickup location',
    sub: 'D. Coffee · Mill District',
    iconBg: '#EEF3F1',
    iconFg: '#134E4A',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    sub: 'Order ready · new seasonal drops',
    iconBg: '#EEF3F1',
    iconFg: '#134E4A',
  },
  {
    id: 'help',
    label: 'Help & sign out',
    sub: 'FAQ · contact the roastery',
    iconBg: '#F1F2EF',
    iconFg: '#6B746F',
  },
];
