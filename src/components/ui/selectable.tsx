import { AppText } from './app-text';
import { PressableScale } from './pressable-scale';

const SELECTED = 'border-brand bg-brand-soft';
const UNSELECTED = 'border-line bg-card';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/** Horizontal category filter pill (Buy screen). */
export function Chip({ label, selected, onPress }: ChipProps) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={`rounded-full border px-4 py-2.5 ${
        selected ? 'border-brand bg-brand' : UNSELECTED
      }`}
    >
      <AppText weight="semibold" className={`text-[13px] ${selected ? 'text-white' : 'text-body'}`}>
        {label}
      </AppText>
    </PressableScale>
  );
}

interface SegmentedOptionProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

/** Full-width two-up segment, e.g. Hot / Iced. */
export function SegmentedOption({ label, selected, onPress }: SegmentedOptionProps) {
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.97}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      className={`flex-1 items-center rounded-xl border-[1.5px] py-3.5 ${
        selected ? SELECTED : UNSELECTED
      }`}
    >
      <AppText weight="bold" className={`text-center text-sm ${selected ? 'text-brand' : 'text-ink'}`}>
        {label}
      </AppText>
    </PressableScale>
  );
}

interface OptionCardProps {
  label: string;
  sub?: string;
  selected: boolean;
  onPress: () => void;
}

/** Stacked label + hint card, e.g. sizes and espresso shots. */
export function OptionCard({ label, sub, selected, onPress }: OptionCardProps) {
  const tone = selected ? 'text-brand' : 'text-ink';
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      className={`flex-1 items-center rounded-2xl border-[1.5px] px-1.5 py-3 ${
        selected ? SELECTED : UNSELECTED
      }`}
    >
      {/* `items-center` on the card centres each Text box; `text-center`
          centres the lines inside it once a label wraps. Both are needed. */}
      <AppText weight="bold" className={`text-center text-[14.5px] ${tone}`}>
        {label}
      </AppText>
      {sub ? (
        <AppText className={`mt-0.5 text-center text-[11px] opacity-65 ${tone}`}>{sub}</AppText>
      ) : null}
    </PressableScale>
  );
}

interface OptionRowProps {
  label: string;
  sub?: string;
  selected: boolean;
  onPress: () => void;
}

/** Label-left / hint-right row used in the milk grid. */
export function OptionRow({ label, sub, selected, onPress }: OptionRowProps) {
  const tone = selected ? 'text-brand' : 'text-ink';
  return (
    <PressableScale
      onPress={onPress}
      activeScale={0.97}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      className={`flex-1 flex-row items-center justify-between rounded-2xl border-[1.5px] px-3.5 py-3.5 ${
        selected ? SELECTED : UNSELECTED
      }`}
    >
      <AppText weight="semibold" className={`text-sm ${tone}`}>
        {label}
      </AppText>
      {sub ? (
        <AppText weight="semibold" className={`text-[11px] opacity-70 ${tone}`}>
          {sub}
        </AppText>
      ) : null}
    </PressableScale>
  );
}
