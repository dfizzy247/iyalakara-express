"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { QuantityStepper } from "@/components/product/quantity-stepper";
import { formatCurrency } from "@/lib/utils/format-currency";
import { useCartStore } from "@/store/cart-store";
import type { CartLine } from "@/lib/utils/cart";

export function CartItemRow({ line }: { line: CartLine }) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { product, quantity, lineTotal } = line;

  return (
    <li className="flex gap-4 py-4">
      <Link
        href={`/menu/${product.categorySlug}/${product.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md bg-muted focus-ring"
      >
        <Image src={product.image} alt="" fill sizes="80px" className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-1">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/menu/${product.categorySlug}/${product.slug}`}
            className="font-medium text-card-foreground hover:underline focus-ring"
          >
            {product.name}
          </Link>
          <button
            type="button"
            aria-label={`Remove ${product.name} from cart`}
            onClick={() => removeItem(product.slug)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive focus-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm text-muted-foreground">{formatCurrency(product.price)} each</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <QuantityStepper
            value={quantity}
            onChange={(next) => updateQuantity(product.slug, next)}
          />
          <p className="font-semibold text-foreground">{formatCurrency(lineTotal)}</p>
        </div>
      </div>
    </li>
  );
}
