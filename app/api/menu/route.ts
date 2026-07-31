import { NextResponse } from "next/server";
import { categories, products } from "@/lib/data/menu";

/**
 * GET /api/menu
 * Returns the full catalog, or a single category and its products when
 * `?category=<slug>` is supplied. Read-only, sourced from lib/data/menu.ts.
 */
export function GET(request: Request) {
  const categorySlug = new URL(request.url).searchParams.get("category");

  if (categorySlug) {
    const category = categories.find((c) => c.slug === categorySlug);
    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }
    return NextResponse.json({
      category,
      products: products.filter((p) => p.categorySlug === categorySlug),
    });
  }

  return NextResponse.json({ categories, products });
}
