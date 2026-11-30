import Link from "next/link";
import { Check, Leaf, Sparkles, Building2, ShieldCheck, Crown, BadgeCheck } from "lucide-react";

const tiers = [
  { label: "Starter", icon: Leaf, tone: "text-emerald-700" },
  { label: "Field", icon: Sparkles, tone: "text-amber-700" },
  { label: "Urban", icon: Building2, tone: "text-neutral-600" },
  { label: "Mystic", icon: Sparkles, tone: "text-violet-700" },
];

const trust = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included",
  "Elemental care guide and insured regional delivery",
];

export default function ShopHero() {
  return (
    <section aria-labelledby="shop-hero-heading" className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Centered editorial stack */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e2d9c9] bg-[#f2efe8] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#9a3412]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            The full registry
          </p>
          <h1
            id="shop-hero-heading"
            className="font-display text-4xl font-semibold tracking-tight text-[#1a1917] sm:text-5xl md:text-6xl"
            style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
          >
            Shop KantoDex Market
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#55524c] sm:text-lg">
            Every companion, priced plainly. Browse certified Pokémon companions from
            Starter to Legendary tiers, each arriving habitat-ready with care guides
            and insured regional delivery.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the registry
          </Link>
        </div>

        {/* Asymmetric two-column band: tier legend + trust line */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#1a1917]">
              Tier legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {tiers.map((tier) => (
                <li key={tier.label} className="flex items-center gap-2 text-sm text-[#1a1917]">
                  <tier.icon className={`h-4 w-4 shrink-0 ${tier.tone}`} aria-hidden="true" />
                  <span className="font-medium">{tier.label}</span>
                </li>
              ))}
              <li className="flex items-center gap-2 text-sm text-[#1a1917]">
                <Crown className="h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
                <span className="font-medium">Legendary</span>
              </li>
            </ul>
          </div>
          <div className="md:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#1a1917]">
              What arrives with every companion
            </h2>
            <ul className="mt-4 space-y-3">
              {trust.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#55524c]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-[#1a1917]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#9a3412]" aria-hidden="true" />
              Certified before it ships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
