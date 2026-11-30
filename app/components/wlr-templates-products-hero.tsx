import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Sparkles,
  BookOpen,
  Check,
  Zap,
} from "lucide-react";

const galleryTiles = [
  {
    icon: Sparkles,
    label: "Custom Poké Ball Habitat Kit",
    detail: "Display case included",
  },
  {
    icon: ShieldCheck,
    label: "League Trainer Registry Certified",
    detail: "Certification papers",
  },
  {
    icon: BookOpen,
    label: "Elemental Care Guide",
    detail: "Electric & social care",
  },
];

const specs = [
  { term: "Species", value: "Pikachu" },
  { term: "Type", value: "Electric" },
  { term: "Status", value: "Certified" },
  { term: "Weight", value: "6.0 kg" },
  { term: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { term: "Care Guide", value: "Elemental & Social" },
];

const keyPoints = [
  "League Trainer Registry certified",
  "Insured regional delivery",
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      id="wlr-templates-products-hero"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {galleryTiles.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-xl border border-[#e2d9c9] bg-[#f2efe8] p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-[#1a1917]">
                      {label}
                    </span>
                    <span className="mt-1 block text-sm text-[#55524c]">
                      {detail}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <Badge variant="secondary" className="mb-4">
              <Zap className="mr-1 h-3 w-3" aria-hidden="true" />
              Electric Type
            </Badge>
            <h1 className="font-[Fraunces,serif] text-4xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-5xl">
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-prose text-lg text-[#55524c]">
              An iconic electric-type companion, certified and insured, priced
              plainly at $490 with habitat kit and care guide included.
            </p>

            <p className="mt-6 font-[Fraunces,serif] text-3xl font-semibold tabular-nums text-[#9a3412]">
              $490
            </p>

            <ul className="mt-4 space-y-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[#1a1917]">
                  <Check className="h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-8 divide-y divide-[#e2d9c9] rounded-xl border border-[#e2d9c9] bg-white">
              {specs.map(({ term, value }) => (
                <div
                  key={term}
                  className="flex items-baseline justify-between gap-4 px-5 py-3"
                >
                  <dt className="text-sm font-semibold text-[#1a1917]">{term}</dt>
                  <dd className="text-right text-sm text-[#55524c]">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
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
