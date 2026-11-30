import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    title: "Fire companions",
    badge: "Fire",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    copy: "Warmth regulation, flame-safe habitats, and feeding rhythms for Charmander and other fire companions.",
    href: "/shop",
  },
  {
    title: "Water companions",
    badge: "Water",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    copy: "Humidity control, clean-water routines, and tank setup for Squirtle and other water companions.",
    href: "/shop",
  },
  {
    title: "Grass companions",
    badge: "Grass",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    copy: "Light cycles, soil-friendly bedding, and plant-based nutrition for Bulbasaur and other grass companions.",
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
            Every companion ships with a guide matched to its element. Start here,
            then talk to our concierge for a routine tailored to your home.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.title}
              className="group relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-sm"
            >
              <Link
                href={guide.href}
                aria-label={`Read the ${guide.title.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:z-10"
              >
                <span className="relative block aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </span>
              </Link>
              <CardContent className="p-6">
                <Badge
                  variant="secondary"
                  className="rounded-full bg-[#f2efe8] text-[#9a3412] border border-[#e2d9c9]"
                >
                  {guide.badge}
                </Badge>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#9a3412]">
                  Read the guide
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Talk to our concierge
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
