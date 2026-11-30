import Link from "next/link";
import { Check, Leaf, Flame, Droplets, Zap, Sparkles, Crown, ShieldCheck } from "lucide-react";

const tiers = [
  { label: "Starter", icon: Leaf, tone: "text-green-700" },
  { label: "Field", icon: Sparkles, tone: "text-amber-600" },
  { label: "Urban", icon: Zap, tone: "text-neutral-600" },
  { label: "Mystic", icon: Flame, tone: "text-purple-700" },
  { label: "Legendary", icon: Crown, tone: "text-[#9a3412]" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery, priced transparently",
];

export default function ShopHero() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Centered editorial stack */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            The full registry
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every companion, priced plainly. Browse certified Pokémon companions
            from Pikachu to Dragonite, each arriving with a habitat kit and
            elemental care guide.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the registry
          </Link>
        </div>

        {/* Asymmetric two-column band */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:items-start">
          {/* Left: tier legend + trust line */}
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Tier legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {tiers.map((tier) => (
                <li key={tier.label} className="flex items-center gap-2 text-sm text-foreground">
                  <tier.icon className={`h-4 w-4 shrink-0 ${tier.tone}`} aria-hidden="true" />
                  <span>{tier.label}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-3 border-t border-border pt-6">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: registry snapshot (sort and filter controls live in the catalog grid) */}
          <div className="rounded-xl border border-border bg-surface p-6 md:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
              Registry snapshot
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Eight companions are listed today, from the $490 Pikachu starter
              tier to the $2,450 Dragonite legendary tier. Sorting and type
              filtering are available directly in the catalog below.
            </p>
            <p className="mt-4 text-sm font-medium text-foreground">
              Scroll to the registry to sort by price or filter by element.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
