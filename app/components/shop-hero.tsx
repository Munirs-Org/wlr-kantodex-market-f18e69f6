import Link from "next/link";
import { Check } from "lucide-react";

const tiers = [
  { name: "Starter", dot: "bg-green-700" },
  { name: "Field", dot: "bg-yellow-500" },
  { name: "Urban", dot: "bg-neutral-500" },
  { name: "Mystic", dot: "bg-purple-600" },
  { name: "Legendary", dot: "bg-[#9a3412]" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Insured regional delivery with habitat kit included",
];

export default function ShopHero() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Shop Pokémon Companion
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#1a1917] md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55524c] md:text-lg">
            Eight companions, each priced plainly and certified before it
            ships. Browse the full registry below and reserve yours today.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
              Tier Legend
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {tiers.map((tier) => (
                <li key={tier.name} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 rounded-full ${tier.dot}`}
                  />
                  <span className="text-sm font-medium text-[#1a1917]">
                    {tier.name}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-2.5 border-t border-[#e2d9c9] pt-6">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                  />
                  <span className="text-sm text-[#55524c]">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5 md:justify-self-end">
            <div className="rounded-xl border border-[#e2d9c9] bg-[#f2efe8] p-6">
              <p className="text-sm leading-relaxed text-[#55524c]">
                Every listing shows its tier and full price up front. Sorting
                and type filters sit with the catalog below.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Browse the registry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
