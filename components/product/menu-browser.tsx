"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, products } from "@/lib/data/menu";
import { CategorySection } from "@/components/product/category-section";
import { ProductGrid } from "@/components/product/product-grid";

export function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const isFiltering = query.trim() !== "" || selectedCategory !== "all";

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.categorySlug === selectedCategory;
      const matchesQuery =
        normalizedQuery === "" || product.name.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <label htmlFor="menu-search" className="text-sm font-medium text-foreground">
          Search the menu
        </label>
        <div className="relative max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. akara, zobo, bread"
            className="h-11 w-full rounded-md border border-input bg-background pl-10 pr-4 text-base text-foreground placeholder:text-muted-foreground focus-ring"
          />
        </div>
      </div>

      <div
        role="group"
        aria-label="Filter by category"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`h-11 rounded-full px-4 text-sm font-medium transition-colors focus-ring ${
            selectedCategory === "all"
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-background text-foreground hover:bg-muted"
          }`}
        >
          All
        </button>
        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            aria-pressed={selectedCategory === category.slug}
            onClick={() => setSelectedCategory(category.slug)}
            className={`h-11 rounded-full px-4 text-sm font-medium transition-colors focus-ring ${
              selectedCategory === category.slug
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-background text-foreground hover:bg-muted"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {isFiltering ? (
        filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} prioritizeFirst />
        ) : (
          <p className="rounded-lg border border-border bg-card py-12 text-center text-muted-foreground">
            No products match your search. Try a different term or category.
          </p>
        )
      ) : (
        <div className="flex flex-col gap-12">
          {categories.map((category, index) => (
            <CategorySection
              key={category.slug}
              category={category}
              products={products.filter((product) => product.categorySlug === category.slug)}
              prioritizeFirst={index === 0}
            />
          ))}
        </div>
      )}
    </div>
  );
}
