import type {
  DrinkOptions,
  Milk,
  OptionChoice,
  Shots,
  Size,
  Temperature,
} from '@/src/types';

export const TEMPERATURE_OPTIONS: OptionChoice<Temperature>[] = [
  { value: 'Hot', label: 'Hot' },
  { value: 'Iced', label: 'Iced' },
];

export const SIZE_OPTIONS: OptionChoice<Size>[] = [
  { value: 'S', label: 'Small', sub: '8 oz' },
  { value: 'M', label: 'Medium', sub: '12 oz' },
  { value: 'L', label: 'Large', sub: '16 oz' },
];

export const MILK_OPTIONS: OptionChoice<Milk>[] = [
  { value: 'Whole', label: 'Whole' },
  { value: 'Oat', label: 'Oat', sub: '+$0.60' },
  { value: 'Almond', label: 'Almond', sub: '+$0.60' },
  { value: 'None', label: 'None' },
];

export const SHOT_OPTIONS: OptionChoice<Shots>[] = [
  { value: 'Single', label: 'Single', sub: '−$0.60' },
  { value: 'Double', label: 'Double', sub: 'standard' },
  { value: 'Triple', label: 'Triple', sub: '+$0.80' },
];

/** Preset applied when opening the sheet or one-tap reordering. */
export const DEFAULT_OPTIONS: DrinkOptions = {
  temp: 'Hot',
  size: 'M',
  milk: 'Oat',
  shots: 'Double',
};

export const MAX_QTY = 9;
