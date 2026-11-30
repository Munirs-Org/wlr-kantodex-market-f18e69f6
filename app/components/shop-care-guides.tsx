import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Flame, Droplets } from "lucide-react";

const guides = [
  {
    name: "Electric care",
    badge: "Electric",
    icon: Zap,
    image: "/assets/images/home__features-2__card-image.png",
    position: "object-center",
    copy: "Grounded habitats with surge-safe lighting, daily charge routines, and static-aware handling notes for Pikachu and fellow Electric companions.",
  },
  {
    name: "Fire care",
    badge: "Fire",
    icon: Flame,
    image: "/assets/images/home__features-2__card-image-2.png",
    position: "object-center",
    copy: "Heat-rated enclosures, flame-safe substrates, and hydration schedules that keep Charmander comfortable from arrival day onward.",
  },
  {
    name: "Water care",
    badge: "Water",
    icon: Droplets,
    image: "/assets/images/home__features-2__card-image.png",
    position: "object-bottom",
    copy: "Filtered aquatic basins, humidity monitoring, and gentle acclimation steps tailored to Squirtle and other Water companions.",
  },
];

export default function ShopCareGuides() {
  return (
    <section id="shop-care-guides" className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its type, so the first week at home feels as settled as the day it left our care team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Card
                key={guide.name}
                className="group relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)] p-0 transition-shadow duration-200 hover:shadow-md"
              >
                <Link
                  href="/shop"
                  aria-label={`Read the ${guide.badge.toLowerCase()} care guide`}
                  className="after:absolute after:inset-0 after:z-10"
                />
                <div className="relative h-44 w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guide.image}
                    alt={`${guide.badge} element care habitat`}
                    loading="eager"
                    decoding="sync"
                    className={`h-full w-full object-cover ${guide.position} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1a1917]/55 to-transparent" />
                </div>
                <CardContent className="p-6">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <Badge variant="secondary" className="inline-flex max-w-full truncate items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground)]">
                      <Icon className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                      {guide.badge}
                    </Badge>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                    {guide.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55524c]">{guide.copy}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)]">
                    Read the guide
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="relative z-20 inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
