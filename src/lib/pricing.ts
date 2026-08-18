import type { CartItem, DrinkOptions, MenuItem, Size } from '@/src/types';

const SIZE_MODIFIER: Record<Size, number> = { S: -0.5, M: 0, L: 0.8 };
const SHOT_MODIFIER = { Single: -0.6, Double: 0, Triple: 0.8 } as const;
const PREMIUM_MILKS = ['Oat', 'Almond'];

/** Price of one drink with its chosen options applied. Never negative. */
export function unitPrice(item: MenuItem, options: DrinkOptions): number {
  const price =
    item.price +
    SIZE_MODIFIER[options.size] +
    SHOT_MODIFIER[options.shots] +
    (PREMIUM_MILKS.includes(options.milk) ? 0.6 : 0);

  return Math.max(price, 0);
}

/** Identity of a cart line: same drink + same options collapses into one line. */
export function cartKey(itemId: string, options: DrinkOptions): string {
  return [itemId, options.size, options.milk, options.shots, options.temp].join('|');
}

const SIZE_LABEL: Record<Size, string> = {
  S: 'Small',
  M: 'Medium',
  L: 'Large',
};

/** "Medium · Oat milk · Double · Hot" */
export function describeOptions(options: DrinkOptions): string {
  return [
    SIZE_LABEL[options.size],
    `${options.milk} milk`,
    options.shots,
    options.temp,
  ].join(' · ');
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.qty, 0);
}

export function cartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}
