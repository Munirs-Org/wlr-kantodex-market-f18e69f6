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

const guides = [
  {
    element: "Fire",
    title: "Fire companions",
    description:
      "Hearth warmth, ember-safe habitats, and feeding rhythms for Charmander and its evolutions.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
  },
  {
    element: "Water",
    title: "Water companions",
    description:
      "Humidity control, clean-water routines, and tank care for Squirtle and its evolutions.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
  },
  {
    element: "Grass",
    title: "Grass companions",
    description:
      "Natural light cycles, soil-safe enclosures, and daily sunning for Bulbasaur and its evolutions.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            Care guides by element
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with a guide matched to its element, written
            by our care team and tested in our own habitats.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`Talk to our concierge about ${guide.element} care`}
                className="after:absolute after:inset-0 after:z-10"
              />
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
                <Badge
                  variant="secondary"
                  className="absolute left-4 top-4 z-20 rounded-md bg-white/90 text-[#1a1917]"
                >
                  {guide.element}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="font-display text-xl font-semibold text-[#1a1917]">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="relative z-20 inline-flex items-center gap-2 text-sm font-semibold text-[#9a3412]">
                  Talk to our concierge
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
