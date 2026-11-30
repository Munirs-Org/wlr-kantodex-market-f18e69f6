import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    element: "Fire",
    title: "Fire companions",
    description:
      "Warmth, steady feeding routines, and flame-safe habitat setup for Charmander and friends.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    href: "/shop",
  },
  {
    element: "Water",
    title: "Water companions",
    description:
      "Humidity control, clean water cycles, and aquatic enrichment for Squirtle and Gyarados.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    href: "/shop",
  },
  {
    element: "Grass",
    title: "Grass companions",
    description:
      "Natural light, soil-rich enclosures, and daily sunning schedules for Bulbasaur.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    href: "/shop",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Care guides by element
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Every companion ships with a guide matched to its elemental needs,
            written by our care team and reviewed before each delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-0 transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href={guide.href}
                aria-label={`Read the ${guide.element} care guide`}
                className="after:absolute after:inset-0 after:z-10"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>
              <CardContent className="p-6">
                <div className="mb-1.5">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate rounded-md border border-border bg-surface-alt px-2.5 py-0.5 text-xs font-medium text-foreground"
                  >
                    {guide.element}
                  </Badge>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-20 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Talk to our concierge
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
