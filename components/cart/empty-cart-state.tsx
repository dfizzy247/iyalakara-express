import Link from "next/link";

export function EmptyCartState() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card py-16 text-center">
      <p className="text-lg font-medium text-foreground">Your cart is empty</p>
      <p className="max-w-xs text-muted-foreground">
        Browse the menu and add something delicious to get started.
      </p>
      <Link
        href="/menu"
        className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
      >
        Browse the menu
      </Link>
    </div>
  );
}
