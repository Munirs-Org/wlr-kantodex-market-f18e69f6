import Link from "next/link";
import { Check, Leaf, Flame, Droplets, Zap, Sparkles, ShieldCheck, Crown } from "lucide-react";

const tierLegend = [
  { label: "Starter", icon: Leaf, tone: "text-emerald-700" },
  { label: "Field", icon: Sparkles, tone: "text-amber-700" },
  { label: "Urban", icon: Zap, tone: "text-neutral-600" },
  { label: "Mystic", icon: Flame, tone: "text-purple-700" },
  { label: "Aquatic", icon: Droplets, tone: "text-sky-700" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included in the price",
  "Elemental care guide tailored to your companion",
  "Insured regional delivery, tracked door to door",
];

export default function ShopHero() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Centered editorial stack */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            KantoDex Market
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every companion, priced plainly. Browse the full registry of certified
            Pokémon companions, from starter friends to legendary partners, each
            arriving with a habitat kit and care guide.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        {/* Asymmetric two-column band */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:mt-20 md:grid-cols-12 md:gap-8">
          {/* Left: tier legend */}
          <div className="md:col-span-5">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Tier legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {tierLegend.map((tier) => (
                <li key={tier.label} className="flex items-center gap-2.5">
                  <tier.icon
                    className={`h-4 w-4 shrink-0 ${tier.tone}`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-foreground">
                    {tier.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: trust line */}
          <div className="md:col-span-7">
            <h2 className="font-display text-lg font-semibold text-foreground">
              What every companion arrives with
            </h2>
            <ul className="mt-4 space-y-3">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-muted-foreground">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-foreground">
              <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Certified before it ships
              <Crown className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
