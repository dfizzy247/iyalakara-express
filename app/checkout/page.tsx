"use client";

import { useCartStore } from "@/store/cart-store";
import { getCartLines } from "@/lib/utils/cart";
import { EmptyCartState } from "@/components/cart/empty-cart-state";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const lines = getCartLines(items);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8 lg:py-16">
      <h1 className="font-heading text-4xl font-semibold text-foreground">Checkout</h1>

      {lines.length === 0 ? (
        <div className="mt-8">
          <EmptyCartState />
        </div>
      ) : (
        <div className="mt-8">
          <CheckoutForm />
        </div>
      )}
    </div>
  );
}
