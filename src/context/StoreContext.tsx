"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { CartItem, Product, ProductVariant } from "@/lib/types";

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "info";
}

export interface EventRegistration {
  eventSlug: string;
  name: string;
  phone: string;
  guests: number;
  passCode: string;
  createdAt: string;
}

interface StoreContextValue {
  cart: CartItem[];
  buyNowItem: CartItem | null;
  cartOpen: boolean;
  totalItems: number;
  subtotal: number;
  totalSavings: number;
  rsvps: Record<string, EventRegistration>;
  toasts: ToastMessage[];
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  setBuyNow: (product: Product, variant: ProductVariant, quantity?: number) => void;
  clearBuyNow: () => void;
  updateQuantity: (productId: string, variantId: string, delta: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  registerForEvent: (eventSlug: string, name: string, phone: string, guests: number) => EventRegistration;
  showToast: (text: string, tone?: "success" | "info") => void;
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "awadh_hindigenous_cart_v1";
const RSVP_STORAGE_KEY = "awadh_hindigenous_rsvps_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [buyNowItem, setBuyNowItem] = useState<CartItem | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [rsvps, setRsvps] = useState<Record<string, EventRegistration>>({});
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedRsvps = localStorage.getItem(RSVP_STORAGE_KEY);
      if (savedRsvps) setRsvps(JSON.parse(savedRsvps));
    } catch {
      // Ignore storage errors in restricted contexts
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(rsvps));
    } catch {
      // Ignore
    }
  }, [rsvps, hydrated]);

  const showToast = useCallback((text: string, tone: "success" | "info" = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            hindiName: product.hindiName,
            image: product.image,
            variantId: variant.id,
            variantLabel: variant.label,
            price: variant.price,
            mrp: variant.mrp,
            quantity,
          },
        ];
      });
      showToast(`Added "${product.name}" to your pooja bag`);
    },
    [showToast]
  );

  const setBuyNow = useCallback((product: Product, variant: ProductVariant, quantity = 1) => {
    setBuyNowItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      hindiName: product.hindiName,
      image: product.image,
      variantId: variant.id,
      variantLabel: variant.label,
      price: variant.price,
      mrp: variant.mrp,
      quantity,
    });
  }, []);

  const clearBuyNow = useCallback(() => setBuyNowItem(null), []);

  const updateQuantity = useCallback((productId: string, variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const registerForEvent = useCallback(
    (eventSlug: string, name: string, phone: string, guests: number): EventRegistration => {
      const code = `AWD-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
      const record: EventRegistration = {
        eventSlug,
        name,
        phone,
        guests,
        passCode: code,
        createdAt: new Date().toISOString(),
      };
      setRsvps((prev) => ({ ...prev, [eventSlug]: record }));
      showToast(`Pass confirmed! Code: ${code}`);
      return record;
    },
    [showToast]
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalSavings = cart.reduce(
    (sum, item) => sum + Math.max(0, item.mrp - item.price) * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        buyNowItem,
        cartOpen,
        totalItems,
        subtotal,
        totalSavings,
        rsvps,
        toasts,
        setCartOpen,
        addToCart,
        setBuyNow,
        clearBuyNow,
        updateQuantity,
        removeFromCart,
        clearCart,
        registerForEvent,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
