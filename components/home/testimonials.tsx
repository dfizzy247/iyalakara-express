interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "It tastes exactly like the akara I grew up eating. Ordering it from an app still feels surreal.",
    name: "Tunde A.",
    detail: "Diaspora customer, London",
  },
  {
    quote:
      "I order the classic combo every weekday morning. It's ready before I finish my commute.",
    name: "Bisi O.",
    detail: "Weekday professional, Lagos",
  },
  {
    quote:
      "The family pack is our Sunday tradition now. Everyone gets their own plate, no arguments.",
    name: "Ngozi E.",
    detail: "Family organizer, Abuja",
  },
];

export function Testimonials() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8 lg:py-16">
        <h2 className="font-heading text-3xl font-semibold text-foreground">
          What our customers say
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 shadow-sm"
            >
              <blockquote className="text-base text-card-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="text-sm text-muted-foreground">
                <span className="font-medium text-card-foreground">{testimonial.name}</span>
                {" — "}
                {testimonial.detail}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
