import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Check, ShieldCheck, Sparkles, BookOpen } from "lucide-react";

const keyPoints = [
  { label: "Price", value: "$490" },
  { label: "Species", value: "Pikachu · Type: Electric" },
  { label: "Status", value: "League Trainer Registry Certified" },
  {
    label: "Includes",
    value:
      "Custom Poké Ball habitat kit, elemental & social care guide, insured delivery",
  },
];

const galleryTiles = [
  {
    icon: Sparkles,
    title: "Custom Poké Ball habitat kit",
    note: "Element-tuned enclosure included",
  },
  {
    icon: ShieldCheck,
    title: "League Trainer Registry certification",
    note: "Certified before it ships",
  },
  {
    icon: BookOpen,
    title: "Elemental care guide",
    note: "Electric-type care, plainly written",
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      id="product-hero"
      aria-labelledby="product-hero-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left gallery column */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {galleryTiles.map((tile) => (
              <div
                key={tile.title}
                className="flex min-h-[120px] items-start gap-4 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <tile.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-[#1a1917]">{tile.title}</p>
                  <p className="mt-1 text-sm text-[#55524c]">{tile.note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right product dossier */}
          <div className="min-w-0 lg:col-span-7">
            <Badge
              variant="outline"
              className="mb-5 border-[#dcd6ca] bg-transparent text-xs font-medium uppercase tracking-[0.2em] text-[#7c2d12]"
            >
              Certified Companion · Tier 1
            </Badge>
            <h1
              id="product-hero-heading"
              className="text-4xl font-semibold tracking-tight text-[#1a1917] md:text-6xl"
            >
              Pikachu Companion
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#55524c] md:text-lg">
              An iconic electric-type companion, League Trainer Registry
              certified and priced transparently at $490, complete with a
              custom Poké Ball habitat kit, elemental care guide, and insured
              regional delivery.
            </p>

            <p className="mt-8 flex items-baseline gap-2">
              <span className="text-sm font-medium uppercase tracking-[0.15em] text-[#55524c]">
                Price
              </span>
              <span className="text-3xl font-semibold tabular-nums text-[#9a3412] md:text-4xl">
                $490
              </span>
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#dcd6ca] pt-6">
              {keyPoints.map((point) => (
                <li key={point.label} className="flex items-start gap-3">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9a3412]"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-[#1a1917] md:text-base">
                    <span className="font-semibold">{point.label}:</span>{" "}
                    <span className="tabular-nums">{point.value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-7 py-3 text-base font-semibold text-white focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
