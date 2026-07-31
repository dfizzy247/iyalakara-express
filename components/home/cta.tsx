import Link from "next/link";

export function Cta() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-12 lg:items-center lg:px-8 lg:py-16 lg:text-center">
        <h2 className="font-heading text-3xl font-semibold">
          Ready for breakfast?
        </h2>
        <p className="max-w-md text-primary-foreground/85">
          Browse the full menu and have a premium Nigerian breakfast on its
          way in minutes.
        </p>
        <Link
          href="/menu"
          className="inline-flex h-12 items-center justify-center rounded-md bg-secondary px-6 text-base font-medium text-secondary-foreground transition-colors hover:bg-heritage-gold-600 focus-ring-inverted"
        >
          Order now
        </Link>
      </div>
    </section>
  );
}
