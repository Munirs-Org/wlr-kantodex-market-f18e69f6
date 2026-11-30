import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";

const tierLegend: { label: string; dot: string }[] = [
  { label: "Starter", dot: "bg-emerald-600" },
  { label: "Field", dot: "bg-amber-500" },
  { label: "Urban", dot: "bg-neutral-500" },
  { label: "Mystic", dot: "bg-violet-500" },
  { label: "Legendary", dot: "bg-[#9a3412]" },
];

const trustPoints: string[] = [
  "League Trainer Registry certification with every companion",
  "Transparent tiered pricing, listed plainly on each card",
  "Custom Poké Ball habitat kit included in delivery",
];

export default function ShopHero() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Centered editorial stack */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Shop Pokémon Companion
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Every companion, priced plainly. Browse the full registry of
            certified Pokémon companions with habitat kits, care guides, and
            insured regional delivery.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the registry
          </Link>
        </div>

        {/* Asymmetric two-column band */}
        <div className="mt-16 grid grid-cols-1 items-start gap-8 md:mt-20 md:grid-cols-12">
          {/* Left: tier legend */}
          <div className="md:col-span-7">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Tier Legend
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {tierLegend.map((tier) => (
                <li
                  key={tier.label}
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 rounded-full ${tier.dot}`}
                  />
                  {tier.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: trust line */}
          <div className="md:col-span-5">
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-foreground">
              <ShieldCheck
                aria-hidden="true"
                className="h-5 w-5 text-[#9a3412]"
              />
              Certified before it ships
            </h2>
            <ul className="mt-4 space-y-2.5">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
