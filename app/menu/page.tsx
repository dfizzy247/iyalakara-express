import type { Metadata } from "next";
import { MenuBrowser } from "@/components/product/menu-browser";

export const metadata: Metadata = {
  title: "Menu | Ìyálákàrà Express",
  description: "Browse the full Ìyálákàrà Express menu by category, or search for a specific item.",
};

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
      <h1 className="font-heading text-4xl font-semibold text-foreground">Menu</h1>
      <p className="mt-2 max-w-xl text-muted-foreground">
        Everything on offer, organized by category. Search or filter to narrow it down.
      </p>
      <div className="mt-8">
        <MenuBrowser />
      </div>
    </div>
  );
}
