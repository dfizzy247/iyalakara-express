import { Check } from "lucide-react";

/**
 * Presentational, simulated order-status timeline. There is no live order
 * tracking in this build (PRD.md §7); this visualizes the fulfillment stages
 * for a just-placed order, with the active stage marked for assistive tech.
 */
const STAGES = [
  { title: "Order received", description: "We have your order and your details are confirmed." },
  { title: "Preparing your order", description: "Your breakfast is being made fresh." },
  { title: "Out for delivery", description: "Your rider is on the way." },
  { title: "Delivered", description: "Enjoy your meal." },
] as const;

export function OrderStatusTimeline({ activeStep = 0 }: { activeStep?: number }) {
  return (
    <section
      aria-labelledby="order-status-heading"
      className="rounded-lg border border-border bg-card p-6"
    >
      <h2
        id="order-status-heading"
        className="font-heading text-xl font-semibold text-card-foreground"
      >
        Order status
      </h2>

      <ol className="mt-4">
        {STAGES.map((stage, index) => {
          const isComplete = index < activeStep;
          const isCurrent = index === activeStep;
          const isDone = isComplete || isCurrent;
          const isLast = index === STAGES.length - 1;
          const statusLabel = isComplete ? "Completed" : isCurrent ? "In progress" : "Upcoming";

          return (
            <li
              key={stage.title}
              aria-current={isCurrent ? "step" : undefined}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <span
                  aria-hidden="true"
                  className={
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border " +
                    (isDone
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground")
                  }
                >
                  {isComplete ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span
                      className={
                        "h-2 w-2 rounded-full " + (isCurrent ? "bg-primary-foreground" : "bg-muted-foreground")
                      }
                    />
                  )}
                </span>
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={"my-1 w-px flex-1 " + (isComplete ? "bg-primary" : "bg-border")}
                  />
                )}
              </div>

              <div className={isLast ? "" : "pb-6"}>
                <p className="font-medium text-card-foreground">
                  {stage.title}
                  <span className="sr-only">, {statusLabel}</span>
                </p>
                <p className="text-sm text-muted-foreground">{stage.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
