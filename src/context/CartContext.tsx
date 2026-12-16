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
  addToCart: (product: Product, unit?: QuantityUnit) => void;
  removeFromCart: (productId: string, unit: QuantityUnit) => void;
  updateQuantity: (
    productId: string,
    unit: QuantityUnit,
    quantity: number
  ) => void;
  updateUnit: (
    productId: string,
    fromUnit: QuantityUnit,
    toUnit: QuantityUnit
  ) => void;
  clearCart: () => void;
  getItem: (productId: string, unit: QuantityUnit) => CartItem | undefined;
  getItemsByProduct: (productId: string) => CartItem[];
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
    (product: Product, unit?: QuantityUnit) => {
      const targetUnit = unit ?? product.defaultUnit;
      setItems((prev) => {
        const existing = prev.find(
          (item) =>
            item.product.id === product.id && item.unit === targetUnit
        );
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id && item.unit === targetUnit
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...prev,
          {
            product,
            quantity: 1,
            unit: targetUnit,
          },
        ];
      });
      showToast(`Added ${product.name} (${targetUnit}) to cart`);
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, unit: QuantityUnit) => {
      setItems((prev) =>
        prev.filter(
          (item) => !(item.product.id === productId && item.unit === unit)
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, unit: QuantityUnit, quantity: number) => {
      if (quantity <= 0) {
        setItems((prev) =>
          prev.filter(
            (item) => !(item.product.id === productId && item.unit === unit)
          )
        );
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.unit === unit
            ? { ...item, quantity: Math.min(100000, Math.floor(quantity)) }
            : item
        )
      );
    },
    []
  );

  const updateUnit = useCallback(
    (productId: string, fromUnit: QuantityUnit, toUnit: QuantityUnit) => {
      if (fromUnit === toUnit) return;
      setItems((prev) => {
        const source = prev.find(
          (item) => item.product.id === productId && item.unit === fromUnit
        );
        if (!source) return prev;

        const targetExists = prev.find(
          (item) => item.product.id === productId && item.unit === toUnit
        );

        if (targetExists) {
          // Merge quantities if the destination unit already exists for this product
          return prev
            .filter(
              (item) =>
                !(item.product.id === productId && item.unit === fromUnit)
            )
            .map((item) =>
              item.product.id === productId && item.unit === toUnit
                ? {
                    ...item,
                    quantity: Math.min(100000, item.quantity + source.quantity),
                  }
                : item
            );
        }

        return prev.map((item) =>
          item.product.id === productId && item.unit === fromUnit
            ? { ...item, unit: toUnit }
            : item
        );
      });
    },
    []
  );

  const clearCart = useCallback(() => setItems([]), []);

  const getItem = useCallback(
    (productId: string, unit: QuantityUnit) =>
      items.find(
        (item) => item.product.id === productId && item.unit === unit
      ),
    [items]
  );

  const getItemsByProduct = useCallback(
    (productId: string) =>
      items.filter((item) => item.product.id === productId),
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
    getItemsByProduct,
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
