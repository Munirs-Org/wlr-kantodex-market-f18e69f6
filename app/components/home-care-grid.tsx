import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const guides = [
  {
    element: "Fire",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Warm hearth flame close-up, amber tones",
    title: "Fire companions",
    copy: "Warmth, steady feeding routines, and heat-safe habitats for Charmander and friends.",
  },
  {
    element: "Water",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water droplet rippling on blue surface",
    title: "Water companions",
    copy: "Humidity control, clean water cycles, and aquatic enrichment for Squirtle and kin.",
  },
  {
    element: "Grass",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Bulbasaur in lush green grass, natural light",
    title: "Grass companions",
    copy: "Natural light, soil-friendly enclosures, and seasonal plant care for Bulbasaur and kin.",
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
            Every companion ships with a guide matched to its element, so day
            one at home feels familiar and calm.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white"
            >
              <Link
                href="/contact"
                aria-label={`Talk to our concierge about ${guide.element} care`}
                className="after:absolute after:inset-0 after:z-10"
              >
                <CardHeader className="p-0">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={guide.image}
                      alt={guide.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                    <Badge
                      variant="secondary"
                      className="absolute left-3 top-3 z-20 rounded-md bg-[#faf8f4] text-[#1a1917]"
                    >
                      {guide.element}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                    {guide.title}
                  </CardTitle>
                  <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                    {guide.copy}
                  </p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="relative z-20 inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
          >
            Talk to our concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
