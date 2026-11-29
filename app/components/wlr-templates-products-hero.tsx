import Link from "next/link";
import { ShieldCheck, Package, BookOpen, Check } from "lucide-react";

const galleryTiles = [
  {
    icon: Package,
    label: "Habitat Kit",
    detail: "Custom Poké Ball display case",
  },
  {
    icon: ShieldCheck,
    label: "Certification",
    detail: "League Trainer Registry certified",
  },
  {
    icon: BookOpen,
    label: "Care Guide",
    detail: "Elemental & social care guide",
  },
];

const specs: Array<[string, string]> = [
  ["Species", "Pikachu"],
  ["Type", "Electric"],
  ["Status", "Certified"],
  ["Weight", "6.0 kg"],
  ["Habitat Kit", "Custom Poké Ball Display Case"],
  ["Care Guide", "Elemental & Social"],
];

const keyPoints = [
  "Certified before it ships",
  "Habitat kit included",
  "Insured regional delivery",
];

export default function WlrTemplatesProductsHero() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {galleryTiles.map(({ icon: Icon, label, detail }) => (
                  <div
                    key={label}
                    className="flex flex-col items-start gap-3 rounded-lg border border-[#dcd6ca] bg-[#faf8f4] p-4"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#9a3412] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1917]">{label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#55524c]">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dcd6ca] bg-[#e8e3d9] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1a1917]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9a3412]" aria-hidden="true" />
              Certified Companion
            </span>
            <h1 className="mt-4 font-[Fraunces,serif] text-4xl font-semibold leading-tight text-[#1a1917] md:text-5xl">
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              An iconic electric-type companion, League Trainer Registry certified and priced
              plainly at $490, complete with habitat kit, care guide, and insured delivery.
            </p>

            <p className="mt-6 font-[Fraunces,serif] text-3xl font-semibold tabular-nums text-[#1a1917]">
              $490
            </p>

            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5 text-sm text-[#1a1917]">
                  <Check className="h-4 w-4 text-[#9a3412]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {specs.map(([term, value]) => (
                <div
                  key={term}
                  className="flex items-baseline justify-between gap-3 border-b border-[#dcd6ca] py-2"
                >
                  <dt className="text-sm font-semibold text-[#1a1917]">{term}</dt>
                  <dd className="text-sm text-[#55524c]">{value}</dd>
                </div>
              ))}
            </dl>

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
