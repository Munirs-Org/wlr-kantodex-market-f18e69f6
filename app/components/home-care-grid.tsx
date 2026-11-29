import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    element: "Fire",
    badgeClass: "bg-orange-100 text-orange-900 border border-orange-200",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Fire element care — warm hearth flame",
    title: "Fire care guide",
    body: "Warmth, flame-safe enrichment, and diet guidance for Fire companions like Charmander.",
  },
  {
    element: "Water",
    badgeClass: "bg-sky-100 text-sky-900 border border-sky-200",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water element care — rippling droplet",
    title: "Water care guide",
    body: "Humidity, clean-water habitat, and hydration routines for Water companions like Squirtle.",
  },
  {
    element: "Grass",
    badgeClass: "bg-emerald-100 text-emerald-900 border border-emerald-200",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Grass element care — companion in green grass",
    title: "Grass care guide",
    body: "Light cycles, soil substrate, and plant-based diet plans for Grass companions like Bulbasaur.",
  },
];

export default function HomeCareGrid() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Elemental Care
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-stone-900">
            Care guides by element
          </h2>
          <p className="mt-4 text-base text-stone-600">
            Every companion ships with a care guide tuned to its element, habitat
            temperature, diet, and enrichment for Fire, Water, and Grass types.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-xl border border-[#e2d9c9] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`${guide.title}: talk to our concierge`}
                className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
              />
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2efe8]">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <Badge
                  variant="outline"
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${guide.badgeClass}`}
                >
                  {guide.element}
                </Badge>
                <h3 className="mt-4 font-serif text-xl tracking-tight text-stone-900">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  {guide.body}
                </p>
                <span className="relative z-20 mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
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
