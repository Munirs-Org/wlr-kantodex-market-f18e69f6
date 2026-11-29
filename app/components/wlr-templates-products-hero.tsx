import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Home,
  BookOpen,
  Zap,
  ArrowRight,
} from "lucide-react";

const galleryTiles = [
  {
    icon: Home,
    title: "Custom Poké Ball habitat kit",
    description:
      "A species-matched enclosure, sized and furnished for an electric-type companion before it ever leaves our care.",
  },
  {
    icon: ShieldCheck,
    title: "League Trainer Registry certification",
    description:
      "Every companion ships with LTR paperwork confirming health screening and registry enrollment.",
  },
  {
    icon: BookOpen,
    title: "Elemental care guide",
    description:
      "A written electric-type care plan covering feeding, bonding, and safe handling for new trainers.",
  },
];

const keyPoints = [
  { label: "Price", value: "$490" },
  { label: "Species", value: "Pikachu" },
  { label: "Type", value: "Electric" },
  { label: "Status", value: "LTR Certified" },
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
          {/* Left gallery column — icon-led tiles */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {galleryTiles.map((tile) => (
              <div
                key={tile.title}
                className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e3d9] text-[#9a3412]">
                  <tile.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#1a1917]">
                  {tile.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {tile.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right product dossier */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="bg-[#e8e3d9] text-[#1a1917]">
                Certified Companion · Tier 1
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Electric Type
              </span>
            </div>

            <h1
              id="product-hero-heading"
              className="mt-5 text-4xl font-semibold tracking-tight text-[#1a1917] md:text-6xl"
              style={{ fontFamily: "var(--font-display, 'Fraunces', serif)" }}
            >
              Pikachu Companion
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#55524c] md:text-lg">
              An iconic electric-type companion, League Trainer Registry
              certified and priced transparently at{" "}
              <span className="font-semibold tabular-nums text-[#1a1917]">
                $490
              </span>{" "}
              — complete with a custom Poké Ball habitat kit, elemental care
              guide, and insured regional delivery.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#dcd6ca] sm:grid-cols-4">
              {keyPoints.map((point) => (
                <div
                  key={point.label}
                  className="bg-[#f2efe8] px-4 py-4"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.15em] text-[#55524c]">
                    {point.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold tabular-nums text-[#1a1917]">
                    {point.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Shop Pokémon
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-sm text-[#55524c]">
                Includes habitat kit, care guide &amp; insured delivery.
              </p>
            </div>

            <p aria-live="polite" className="sr-only">
              Pikachu Companion, priced at $490, League Trainer Registry
              certified and available through the shop.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
