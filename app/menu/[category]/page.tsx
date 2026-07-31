import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, products } from "@/lib/data/menu";
import { ProductGrid } from "@/components/product/product-grid";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = categories.find((c) => c.slug === categorySlug);

  if (!category) {
    return {};
  }

  return {
    title: `${category.name} | Ìyálákàrà Express`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = categories.find((c) => c.slug === categorySlug);

  if (!category) {
    notFound();
  }

  const categoryProducts = products.filter(
    (product) => product.categorySlug === category.slug
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
      <h1 className="font-heading text-4xl font-semibold text-foreground">
        {category.name}
      </h1>
      <p className="mt-2 max-w-xl text-muted-foreground">{category.description}</p>
      <div className="mt-8">
        <ProductGrid products={categoryProducts} prioritizeFirst />
      </div>
    </div>
  );
}
