import Image from "next/image";

export function Story() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl lg:order-2">
          <Image
            src="/images/brand/remi-tinubu-selling-akara-hero-image.jpeg"
            alt="Ìyálákàrà Express founder frying akara at her stall, the traditional way"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-4 lg:order-1">
          <h2 className="font-heading text-3xl font-semibold text-foreground">
            Our story
          </h2>
          <p className="text-lg text-muted-foreground">
            Every neighborhood has one: the Ìyálákàrà, the woman whose stall
            you trust without a second thought. Ìyálákàrà Express started
            with that same trust, prepared fresh, sold with warmth, and now
            brought to your door.
          </p>
          <p className="text-lg text-muted-foreground">
            We have not changed the recipe. We have only made it easier to
            reach, wherever breakfast finds you.
          </p>
        </div>
      </div>
    </section>
  );
}
