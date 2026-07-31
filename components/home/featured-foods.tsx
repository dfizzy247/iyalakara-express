import { products } from "@/lib/data/menu";
import { ProductGrid } from "@/components/product/product-grid";

export function FeaturedFoods() {
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <section className="bg-iyalakara-green-100">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
        <h2 className="font-heading text-3xl font-semibold text-foreground">
          Featured favorites
        </h2>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Customer favorites and our signature breakfast combos.
        </p>
        <div className="mt-8">
          <ProductGrid products={featuredProducts} />
        </div>
      </div>
    </section>
  );
}
