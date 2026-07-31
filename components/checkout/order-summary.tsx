import Link from "next/link";
import { formatCurrency } from "@/lib/utils/format-currency";
import type { CartLine } from "@/lib/utils/cart";

export function OrderSummary({
  lines,
  subtotal,
}: {
  lines: CartLine[];
  subtotal: number;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl font-semibold text-card-foreground">
          Order summary
        </h2>
        <Link
          href="/cart"
          className="text-sm font-medium text-primary hover:underline focus-ring"
        >
          Edit order
        </Link>
      </div>

      <ul aria-label="Items in your order" className="mt-4 divide-y divide-border">
        {lines.map((line) => (
          <li key={line.product.slug} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="font-medium text-card-foreground">{line.product.name}</p>
              <p className="text-sm text-muted-foreground">
                Qty {line.quantity} · {formatCurrency(line.product.price)} each
              </p>
            </div>
            <p className="font-semibold text-foreground">{formatCurrency(line.lineTotal)}</p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <span className="text-base font-medium text-foreground">Subtotal</span>
        <span className="text-lg font-semibold text-primary">{formatCurrency(subtotal)}</span>
      </div>
    </div>
  );
}
