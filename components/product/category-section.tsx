import Link from "next/link";
import type { Category, Product } from "@/types/product";
import { ProductGrid } from "@/components/product/product-grid";

export function CategorySection({
  category,
  products,
  prioritizeFirst = false,
}: {
  category: Category;
  products: Product[];
  prioritizeFirst?: boolean;
}) {
  return (
    <section aria-labelledby={`category-${category.slug}`} className="scroll-mt-20">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id={`category-${category.slug}`}
          className="font-heading text-2xl font-semibold text-foreground"
        >
          {category.name}
        </h2>
        <Link
          href={`/menu/${category.slug}`}
          className="text-sm font-medium text-primary hover:underline focus-ring"
        >
          View all
        </Link>
      </div>
      <p className="mt-1 text-muted-foreground">{category.description}</p>
      <div className="mt-6">
        <ProductGrid products={products} prioritizeFirst={prioritizeFirst} />
      </div>
    </section>
  );
}
