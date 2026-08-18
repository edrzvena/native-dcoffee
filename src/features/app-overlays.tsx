import { CartPill } from '@/src/features/cart/components/cart-pill';
import { CartSheet } from '@/src/features/cart/cart-sheet';
import { AddConfirmOverlay, OrderToast, SplashOverlay } from '@/src/features/feedback';
import { ProductSheet } from '@/src/features/product/product-sheet';

/**
 * Everything that floats above the tab navigator, in paint order.
 * Kept in one place so screens never have to know about the overlay stack.
 */
export function AppOverlays() {
  return (
    <>
      <CartPill />
      <ProductSheet />
      <CartSheet />
      <OrderToast />
      <AddConfirmOverlay />
      <SplashOverlay />
    </>
  );
}
