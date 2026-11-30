import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certified",
  "Habitat kit and care guide included",
  "Insured regional delivery",
];

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#faf8f4]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-12 md:py-28">
        <div className="relative z-10 md:col-span-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
            KantoDex Market
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#1a1917] sm:text-5xl lg:text-6xl">
            Choose your Pokémon companion
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#55524c] sm:text-lg">
            Certified Pokémon companions at transparent tiered prices, each
            delivered with a habitat kit, care guide, and insurance.
          </p>
          <ul className="mt-6 space-y-2.5">
            {keyPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-[#1a1917]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9a3412]">
                  <Check className="h-3 w-3 text-white" strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>
        <div className="relative md:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#e2d9c9]">
            <img
              src="/assets/images/home__hero__background.png"
              alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#faf8f4] to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
