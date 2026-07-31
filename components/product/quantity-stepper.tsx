"use client";

import { Minus, Plus } from "lucide-react";

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 20;

export function QuantityStepper({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= MIN_QUANTITY}
        onClick={() => onChange(Math.max(MIN_QUANTITY, value - 1))}
        className="flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40 focus-ring"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span aria-live="polite" className="w-8 text-center text-base font-medium text-foreground">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(Math.min(MAX_QUANTITY, value + 1))}
        className="flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40 focus-ring"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
