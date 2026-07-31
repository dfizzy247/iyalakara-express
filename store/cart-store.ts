import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem } from "@/types/cart";
import type { OrderConfirmation } from "@/types/order";

interface CartState {
  items: CartItem[];
  lastOrder: OrderConfirmation | null;
  addItem: (productSlug: string, quantity: number) => void;
  updateQuantity: (productSlug: string, quantity: number) => void;
  removeItem: (productSlug: string) => void;
  clearCart: () => void;
  setLastOrder: (order: OrderConfirmation) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      lastOrder: null,
      addItem: (productSlug, quantity) =>
        set((state) => {
          const existing = state.items.find((item) => item.productSlug === productSlug);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productSlug === productSlug
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          return { items: [...state.items, { productSlug, quantity }] };
        }),
      updateQuantity: (productSlug, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.productSlug !== productSlug)
              : state.items.map((item) =>
                  item.productSlug === productSlug ? { ...item, quantity } : item
                ),
        })),
      removeItem: (productSlug) =>
        set((state) => ({
          items: state.items.filter((item) => item.productSlug !== productSlug),
        })),
      clearCart: () => set({ items: [] }),
      setLastOrder: (order) => set({ lastOrder: order }),
    }),
    {
      name: "iyalakara-cart",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

/**
 * `persist` rehydrates from sessionStorage asynchronously, so the first
 * client render always sees the pre-hydration state. Pages that redirect
 * based on persisted state (e.g. confirmation's "no order" fallback) must
 * wait for this to flip true before deciding, or they'll redirect on a
 * false negative.
 */
export function useCartHasHydrated() {
  // `useSyncExternalStore` is the SSR-safe way to read the persist store's
  // hydration flag: the server snapshot is always `false`, so `persist` is
  // never touched during the production prerender (where it is unavailable),
  // and React reconciles the client value without a hydration mismatch.
  return useSyncExternalStore(
    (onStoreChange) => useCartStore.persist.onFinishHydration(onStoreChange),
    () => useCartStore.persist.hasHydrated(),
    () => false
  );
}
