import { useCallback } from 'react';

import { DEFAULT_OPTIONS } from '@/src/data/options';
import { getMenuItem } from '@/src/data/menu';
import { unitPrice } from '@/src/lib/pricing';
import { useCart } from '@/src/store/cart-store';
import { useOverlay } from '@/src/store/overlay-store';
import type { DrinkOptions, MenuItem } from '@/src/types';

/**
 * Cross-cutting order actions — the only place that knows how the cart and the
 * overlay layer coordinate. Screens call these instead of touching both stores.
 */
export function useOrderActions() {
  const { addToCart, clearCart } = useCart();
  const { openDetail, closeDetail, closeCart, flashConfirm, showToast } = useOverlay();

  /** Open the customization sheet for a menu item. */
  const openItem = useCallback((item: MenuItem) => openDetail(item), [openDetail]);

  /** One-tap add with default options, used by "order again" / favorites. */
  const reorder = useCallback(
    (itemId: string) => {
      const item = getMenuItem(itemId);
      if (!item) return;

      addToCart({
        item,
        options: DEFAULT_OPTIONS,
        qty: 1,
        unitPrice: unitPrice(item, DEFAULT_OPTIONS),
      });
      flashConfirm(item.name);
    },
    [addToCart, flashConfirm],
  );

  /** Add from the customization sheet, then close it. */
  const addCustomized = useCallback(
    (item: MenuItem, options: DrinkOptions, qty: number) => {
      addToCart({ item, options, qty, unitPrice: unitPrice(item, options) });
      closeDetail();
      flashConfirm(item.name);
    },
    [addToCart, closeDetail, flashConfirm],
  );

  const checkout = useCallback(() => {
    clearCart();
    closeCart();
    showToast();
  }, [clearCart, closeCart, showToast]);

  return { openItem, reorder, addCustomized, checkout };
}
