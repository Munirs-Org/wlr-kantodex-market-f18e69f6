import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ArrowRight } from "lucide-react";

const companions = [
  {
    name: "Charmander",
    price: "$620",
    element: "Fire",
    tier: "Starter Tier",
    note: "Flame-tail care guide and heat-safe habitat kit included.",
  },
  {
    name: "Bulbasaur",
    price: "$540",
    element: "Grass",
    tier: "Starter Tier",
    note: "Photosynthesis lighting schedule and soil-bed kit included.",
  },
  {
    name: "Squirtle",
    price: "$560",
    element: "Water",
    tier: "Starter Tier",
    note: "Filtered aquatic habitat kit and swim care guide included.",
  },
  {
    name: "Eevee",
    price: "$680",
    element: "Normal",
    tier: "Starter Tier",
    note: "Evolution-path consultation and comfort den kit included.",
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
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
              Editorial Showcase
            </p>
            <h2
              id="related-companions-heading"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900"
            >
              Related Companions
            </h2>
            <p className="mt-3 text-sm text-stone-600">
              Transparent tiered pricing across the starter roster — every
              companion certified and insured.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 self-start rounded-[8px] bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9] md:self-auto"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {companions.map((c) => (
            <Link
              key={c.name}
              href="/shop"
              className="group flex min-w-0 flex-col rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] p-6 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant="secondary"
                  aria-label="League Trainer Registry certified"
                  className="gap-1.5 bg-[#f2efe8] text-amber-800"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Certified
                </Badge>
                <Badge variant="outline" className="border-[#dcd6ca] text-stone-600">
                  {c.tier}
                </Badge>
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-stone-900">
                {c.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.15em] text-stone-500">
                {c.element} Element
              </p>
              <p className="mt-3 min-w-0 text-sm text-stone-600">{c.note}</p>
              <div className="mt-6 flex min-w-0 items-baseline justify-between border-t border-[#dcd6ca] pt-4">
                <span className="text-sm text-stone-600">Companion price</span>
                <span className="min-w-0 text-lg font-semibold tabular-nums text-stone-900">
                  {c.price}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
