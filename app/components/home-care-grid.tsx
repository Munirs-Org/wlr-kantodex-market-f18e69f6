import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Guide = {
  element: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
};

const guides: Guide[] = [
  {
    element: "Fire",
    title: "Fire companions",
    description:
      "Warm hearth setups, ember-safe habitats, and feeding rhythms for Charmander-class companions.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    href: "/shop",
  },
  {
    element: "Water",
    title: "Water companions",
    description:
      "Humidity control, clean-water basins, and gentle handling for Squirtle-class companions.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    href: "/shop",
  },
  {
    element: "Grass",
    title: "Grass companions",
    description:
      "Sunlit foliage, soil-rich enclosures, and daily light cycles for Bulbasaur-class companions.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    href: "/shop",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Care guides by element
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Every companion ships with a habitat kit and an elemental care
            guide written by our trainers, so the first week at home feels
            familiar.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-xl border border-border bg-surface pt-0"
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
                <CardTitle className="font-display text-xl text-foreground">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Read the guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Talk to our concierge
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
