"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CartItem, Product, QuantityUnit } from "@/types";

interface ToastMessage {
  id: number;
  text: string;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  isDrawerOpen: boolean;
  toast: ToastMessage | null;
  dismissToast: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateUnit: (productId: string, unit: QuantityUnit) => void;
  clearCart: () => void;
  getItem: (productId: string) => CartItem | undefined;
}

const STORAGE_KEY = "narayanan_traders_cart_v2";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore invalid localStorage state
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const addToCart = useCallback(
    (product: Product) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...prev,
          {
            product,
            quantity: 1,
            unit: product.defaultUnit,
          },
        ];
      });
      showToast(`Added ${product.name} to enquiry cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(100000, Math.floor(quantity)) }
          : item
      )
    );
  }, []);

  const updateUnit = useCallback((productId: string, unit: QuantityUnit) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, unit } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const getItem = useCallback(
    (productId: string) => items.find((item) => item.product.id === productId),
    [items]
  );

  const totalItems = useMemo(() => items.length, [items]);

  const value: CartContextValue = {
    items,
    totalItems,
    isDrawerOpen,
    toast,
    dismissToast,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addToCart,
    removeFromCart,
    updateQuantity,
    updateUnit,
    clearCart,
    getItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
