import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/lib/data/menu";

export function CategoryGrid() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
        <h2 className="font-heading text-3xl font-semibold text-foreground">
          Shop by category
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const thumbnail = products.find(
              (product) => product.categorySlug === category.slug
            );

            return (
              <Link
                key={category.slug}
                href={`/menu/${category.slug}`}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-shadow hover:shadow-md focus-ring"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-muted">
                  {thumbnail ? (
                    <Image
                      src={thumbnail.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                    />
                  ) : null}
                </div>
                <div className="p-3">
                  <p className="font-medium text-card-foreground">{category.name}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
