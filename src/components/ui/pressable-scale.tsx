import { useState } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

export interface PressableScaleProps extends Omit<PressableProps, 'style'> {
  /** Scale applied while pressed. Mirrors the mock's `:active` transforms. */
  activeScale?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Pressable that dips slightly while held — the app's standard tap feedback.
 *
 * Deliberately a plain `Pressable` rather than a Reanimated one. NativeWind
 * ships built-in `className` interop for React Native's core components; a
 * component built by `Animated.createAnimatedComponent` has none, and the
 * manual `cssInterop` registration for it did not take effect on native. Every
 * class on this element was dropped on Android and iOS while still working on
 * web, where react-native-web forwards `className` to the DOM and the real
 * stylesheet applies. That broke MenuRow, FavoriteRow, Chip, SettingsList,
 * CategoryRail, the tab bar and every button at once.
 */
export function PressableScale({
  activeScale = 0.96,
  className,
  style,
  onPressIn,
  onPressOut,
  ...rest
}: PressableScaleProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      className={className}
      style={[style, pressed ? { transform: [{ scale: activeScale }] } : null]}
      onPressIn={(event) => {
        setPressed(true);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setPressed(false);
        onPressOut?.(event);
      }}
      {...rest}
    />
  );
}
