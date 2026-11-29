import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Flame, Droplets, ArrowRight } from "lucide-react";

const guides = [
  {
    name: "Electric",
    icon: Zap,
    badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
    headerClass: "bg-gradient-to-br from-amber-200 via-amber-100 to-[#f2efe8]",
    copy: "Grounding mats and surge-safe habitat kits for Pikachu-class companions. Keep conductive bedding dry, rotate static-dissipation pads weekly, and schedule bonding play away from sensitive electronics.",
  },
  {
    name: "Fire",
    icon: Flame,
    badgeClass: "bg-orange-100 text-orange-900 border-orange-200",
    headerClass: "bg-gradient-to-br from-orange-200 via-orange-100 to-[#f2efe8]",
    copy: "Flame-safe enclosures and thermal comfort guidance for Charmander-class companions. Use heat-rated terrarium liners, maintain a warm basking ledge, and monitor tail-flame brightness as a daily wellness check.",
  },
  {
    name: "Water",
    icon: Droplets,
    badgeClass: "bg-sky-100 text-sky-900 border-sky-200",
    headerClass: "bg-gradient-to-br from-sky-200 via-sky-100 to-[#f2efe8]",
    copy: "Filtered aquatic habitats and hydration schedules for Squirtle-class companions. Cycle the filtration before arrival, keep a shallow landing shelf, and refresh drinking water on a fixed daily rhythm.",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      aria-labelledby="shop-care-guides-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Elemental care guides
          </p>
          <h2
            id="shop-care-guides-heading"
            className="mt-3 font-serif text-3xl md:text-4xl text-stone-900 [text-wrap:balance]"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-sm md:text-base leading-relaxed text-stone-600">
            Every companion ships with an elemental care guide matched to its
            type — habitat setup, feeding rhythm, and bonding rituals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <Card
                key={guide.name}
                className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] shadow-none"
              >
                <div
                  className={`relative flex h-40 items-end justify-start p-5 ${guide.headerClass}`}
                  aria-hidden="true"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/70 text-stone-800">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                </div>
                <CardHeader className="pb-2">
                  <Badge
                    variant="outline"
                    className={`w-fit rounded-full border px-3 py-1 text-xs font-semibold ${guide.badgeClass}`}
                  >
                    {guide.name} type
                  </Badge>
                  <CardTitle className="font-serif text-2xl text-stone-900">
                    {guide.name} care guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="min-w-0 flex-1">
                  <p className="text-sm leading-relaxed text-stone-600">
                    {guide.copy}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 md:mt-12">
          <Button
            asChild
            variant="outline"
            className="rounded-md border-[#9a3412] bg-transparent px-6 py-3 text-sm font-semibold text-[#9a3412] hover:bg-[#9a3412] hover:text-white focus-visible:ring-2 focus-visible:ring-amber-700"
          >
            <Link href="/about">
              Read the care standards
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
