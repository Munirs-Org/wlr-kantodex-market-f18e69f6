import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  Check,
  Home,
  Sparkles,
  Zap,
} from "lucide-react";

const specs: { label: string; value: string }[] = [
  { label: "Species", value: "Pikachu" },
  { label: "Type", value: "Electric" },
  { label: "Status", value: "LTR Certified" },
  { label: "Weight", value: "6.0 kg" },
  { label: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { label: "Care Guide", value: "Elemental & Social" },
];

const galleryTiles = [
  {
    icon: Home,
    title: "Habitat Kit",
    note: "Custom Poké Ball display case",
  },
  {
    icon: BadgeCheck,
    title: "Certification",
    note: "League Trainer Registry papers",
  },
  {
    icon: BookOpen,
    title: "Care Guide",
    note: "Elemental & social handbook",
  },
];

const keyPoints = [
  "Certified, insured, and habitat-ready",
  "Transparent tiered pricing",
  "Insured regional delivery",
];

export default function WlrTemplatesProductsHero() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-5">
              <div className="mb-4 flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-[#1a1917]">
                  Pikachu Companion Gallery
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {galleryTiles.map((tile) => (
                  <li
                    key={tile.title}
                    className="flex flex-col items-start gap-2 rounded-lg border border-[#dcd6ca] bg-[#faf8f4] p-4"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e8e3d9] text-[#9a3412]">
                      <tile.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-[#1a1917]">
                      {tile.title}
                    </span>
                    <span className="text-xs leading-snug text-[#55524c]">
                      {tile.note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dcd6ca] bg-[#f2efe8] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#9a3412]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              KantoDex Market
            </p>
            <h1 className="font-[Fraunces,serif] text-4xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-5xl">
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              An iconic electric-type companion, League Trainer Registry
              certified and priced plainly at $490 with habitat kit and care
              guide included.
            </p>

            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-[Fraunces,serif] text-3xl font-semibold tabular-nums text-[#1a1917]">
                $490
              </span>
              <span className="text-sm text-[#55524c]">
                complete package, no hidden fees
              </span>
            </p>

            <dl className="mt-6 divide-y divide-[#dcd6ca] rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 px-4 py-2.5"
                >
                  <dt className="text-sm font-semibold text-[#1a1917]">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-sm text-[#55524c]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm text-[#1a1917]"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-[#9a3412]"
                    aria-hidden="true"
                  />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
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
