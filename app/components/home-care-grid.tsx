import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const guides = [
  {
    element: "Fire",
    title: "Fire companions",
    description:
      "Hearth warmth, ember-safe habitats, and feeding rhythms for Charmander and friends.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    href: "/shop",
  },
  {
    element: "Water",
    title: "Water companions",
    description:
      "Humidity control, clean water basins, and gentle handling for Squirtle line companions.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    href: "/shop",
  },
  {
    element: "Grass",
    title: "Grass companions",
    description:
      "Natural light cycles, soil beds, and leaf care for Bulbasaur and its evolutions.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    href: "/shop",
  },
];

export default function HomeCareGrid() {
  return (
    <section id="care-guides" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Care guides by element
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Every companion ships with a guide matched to its element, so the
            first weeks at home feel settled from day one.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-xl border border-border bg-surface"
            >
              <Link
                href={guide.href}
                aria-label={`Read the ${guide.element} care guide`}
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
              <CardHeader>
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full w-fit truncate rounded-md bg-surface-alt text-foreground"
                >
                  {guide.element}
                </Badge>
                <CardTitle className="font-display text-xl font-semibold text-foreground">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the guide
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Talk to our concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
