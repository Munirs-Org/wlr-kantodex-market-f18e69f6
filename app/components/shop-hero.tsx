import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";

const tiers = [
  { label: "Starter", dot: "bg-green-600" },
  { label: "Field", dot: "bg-yellow-500" },
  { label: "Urban", dot: "bg-neutral-500" },
  { label: "Tier tag", dot: "bg-indigo-400" },
  { label: "Mystic", dot: "bg-purple-500" },
  { label: "Legendary", dot: "bg-[#9a3412]" },
];

const trust = [
  "League Trainer Registry certification with every companion",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery",
];

export default function ShopHero() {
  return (
    <section
      id="shop-hero"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="shop-hero-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
            Shop Pokémon Companion
          </p>
          <h1
            id="shop-hero-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#1a1917] md:text-6xl"
          >
            Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55524c] md:text-lg">
            Every companion, priced plainly, from Pikachu to Dragonite. Each one
            arrives League Trainer Registry certified with a habitat kit and
            insured regional delivery.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
              Tier legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {tiers.map((tier) => (
                <li key={tier.label} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 rounded-full ${tier.dot}`}
                  />
                  <span className="text-sm text-[#1a1917]">{tier.label}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-3">
              {trust.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  <span className="text-sm text-[#55524c]">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl border border-[#e2d9c9] bg-[#f2efe8] p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#9a3412]"
                />
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
                  Registry certified
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                Every listing in the catalog below carries its tier tag and
                transparent price. Sorting and filtering controls live with the
                catalog grid, so you can arrange the registry exactly how you
                like.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
