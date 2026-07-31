import { products } from "@/lib/data/menu";
import type { CartItem } from "@/types/cart";
import type { Product } from "@/types/product";

export interface CartLine {
  product: Product;
  quantity: number;
  lineTotal: number;
}

export function getCartLines(items: CartItem[]): CartLine[] {
  return items.flatMap((item) => {
    const product = products.find((p) => p.slug === item.productSlug);
    if (!product) return [];
    return [{ product, quantity: item.quantity, lineTotal: product.price * item.quantity }];
  });
}

export function getCartSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}
