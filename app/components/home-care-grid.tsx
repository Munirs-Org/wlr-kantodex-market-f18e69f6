import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    title: "Fire companions",
    badge: "Fire",
    description:
      "Heat-safe habitats, ember-safe perches, and daily flame regulation for Charmander and kin.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    href: "/shop",
  },
  {
    title: "Water companions",
    badge: "Water",
    description:
      "Freshwater basins, humidity control, and hydration routines for Squirtle and its evolutions.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    href: "/shop",
  },
  {
    title: "Grass companions",
    badge: "Grass",
    description:
      "Sunlight cycles, soil care, and photosynthesis-friendly enclosures for Bulbasaur and friends.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    href: "/shop",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            Care guides by element
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with a guide matched to its element, so the
            habitat is right from day one.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.title}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
            >
              <Link
                href={guide.href}
                aria-label={`Read the ${guide.title} care guide`}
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
              <CardHeader className="pt-5">
                <Badge variant="secondary" className="w-fit rounded-full bg-[#f2efe8] text-[#9a3412]">
                  {guide.badge}
                </Badge>
                <CardTitle className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {guide.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 text-[#9a3412]">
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
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
          >
            Talk to our concierge
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
