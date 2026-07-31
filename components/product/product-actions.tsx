"use client";

import { useState } from "react";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { useCartStore } from "@/store/cart-store";

export function ProductActions({ productSlug }: { productSlug: string }) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="flex items-center gap-4">
      <QuantityStepper value={quantity} onChange={setQuantity} />
      <AddToCartButton
        quantity={quantity}
        onAddToCart={(addedQuantity) => addItem(productSlug, addedQuantity)}
      />
    </div>
  );
}
