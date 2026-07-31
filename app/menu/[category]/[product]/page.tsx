import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, products } from "@/lib/data/menu";
import { formatCurrency } from "@/lib/utils/format-currency";
import { ProductActions } from "@/components/product/product-actions";

export function generateStaticParams() {
  return products.map((product) => ({
    category: product.categorySlug,
    product: product.slug,
  }));
}

type ProductPageProps = {
  params: Promise<{ category: string; product: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { category: categorySlug, product: productSlug } = await params;
  const product = products.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );

  if (!product) {
    return {};
  }

  return {
    title: `${product.name} | Ìyálákàrà Express`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category: categorySlug, product: productSlug } = await params;
  const category = categories.find((c) => c.slug === categorySlug);
  const product = products.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );

  if (!category || !product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
      <Link
        href={`/menu/${category.slug}`}
        className="text-sm font-medium text-primary hover:underline focus-ring"
      >
        ← Back to {category.name}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image}
            alt={product.description}
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-heading text-3xl font-semibold text-foreground">
            {product.name}
          </h1>
          <p className="text-lg text-muted-foreground">{product.description}</p>
          <p className="text-2xl font-semibold text-primary">
            {formatCurrency(product.price)}
          </p>
          <div className="mt-2">
            <ProductActions productSlug={product.slug} />
          </div>
        </div>
      </div>
    </div>
  );
}
