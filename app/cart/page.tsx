"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { getCartLines, getCartSubtotal } from "@/lib/utils/cart";
import { CartList } from "@/components/cart/cart-list";
import { CartSummary } from "@/components/cart/cart-summary";
import { EmptyCartState } from "@/components/cart/empty-cart-state";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const lines = getCartLines(items);
  const subtotal = getCartSubtotal(lines);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8 lg:py-16">
      <h1 className="font-heading text-4xl font-semibold text-foreground">Your cart</h1>

      {lines.length === 0 ? (
        <div className="mt-8">
          <EmptyCartState />
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-6">
          <CartList lines={lines} />
          <CartSummary subtotal={subtotal} />
          <Link
            href="/checkout"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
          >
            Proceed to checkout
          </Link>
        </div>
      )}
    </div>
  );
}
