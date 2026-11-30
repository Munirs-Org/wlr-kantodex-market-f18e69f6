import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Package,
  BookOpen,
  Check,
  Zap,
} from "lucide-react";

const galleryTiles = [
  {
    icon: Package,
    label: "Custom Poké Ball Habitat Kit",
    note: "Display case included",
  },
  {
    icon: ShieldCheck,
    label: "League Trainer Registry Certified",
    note: "Certification with every companion",
  },
  {
    icon: BookOpen,
    label: "Elemental & Social Care Guide",
    note: "Electric-type guidance",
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
  "Insured regional delivery",
  "Transparent tiered pricing",
];

export default function WlrTemplatesProductsHero() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="secondary">Electric Type</Badge>
              </div>
              <ul className="space-y-4">
                {galleryTiles.map((tile) => (
                  <li
                    key={tile.label}
                    className="flex items-start gap-4 rounded-lg border border-border bg-surface-alt p-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <tile.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{tile.label}</p>
                      <p className="text-sm text-muted-foreground">{tile.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
              KantoDex Market
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
              Pikachu Companion
            </h1>
            <p className="mt-4 max-w-prose text-lg text-muted-foreground">
              An iconic electric-type companion, certified and insured, priced
              plainly at $490 with habitat kit and care guide included.
            </p>

            <p className="mt-6 font-display text-3xl font-semibold tabular-nums text-foreground">
              $490
              <span className="ml-2 align-middle text-base font-normal text-muted-foreground">
                transparent tiered price
              </span>
            </p>

            <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
              {specs.map((spec) => (
                <div
                  key={spec.term}
                  className="flex items-baseline justify-between gap-4 px-5 py-3"
                >
                  <dt className="text-sm font-medium text-muted-foreground">
                    {spec.term}
                  </dt>
                  <dd className="text-right text-sm font-medium text-foreground">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
