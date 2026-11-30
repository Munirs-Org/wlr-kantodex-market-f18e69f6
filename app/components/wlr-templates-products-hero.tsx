import Link from "next/link";
import { ShieldCheck, Package, BookOpen, Check } from "lucide-react";

const galleryTiles = [
  {
    icon: Package,
    label: "Habitat Kit",
    caption: "Custom Poké Ball display case",
  },
  {
    icon: ShieldCheck,
    label: "Certification",
    caption: "League Trainer Registry certified",
  },
  {
    icon: BookOpen,
    label: "Care Guide",
    caption: "Elemental and social care guide",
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
  "League Trainer Registry certification included",
  "Insured regional delivery on every order",
];

export default function WlrTemplatesProductsHero() {
  return (
    <section
      id="pikachu-companion"
      className="w-full bg-background py-20 md:py-28"
      aria-labelledby="pikachu-companion-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {galleryTiles.map(({ icon: Icon, label, caption }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold text-foreground">
                      {label}
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      {caption}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              KantoDex Market
            </p>
            <h1
              id="pikachu-companion-heading"
              className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl"
            >
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-muted-foreground md:text-lg">
              An iconic electric-type companion, certified and priced plainly at
              $490 with the habitat kit and care guide included.
            </p>

            <p className="mt-6 font-display text-3xl font-semibold tabular-nums text-foreground">
              $490
              <span className="ml-2 align-middle text-sm font-normal text-muted-foreground">
                transparent tiered price
              </span>
            </p>

            <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
              {specs.map((spec) => (
                <div
                  key={spec.term}
                  className="flex items-baseline justify-between gap-4 px-4 py-2.5"
                >
                  <dt className="text-sm font-semibold text-foreground">
                    {spec.term}
                  </dt>
                  <dd className="text-right text-sm text-muted-foreground">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 space-y-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
