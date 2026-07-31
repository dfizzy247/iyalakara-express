import Link from "next/link";
import { CartTrigger } from "@/components/cart/cart-trigger";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
        <Link
          href="/"
          className="font-heading text-xl font-semibold text-primary focus-ring"
        >
          Ìyálákàrà Express
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <Link
            href="/menu"
            className="text-sm font-medium text-foreground hover:text-primary focus-ring"
          >
            Menu
          </Link>
        </nav>
        <CartTrigger />
      </div>
    </header>
  );
}
