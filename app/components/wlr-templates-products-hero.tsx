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

const galleryTiles: Array<{ label: string; icon: React.ReactNode }> = [
  {
    label: "Custom Poké Ball Habitat Kit",
    icon: <Home className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
  {
    label: "League Trainer Registry Certification",
    icon: <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
  {
    label: "Elemental Care Guide",
    icon: <Leaf className="h-6 w-6 text-primary" aria-hidden="true" />,
  },
];

export default function WlrTemplatesProductsHero() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left gallery column */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              <div className="flex min-h-[220px] flex-1 items-center justify-center rounded-xl border border-border bg-surface">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    <Zap className="h-8 w-8 text-primary" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-foreground">
                    Pikachu Companion
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Electric-type companion, photographed on arrival
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {galleryTiles.map((tile) => (
                  <div
                    key={tile.label}
                    className="flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface p-3 text-center"
                  >
                    {tile.icon}
                    <span className="text-xs leading-snug text-muted-foreground">
                      {tile.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right product dossier */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-center">
              <span className="mb-3 inline-flex w-fit items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                Certified Companion
              </span>
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl">
                Pikachu Companion
              </h1>
              <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted-foreground">
                An iconic electric-type companion, League Trainer Registry
                certified and priced plainly at $490, complete with a custom
                Poké Ball habitat kit, elemental care guide, and insured
                regional delivery.
              </p>

              <ul className="mt-6 space-y-2">
                {["Certified before it ships", "Habitat kit included", "Insured regional delivery"].map(
                  (point) => (
                    <li key={point} className="flex items-center gap-2 text-sm text-foreground">
                      <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {point}
                    </li>
                  ),
                )}
              </ul>

              <dl className="mt-8 divide-y divide-border rounded-xl border border-border bg-surface">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-4 py-2.5"
                  >
                    <dt className="text-sm font-medium text-muted-foreground">{spec.label}</dt>
                    <dd className="text-sm font-semibold tabular-nums text-foreground">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  Shop Pokémon
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
