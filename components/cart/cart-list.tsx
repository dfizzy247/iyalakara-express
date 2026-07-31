import type { CartLine } from "@/lib/utils/cart";
import { CartItemRow } from "@/components/cart/cart-item-row";

export function CartList({ lines }: { lines: CartLine[] }) {
  return (
    <ul aria-label="Cart items" className="divide-y divide-border">
      {lines.map((line) => (
        <CartItemRow key={line.product.slug} line={line} />
      ))}
    </ul>
  );
}
