import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Flame, Droplets, ArrowRight } from "lucide-react";

const guides = [
  {
    element: "Electric",
    icon: Zap,
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric-type companion resting in a warm habitat",
    title: "Electric care guide",
    copy: "Grounded habitats, steady routines, and charge-safe enrichment keep electric companions calm and thriving from day one.",
    href: "/shop",
  },
  {
    element: "Fire",
    icon: Flame,
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire-type companion basking in a sunlit enclosure",
    title: "Fire care guide",
    copy: "Warm basking zones, hydration checks, and flame-safe materials are covered in every fire companion's starter kit.",
    href: "/shop",
  },
  {
    element: "Water",
    icon: Droplets,
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water-type companion swimming in a clear habitat pool",
    title: "Water care guide",
    copy: "Filtered pools, balanced humidity, and daily fresh water arrive documented with each water companion's delivery.",
    href: "/shop",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      aria-labelledby="shop-care-guides-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2
            id="shop-care-guides-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its
            type, so the first week at home feels as steady as the day it left us.
          </p>
          <Button asChild className="mt-6 whitespace-nowrap">
            <Link href="/contact">
              Read the care standards
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Card
                key={guide.element}
                className="group relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)] transition-shadow duration-200 hover:shadow-md"
              >
                <Link
                  href={guide.href}
                  className="after:absolute after:inset-0 after:z-0"
                  aria-label={`${guide.title} for ${guide.element}-type companions`}
                >
                  <span className="sr-only">{guide.title}</span>
                </Link>
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <CardContent className="relative z-10 p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge
                      variant="secondary"
                      className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                    >
                      <Icon className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                      {guide.element}
                    </Badge>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                    {guide.copy}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
