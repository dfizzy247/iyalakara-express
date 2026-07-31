import type { Product } from "@/types/product";
import { ProductCard } from "@/components/product/product-card";

export function ProductGrid({
  products,
  prioritizeFirst = false,
}: {
  products: Product[];
  /** Set when this grid is the page's likely LCP element (e.g. first above-the-fold grid). */
  prioritizeFirst?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          priority={prioritizeFirst && index === 0}
        />
      ))}
    </div>
  );
}
