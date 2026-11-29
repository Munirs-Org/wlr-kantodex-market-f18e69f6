import Link from "next/link";
import { BadgeCheck, Flame, Leaf, Droplets, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Companion = {
  name: string;
  price: string;
  tier: string;
  element: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const companions: Companion[] = [
  {
    name: "Charmander",
    price: "$620",
    tier: "Tier 2 — Ember",
    element: "Fire",
    icon: Flame,
  },
  {
    name: "Bulbasaur",
    price: "$540",
    tier: "Tier 2 — Sprout",
    element: "Grass",
    icon: Leaf,
  },
  {
    name: "Squirtle",
    price: "$560",
    tier: "Tier 2 — Tide",
    element: "Water",
    icon: Droplets,
  },
  {
    name: "Eevee",
    price: "$680",
    tier: "Tier 3 — Evolve",
    element: "Normal",
    icon: Heart,
  },
];

export default function WlrTemplatesProductsCatalog() {
  return (
    <section
      id="related-companions"
      aria-labelledby="related-companions-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-10 md:mb-14 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
            Editorial Showcase
          </p>
          <h2
            id="related-companions-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900 [text-wrap:balance]"
          >
            Related Companions
          </h2>
          <p className="mt-4 text-sm text-stone-600">
            Transparent tiered pricing across the starter roster — every
            companion certified and insured.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {companions.map((companion) => {
            const Icon = companion.icon;
            return (
              <Link
                key={companion.name}
                href="/shop"
                className="group flex min-w-0 flex-col rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9] hover:-translate-y-1 motion-reduce:transition-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f2efe8] text-[#9a3412]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full bg-[#f2efe8] px-2.5 py-1 text-[11px] font-medium text-amber-800"
                    aria-label="League Trainer Registry certified"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
                    Certified
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-stone-900">
                  {companion.name}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {companion.element} companion · {companion.tier}
                </p>

                <div className="mt-6 flex min-w-0 items-baseline justify-between gap-3 border-t border-[#dcd6ca] pt-4">
                  <span className="min-w-0 truncate text-sm text-stone-600">
                    Companion price
                  </span>
                  <span className="shrink-0 text-xl font-semibold tabular-nums text-stone-900">
                    {companion.price}
                  </span>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#9a3412]">
                  View details
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  >
                    →
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 md:mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
          >
            View Full Shop
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
