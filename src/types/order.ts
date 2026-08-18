export type Temperature = 'Hot' | 'Iced';
export type Size = 'S' | 'M' | 'L';
export type Milk = 'Whole' | 'Oat' | 'Almond' | 'None';
export type Shots = 'Single' | 'Double' | 'Triple';

/** The set of choices made in the customization sheet. */
export interface DrinkOptions {
  temp: Temperature;
  size: Size;
  milk: Milk;
  shots: Shots;
}

export interface CartItem extends DrinkOptions {
  /** Stable identity: menu item + the exact option combination. */
  key: string;
  itemId: string;
  name: string;
  qty: number;
  /** Price for a single unit with the chosen options applied. */
  unitPrice: number;
}

export interface OptionChoice<T extends string> {
  value: T;
  label: string;
  sub?: string;
}
