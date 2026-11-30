import Link from "next/link";
import { Check, Home, Leaf, ShieldCheck, Zap } from "lucide-react";

const specs: Array<{ label: string; value: string }> = [
  { label: "Species", value: "Pikachu" },
  { label: "Type", value: "Electric" },
  { label: "Status", value: "League Trainer Registry Certified" },
  { label: "Price", value: "$490" },
  { label: "Habitat Kit", value: "Custom Poké Ball Display Case" },
  { label: "Care Guide", value: "Elemental & Social" },
];

const galleryTiles: Array<{
  label: string;
  caption: string;
  icon: React.ReactNode;
}> = [
  {
    label: "Habitat Kit",
    caption: "Custom Poké Ball display case",
    icon: <Home className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
  {
    label: "Certification",
    caption: "League Trainer Registry certificate",
    icon: <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
  {
    label: "Care Guide",
    caption: "Elemental & social care guide",
    icon: <Leaf className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      aria-labelledby="pikachu-companion-heading"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="rounded-[12px] border border-[#e2d9c9] bg-[#f2efe8] p-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e2d9c9] bg-[#faf8f4] px-3 py-1 text-xs font-semibold tracking-wide text-[#9a3412]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Electric Type
              </div>
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {galleryTiles.map((tile) => (
                  <li
                    key={tile.label}
                    className="flex flex-col items-start gap-3 rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4] p-4"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f2efe8]">
                      {tile.icon}
                    </span>
                    <span className="text-sm font-semibold text-[#1a1917]">
                      {tile.label}
                    </span>
                    <span className="text-xs leading-snug text-[#55524c]">
                      {tile.caption}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#9a3412]">
              KantoDex Market
            </p>
            <h1
              id="pikachu-companion-heading"
              className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight text-[#1a1917] md:text-5xl"
            >
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              An iconic electric-type companion, certified through the League
              Trainer Registry and priced plainly at $490, complete with a
              habitat kit and care guide.
            </p>

            <p className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold tabular-nums text-[#1a1917]">
              $490
            </p>

            <dl className="mt-6 divide-y divide-[#e2d9c9] rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between gap-4 px-4 py-2.5"
                >
                  <dt className="text-sm font-medium text-[#55524c]">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-semibold text-[#1a1917]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2">
              {[
                "Certified before it ships",
                "Insured regional delivery",
              ].map((point) => (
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
                className="inline-flex items-center justify-center rounded-[8px] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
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
