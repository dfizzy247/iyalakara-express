import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start gap-6 text-left">
          <h1 className="font-heading text-4xl leading-tight font-semibold text-foreground md:text-5xl">
            Traditional Nigerian breakfast, made premium.
          </h1>
          <p className="max-w-md text-lg text-muted-foreground">
            Akara, bread, pap, and more, prepared with the same warmth and
            care as your favorite Ìyálákàrà, now just a few taps away.
          </p>
          <Link
            href="/menu"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-iyalakara-green-900 focus-ring"
          >
            Explore the menu
          </Link>
        </div>
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl">
          <Image
            src="/images/brand/Oluremi-Tinubu-Iyalakara-Express-Landscape.png"
            alt="Ìyálákàrà Express founder in her green apron, presenting a plate of freshly made akara"
            fill
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
