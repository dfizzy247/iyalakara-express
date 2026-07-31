"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { CartList } from "@/components/cart/cart-list";
import { CartSummary } from "@/components/cart/cart-summary";
import { EmptyCartState } from "@/components/cart/empty-cart-state";
import type { CartLine } from "@/lib/utils/cart";

const DRAWER_TRANSITION_S = 0.35; // DESIGN_SYSTEM.md §12 duration-slow, drawer open/close

/**
 * The cart drawer panel. Split out from CartTrigger and loaded via next/dynamic
 * so framer-motion and the cart list ship only after the cart is first opened,
 * keeping them out of every page's initial bundle.
 */
export function CartDrawer({
  isOpen,
  onClose,
  lines,
  subtotal,
}: {
  isOpen: boolean;
  onClose: () => void;
  lines: CartLine[];
  subtotal: number;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.button
            type="button"
            aria-label="Close cart"
            onClick={onClose}
            className="absolute inset-0 bg-foreground/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : DRAWER_TRANSITION_S,
              ease: "easeInOut",
            }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="relative flex h-full w-full max-w-sm flex-col bg-card shadow-lg"
            initial={{ x: shouldReduceMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: shouldReduceMotion ? 0 : "100%" }}
            transition={{
              duration: shouldReduceMotion ? 0 : DRAWER_TRANSITION_S,
              ease: "easeInOut",
            }}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-4">
              <h2 className="font-heading text-xl font-semibold text-card-foreground">
                Your cart
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close cart"
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full text-foreground hover:bg-muted focus-ring"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4">
              {lines.length === 0 ? (
                <div className="py-8">
                  <EmptyCartState />
                </div>
              ) : (
                <CartList lines={lines} />
              )}
            </div>

            {lines.length > 0 ? (
              <div className="flex flex-col gap-3 border-t border-border px-4 py-4">
                <CartSummary subtotal={subtotal} />
                <Link
                  href="/cart"
                  onClick={onClose}
                  className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
                >
                  View cart
                </Link>
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
