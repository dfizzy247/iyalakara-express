"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const TOTAL_SECONDS = 10 * 60;

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

/** Coarse phrase for the polite live region, so it announces per minute, not per tick. */
function minutesPhrase(totalSeconds: number): string {
  if (totalSeconds <= 0) return "any moment now";
  const minutes = Math.ceil(totalSeconds / 60);
  return `about ${minutes} minute${minutes === 1 ? "" : "s"}`;
}

/**
 * Simulated ten-minute delivery countdown. There is no real delivery or
 * tracking in this build (PRD.md §7); this reinforces the brand's fast
 * breakfast promise as a demo-only element. The ticking clock is hidden from
 * assistive tech and a polite region announces only on minute changes.
 */
export function DeliveryCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const shouldReduceMotion = useReducedMotion();
  const finished = secondsLeft <= 0;

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      aria-labelledby="delivery-countdown-heading"
      className="rounded-lg border border-border bg-card p-6"
    >
      <div className="flex items-center gap-2">
        <span
          aria-hidden="true"
          className={
            "h-2 w-2 rounded-full bg-primary " + (finished || shouldReduceMotion ? "" : "animate-pulse")
          }
        />
        <h2
          id="delivery-countdown-heading"
          className="font-heading text-xl font-semibold text-card-foreground"
        >
          Estimated delivery
        </h2>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Clock className="h-8 w-8 text-primary" aria-hidden="true" />
        <span aria-hidden="true" className="font-heading text-4xl font-semibold tabular-nums text-foreground">
          {finished ? "Any moment now" : formatClock(secondsLeft)}
        </span>
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        A simulated countdown for this demo order. No real delivery is scheduled.
      </p>

      <p aria-live="polite" className="sr-only">
        Estimated delivery in {minutesPhrase(secondsLeft)}.
      </p>
    </section>
  );
}
