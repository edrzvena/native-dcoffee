export interface Banner {
  id: string;
  tag: string;
  title: string;
  sub: string;
  /** Two-stop gradient, rendered top-left → bottom-right. */
  gradient: [string, string];
}

export const BANNERS: Banner[] = [
  {
    id: 'bogo',
    tag: 'PROMO',
    title: 'Buy 1 Get 1 — Guji V60',
    sub: 'Every Friday, all day long',
    gradient: ['#0E4D3C', '#17795A'],
  },
  {
    id: 'members',
    tag: 'MEMBERS',
    title: 'Free pickup over $15',
    sub: 'Auto-applied at checkout',
    gradient: ['#134E4A', '#0E7C66'],
  },
  {
    id: 'autumn',
    tag: 'NEW',
    title: 'Autumn menu is here',
    sub: 'Honey Cardamom Latte & more',
    gradient: ['#1B5E3A', '#3E8E5A'],
  },
];

export const BANNER_ROTATE_MS = 4000;
