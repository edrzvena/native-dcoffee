import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import type { MenuItem } from '@/src/types';

const CONFIRM_MS = 1150;
const TOAST_MS = 3200;

interface OverlayContextValue {
  /** Item shown in the customization sheet, or null when closed. */
  detailItem: MenuItem | null;
  isCartOpen: boolean;
  /** Drink name shown in the "Added to your cart" splash, or null. */
  confirmName: string | null;
  isToastVisible: boolean;
  openDetail: (item: MenuItem) => void;
  closeDetail: () => void;
  openCart: () => void;
  closeCart: () => void;
  flashConfirm: (name: string) => void;
  showToast: () => void;
}

const OverlayContext = createContext<OverlayContextValue | null>(null);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setCartOpen] = useState(false);
  const [confirmName, setConfirmName] = useState<string | null>(null);
  const [isToastVisible, setToastVisible] = useState(false);

  const confirmTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (confirmTimer.current) clearTimeout(confirmTimer.current);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const flashConfirm = useCallback((name: string) => {
    setConfirmName(name);
    if (confirmTimer.current) clearTimeout(confirmTimer.current);
    confirmTimer.current = setTimeout(() => setConfirmName(null), CONFIRM_MS);
  }, []);

  const showToast = useCallback(() => {
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), TOAST_MS);
  }, []);

  const value = useMemo<OverlayContextValue>(
    () => ({
      detailItem,
      isCartOpen,
      confirmName,
      isToastVisible,
      openDetail: setDetailItem,
      closeDetail: () => setDetailItem(null),
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      flashConfirm,
      showToast,
    }),
    [detailItem, isCartOpen, confirmName, isToastVisible, flashConfirm, showToast],
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}

export function useOverlay(): OverlayContextValue {
  const context = useContext(OverlayContext);
  if (!context) throw new Error('useOverlay must be used inside <OverlayProvider>');
  return context;
}
