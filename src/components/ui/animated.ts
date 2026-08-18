import { cssInterop } from 'nativewind';
import Animated from 'react-native-reanimated';

/**
 * `Animated.View` is not one of the components NativeWind registers for
 * `className` interop out of the box, so it has to be registered by hand.
 *
 * Use the value `cssInterop` *returns* rather than registering in place and
 * exporting the original. Registering only adds the component to a lookup map
 * that NativeWind's JSX wrapper consults, and on native that lookup did not
 * resolve — which is why classes on hand-registered components silently
 * vanished on device while still working on web. The returned component is the
 * interop wrapper itself, so it applies regardless of the map.
 *
 * Always import this instead of using `Animated.View` directly.
 */
export const AnimatedView = cssInterop(Animated.View, { className: 'style' });
