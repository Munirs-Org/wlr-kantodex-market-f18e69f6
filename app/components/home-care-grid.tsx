import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    element: "Fire",
    title: "Fire companions",
    description:
      "Hearth warmth, ember-safe habitats, and daily heat routines for Charmander and friends.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    href: "/shop",
  },
  {
    element: "Water",
    title: "Water companions",
    description:
      "Clean water cycles, humidity balance, and pool-side enrichment for Squirtle and friends.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    href: "/shop",
  },
  {
    element: "Grass",
    title: "Grass companions",
    description:
      "Sunlight schedules, soil-safe planting, and leaf care for Bulbasaur and friends.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    href: "/shop",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Care guides by element
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Every companion ships with a habitat kit and an elemental care guide
            written by our trainers, so day one at home feels familiar.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-0 transition-shadow hover:shadow-md"
            >
              <Link
                href={guide.href}
                aria-label={`Read the ${guide.element.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="mb-1.5">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate"
                  >
                    {guide.element}
                  </Badge>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {guide.description}
                </p>
                <span className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Talk to our concierge
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
