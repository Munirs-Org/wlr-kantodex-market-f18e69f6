import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const guides = [
  {
    element: "Fire",
    badgeClass: "bg-orange-100 text-orange-900 border border-orange-200",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Fire element care — warm hearth flame",
    title: "Fire care guide",
    description:
      "Warmth, flame-safe enrichment, and diet guidance for Fire-type companions.",
    points: [
      "Habitat temperature and basking zones",
      "Flame-safe enrichment activities",
      "Diet guidance tuned to Fire types",
    ],
  },
  {
    element: "Water",
    badgeClass: "bg-sky-100 text-sky-900 border border-sky-200",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water element care — rippling droplet",
    title: "Water care guide",
    description:
      "Humidity, clean-water habitat, and hydration routines for Water types.",
    points: [
      "Humidity and clean-water habitat setup",
      "Hydration routines and monitoring",
      "Aquatic enrichment ideas",
    ],
  },
  {
    element: "Grass",
    badgeClass: "bg-emerald-100 text-emerald-900 border border-emerald-200",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Grass element care — companion in green grass",
    title: "Grass care guide",
    description:
      "Light cycles, soil substrate, and plant-based diet plans for Grass types.",
    points: [
      "Light cycles and daylight scheduling",
      "Soil substrate recommendations",
      "Plant-based diet plans",
    ],
  },
];

export default function HomeCareGrid() {
  return (
    <section
      id="elemental-care"
      aria-labelledby="elemental-care-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Elemental Care
          </p>
          <h2
            id="elemental-care-heading"
            className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-stone-900"
          >
            Care guides by element
          </h2>
          <p className="mt-4 text-base text-stone-600">
            Every companion ships with a care guide tuned to its element —
            habitat temperature, diet, and enrichment for Fire, Water, and Grass
            types.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <CardHeader className="p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4">
                    <Badge
                      variant="outline"
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${guide.badgeClass}`}
                    >
                      {guide.element}
                    </Badge>
                  </span>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-serif text-xl text-stone-900">
                  {guide.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm text-stone-600">
                  {guide.description}
                </CardDescription>
                <ul className="mt-4 space-y-2">
                  {guide.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-stone-600"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-0">
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-lg border-[#dcd6ca] text-stone-900 hover:bg-[#f2efe8]"
                >
                  <Link href="/contact">Talk to our concierge</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
