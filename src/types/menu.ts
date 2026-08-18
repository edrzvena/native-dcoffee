export type CategoryId = 'espresso' | 'filter' | 'coldbrew' | 'seasonal';

export type RoastLevel = 'Light' | 'Medium' | 'Med-Dark' | 'Dark';

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  /** Base price in USD, before customization modifiers. */
  price: number;
  origin: string;
  roast: RoastLevel;
  notes: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  bg: string;
  fg: string;
}
