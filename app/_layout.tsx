import '../global.css';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { AppOverlays } from '@/src/features/app-overlays';
import { CartProvider } from '@/src/store/cart-store';
import { OverlayProvider } from '@/src/store/overlay-store';
import { appFonts } from '@/src/theme';

// Rejects if the splash screen has already been dismissed (common on Fast
// Refresh in Expo Go); swallow it so it never surfaces as an unhandled rejection.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(appFonts);

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CartProvider>
          <OverlayProvider>
            <View className="flex-1 bg-canvas">
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(tabs)" />
              </Stack>
              <AppOverlays />
            </View>
            <StatusBar style="dark" />
          </OverlayProvider>
        </CartProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
