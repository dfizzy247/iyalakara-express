import { formatCurrency } from "@/lib/utils/format-currency";

export function CartSummary({ subtotal }: { subtotal: number }) {
  return (
    <div className="flex items-center justify-between border-t border-border pt-4">
      <span className="text-base font-medium text-foreground">Subtotal</span>
      <span aria-live="polite" className="text-lg font-semibold text-primary">
        {formatCurrency(subtotal)}
      </span>
    </div>
  );
}
