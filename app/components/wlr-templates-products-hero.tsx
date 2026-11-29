import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Sparkles,
  BookOpen,
  Zap,
  ArrowRight,
} from "lucide-react";

const galleryTiles = [
  {
    icon: Sparkles,
    label: "Custom Poké Ball Habitat Kit",
    note: "Display-case habitat, sized for the companion",
  },
  {
    icon: ShieldCheck,
    label: "League Trainer Registry Certification",
    note: "Registry-certified before it ships",
  },
  {
    icon: BookOpen,
    label: "Elemental & Social Care Guide",
    note: "Electric-type care, written for new trainers",
  },
];

const specPoints = [
  { term: "Price", detail: "$490" },
  { term: "Species", detail: "Pikachu · Type: Electric" },
  { term: "Status", detail: "League Trainer Registry Certified" },
  {
    term: "Includes",
    detail:
      "Custom Poké Ball habitat kit, elemental & social care guide, insured delivery",
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      aria-labelledby="pikachu-companion-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:grid-cols-12 lg:gap-8">
          {/* Left gallery column */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {galleryTiles.map(({ icon: Icon, label, note }) => (
              <div
                key={label}
                className="flex min-w-0 items-start gap-4 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-stone-900">{label}</p>
                  <p className="mt-1 text-sm text-stone-600">{note}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right product dossier */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="bg-[#e8e3d9] text-stone-800">
                Certified Companion · Tier 1
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Electric Type
              </span>
            </div>

            <h1
              id="pikachu-companion-heading"
              className="mt-4 text-4xl font-semibold tracking-tight text-stone-900 md:text-6xl"
              style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
            >
              Pikachu Companion
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 md:text-lg">
              An iconic electric-type companion, League Trainer Registry
              certified and priced transparently at $490 — complete with a
              custom Poké Ball habitat kit, elemental care guide, and insured
              regional delivery.
            </p>

            <dl className="mt-8 divide-y divide-[#dcd6ca] rounded-xl border border-[#dcd6ca] bg-white">
              {specPoints.map(({ term, detail }) => (
                <div
                  key={term}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <dt className="text-xs font-medium uppercase tracking-[0.15em] text-stone-500">
                    {term}
                  </dt>
                  <dd
                    className={`min-w-0 text-sm text-stone-900 sm:text-right ${
                      term === "Price"
                        ? "text-lg font-semibold tabular-nums text-[#9a3412]"
                        : ""
                    }`}
                  >
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2"
              >
                Shop Pokémon
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-sm text-stone-600">
                Every companion ships certified, habitat-ready, and insured.
              </p>
            </div>

            <p aria-live="polite" className="sr-only">
              Pikachu Companion, $490, League Trainer Registry certified,
              available now.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
