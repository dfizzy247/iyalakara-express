"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { getCartItemCount, getCartLines, getCartSubtotal } from "@/lib/utils/cart";

// Loaded on first cart-open, so framer-motion and the cart list stay out of the
// initial bundle on every page (the header renders on all routes).
const CartDrawer = dynamic(
  () => import("@/components/cart/cart-drawer").then((mod) => mod.CartDrawer),
  { ssr: false }
);

export function CartTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const items = useCartStore((state) => state.items);
  const itemCount = getCartItemCount(items);
  const lines = getCartLines(items);
  const subtotal = getCartSubtotal(lines);

  function openCart() {
    setHasOpened(true);
    setIsOpen(true);
  }

  return (
    <>
      <button
        type="button"
        onClick={openCart}
        aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
        className="relative flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-accent hover:text-accent-foreground focus-ring"
      >
        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
        {itemCount > 0 ? (
          <span
            aria-hidden="true"
            className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-semibold text-secondary-foreground"
          >
            {itemCount}
          </span>
        ) : null}
        <span aria-live="polite" className="sr-only">
          {itemCount} item{itemCount === 1 ? "" : "s"} in cart
        </span>
      </button>

      {hasOpened ? (
        <CartDrawer
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          lines={lines}
          subtotal={subtotal}
        />
      ) : null}
    </>
  );
}
