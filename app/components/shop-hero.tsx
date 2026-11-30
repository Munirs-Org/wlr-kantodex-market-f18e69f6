import Link from "next/link";
import { Check, Leaf, Flame, Droplets, Zap, Sparkles, Crown, ShieldCheck } from "lucide-react";

const tiers = [
  { label: "Starter", icon: Leaf, tint: "bg-green-100 text-green-800" },
  { label: "Field", icon: Sparkles, tint: "bg-yellow-100 text-yellow-800" },
  { label: "Urban", icon: Zap, tint: "bg-neutral-200 text-neutral-800" },
  { label: "Mystic", icon: Flame, tint: "bg-purple-100 text-purple-800" },
  { label: "Legendary", icon: Crown, tint: "bg-amber-100 text-amber-800" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery, priced transparently",
];

export default function ShopHero() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          <p className="mb-4 inline-flex items-center rounded-full border border-border bg-surface px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Shop Pokémon Companion
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every companion, priced plainly. Browse the full registry of certified
            Pokémon companions, from Starter tier favorites to Legendary rarities,
            each arriving habitat-ready.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the registry
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 items-start md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Tier Legend
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {tiers.map((tier) => (
                <li key={tier.label} className="flex items-center gap-2">
                  <span
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${tier.tint}`}
                    aria-hidden="true"
                  >
                    <tier.icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{tier.label}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2.5">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
                  Registry Assurance
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Every listing below is certified before it ships. Use the sorting and
                type filters inside the catalog to narrow the registry by price or
                elemental type.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
