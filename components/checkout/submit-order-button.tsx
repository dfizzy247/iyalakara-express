import { Lock } from "lucide-react";
import { formatCurrency } from "@/lib/utils/format-currency";

export function SubmitOrderButton({
  amount,
  isSubmitting,
}: {
  amount: number;
  isSubmitting: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Lock className="h-4 w-4" aria-hidden="true" />
        <span>Simulated payment. No real card details are collected in this demo.</span>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 disabled:pointer-events-none disabled:opacity-70 focus-ring"
      >
        {isSubmitting ? "Processing payment…" : `Pay ${formatCurrency(amount)} with Paystack`}
      </button>
    </div>
  );
}
