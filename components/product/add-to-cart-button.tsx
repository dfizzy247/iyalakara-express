"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

const FEEDBACK_WINDOW_MS = 1200;
const FEEDBACK_DURATION_S = 0.25; // DESIGN_SYSTEM.md §12 duration-feedback (250ms)

export function AddToCartButton({
  quantity,
  onAddToCart,
}: {
  quantity: number;
  onAddToCart?: (quantity: number) => void;
}) {
  const [justAdded, setJustAdded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  function handleClick() {
    onAddToCart?.(quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), FEEDBACK_WINDOW_MS);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="h-12 flex-1 overflow-hidden rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
    >
      <AnimatePresence mode="wait" initial={false}>
        {justAdded ? (
          <motion.span
            key="added"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
            transition={{ duration: shouldReduceMotion ? 0 : FEEDBACK_DURATION_S, ease: "easeOut" }}
            className="flex items-center justify-center gap-2"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            Added
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
            transition={{ duration: shouldReduceMotion ? 0 : FEEDBACK_DURATION_S, ease: "easeOut" }}
            className="block"
          >
            Add to cart
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
