import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-heading text-lg font-semibold">Ìyálákàrà Express</p>
          <p className="mt-1 text-primary-foreground/80">
            Fueling the nation with love, one breakfast at a time.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-6">
          <Link
            href="/menu"
            className="hover:underline focus-ring-inverted"
          >
            Menu
          </Link>
          <Link
            href="/cart"
            className="hover:underline focus-ring-inverted"
          >
            Cart
          </Link>
        </nav>
      </div>
    </footer>
  );
}
