import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";

const tiers = [
  { name: "Starter", detail: "Pikachu, Bulbasaur, Squirtle" },
  { name: "Field", detail: "Charmander, Eevee" },
  { name: "Urban", detail: "Gyarados" },
  { name: "Mystic", detail: "Gengar" },
  { name: "Legendary", detail: "Dragonite" },
];

const trustPoints = [
  "Every listing includes League Trainer Registry certification",
  "Transparent pricing, no hidden licensing fees",
];

export default function ShopHero() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            KantoDex Market
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.1] md:text-6xl tracking-tight text-[#1a1917] text-balance">
            Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.65] md:text-lg md:leading-[1.65] text-[#55524c]">
            Browse the full registry of certified Pokémon companions at
            transparent tiered prices. Every companion ships with League
            Trainer Registry certification, a custom Poké Ball habitat kit,
            and an elemental care guide.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1a1917] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-12 md:items-start">
          <div className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-6 md:col-span-7 md:p-8">
            <h2 className="font-serif text-xl text-[#1a1917]">
              Registry tier legend
            </h2>
            <p className="mt-2 text-sm leading-[1.65] text-[#55524c]">
              Each companion is placed in one of five certification tiers,
              which sets its price and habitat kit.
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  className="flex items-start gap-3 border-b border-[#dcd6ca] pb-3 last:border-b-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <div className="min-w-0">
                    <dt className="text-sm font-semibold text-[#1a1917]">
                      {tier.name}
                    </dt>
                    <dd className="break-words text-sm leading-[1.6] text-[#55524c]">{tier.detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-[#dcd6ca] bg-[#e8e3d9] p-6 md:col-span-5 md:p-8">
            <div className="flex items-center gap-2">
              <ShieldCheck
                aria-hidden="true"
                className="h-5 w-5 text-[#9a3412]"
              />
              <h2 className="font-serif text-xl text-[#1a1917]">
                Certified, every time
              </h2>
            </div>
            <ul className="mt-5 space-y-4">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#9a3412]"
                  />
                  <span className="text-sm leading-[1.65] text-[#1a1917]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-[1.65] text-[#55524c]">
              Insured regional delivery is arranged for every order, and
              sorting and filtering live in the catalog below so you always
              see the live result count.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
