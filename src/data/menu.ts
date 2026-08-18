import type { CategoryId, MenuItem } from '@/src/types';

/** Dummy catalogue — swap this module for an API client when a backend exists. */
export const MENU: MenuItem[] = [
  {
    id: 'guji',
    name: 'Guji Highlands V60',
    category: 'filter',
    price: 5.6,
    origin: 'ETHIOPIA · GUJI · 2050 MASL',
    roast: 'Light',
    notes: 'Jasmine, bergamot & warm stone fruit.',
  },
  {
    id: 'chemex',
    name: 'Chemex Batch',
    category: 'filter',
    price: 4.4,
    origin: 'COLOMBIA · NARIÑO',
    roast: 'Medium',
    notes: 'Cocoa, caramel & red apple.',
  },
  {
    id: 'kalita',
    name: 'Kalita Wave',
    category: 'filter',
    price: 5.2,
    origin: 'KENYA · NYERI · AA',
    roast: 'Light',
    notes: 'Blackcurrant, tomato leaf & cane sugar.',
  },
  {
    id: 'cortado',
    name: 'Cortado',
    category: 'espresso',
    price: 4.2,
    origin: 'GUATEMALA · HUEHUETENANGO',
    roast: 'Medium',
    notes: 'Toffee, toasted almond & cocoa.',
  },
  {
    id: 'flatwhite',
    name: 'Flat White',
    category: 'espresso',
    price: 4.8,
    origin: 'HOUSE BLEND · THE EMBER',
    roast: 'Med-Dark',
    notes: 'Milk chocolate & hazelnut, silky micro-foam.',
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'espresso',
    price: 4.6,
    origin: 'HOUSE BLEND · THE EMBER',
    roast: 'Med-Dark',
    notes: 'Brown sugar, walnut & dark cocoa dust.',
  },
  {
    id: 'espressotonic',
    name: 'Espresso Tonic',
    category: 'espresso',
    price: 5.2,
    origin: 'BRAZIL · CERRADO',
    roast: 'Medium',
    notes: 'Citrus, effervescent & lightly sweet.',
  },
  {
    id: 'mocha',
    name: 'Dark Mocha',
    category: 'espresso',
    price: 5.4,
    origin: 'SINGLE-ORIGIN 70% CACAO',
    roast: 'Dark',
    notes: 'Bitter cocoa, fudge & espresso depth.',
  },
  {
    id: 'coldbrew',
    name: 'Slow-Steep Cold Brew',
    category: 'coldbrew',
    price: 4.8,
    origin: '18-HOUR STEEP · PERU',
    roast: 'Medium',
    notes: 'Dark chocolate, molasses & low acidity.',
  },
  {
    id: 'nitro',
    name: 'Nitro Cold Brew',
    category: 'coldbrew',
    price: 5.4,
    origin: 'NITROGEN DRAFT · PERU',
    roast: 'Medium',
    notes: 'Cascading, creamy & impossibly smooth.',
  },
  {
    id: 'cbtonic',
    name: 'Cold Brew Tonic',
    category: 'coldbrew',
    price: 5.6,
    origin: 'COLD BREW + BOTANICAL TONIC',
    roast: 'Medium',
    notes: 'Herbal, bright & long on the finish.',
  },
  {
    id: 'cardamom',
    name: 'Honey Cardamom Latte',
    category: 'seasonal',
    price: 5.8,
    origin: "SEASONAL · AUTUMN '26",
    roast: 'Med-Dark',
    notes: 'Wildflower honey, green cardamom & steamed milk.',
  },
  {
    id: 'maple',
    name: 'Maple Oat Cortado',
    category: 'seasonal',
    price: 5.2,
    origin: "SEASONAL · AUTUMN '26",
    roast: 'Medium',
    notes: 'Grade-A maple with oat cream.',
  },
  {
    id: 'barley',
    name: 'Toasted Barley Cold Brew',
    category: 'seasonal',
    price: 5.6,
    origin: "SEASONAL · AUTUMN '26",
    roast: 'Medium',
    notes: 'Toasted grain, malt & clean sweetness.',
  },
];

const MENU_BY_ID = new Map(MENU.map((item) => [item.id, item]));

export function getMenuItem(id: string): MenuItem | undefined {
  return MENU_BY_ID.get(id);
}

/** Throws on unknown ids — use for hard-coded ids owned by the app itself. */
export function requireMenuItem(id: string): MenuItem {
  const item = MENU_BY_ID.get(id);
  if (!item) throw new Error(`Unknown menu item: ${id}`);
  return item;
}

export function getMenuByCategory(category: CategoryId): MenuItem[] {
  return MENU.filter((item) => item.category === category);
}
