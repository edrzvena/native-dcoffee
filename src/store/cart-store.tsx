import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import { POINTS_PER_DOLLAR } from '@/src/data/profile';
import { cartCount, cartKey, cartSubtotal } from '@/src/lib/pricing';
import type { CartItem, DrinkOptions, MenuItem } from '@/src/types';

interface AddToCartInput {
  item: MenuItem;
  options: DrinkOptions;
  qty: number;
  unitPrice: number;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  /** Loyalty points this order would earn. */
  earnedPoints: number;
  isEmpty: boolean;
  addToCart: (input: AddToCartInput) => void;
  changeQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback(({ item, options, qty, unitPrice }: AddToCartInput) => {
    const key = cartKey(item.id, options);

    setItems((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, qty: line.qty + qty } : line,
        );
      }
      return [...current, { key, itemId: item.id, name: item.name, qty, unitPrice, ...options }];
    });
  }, []);

  const changeQty = useCallback((key: string, delta: number) => {
    setItems((current) =>
      current
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((current) => current.filter((line) => line.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const subtotal = cartSubtotal(items);
    return {
      items,
      count: cartCount(items),
      subtotal,
      earnedPoints: Math.round(subtotal * POINTS_PER_DOLLAR),
      isEmpty: items.length === 0,
      addToCart,
      changeQty,
      removeItem,
      clearCart,
    };
  }, [items, addToCart, changeQty, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside <CartProvider>');
  return context;
}
