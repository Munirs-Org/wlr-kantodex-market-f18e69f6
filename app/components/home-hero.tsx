import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certified",
  "Habitat kit and care guide included",
  "Insured regional delivery",
];

export default function HomeHero() {
  return (
    <section className="w-full bg-[var(--surface-alt)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left flanking studio visual */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-[var(--border)]">
              <img
                src="/assets/images/home__hero__background.png"
                alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Centered editorial column */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              KantoDex Market
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Choose your companion
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground,--color-muted)] md:text-lg">
              Certified Pokémon companions at transparent tiered prices, each
              delivered with a habitat kit, elemental care guide, and insurance.
            </p>
            <ul className="mt-7 flex flex-col items-center gap-2.5">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)]">
                    <Check className="h-3 w-3 text-white" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/shop"
              className="mt-9 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-8 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            >
              Shop Pokémon
            </Link>
          </div>

          {/* Right flanking studio visual */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-[var(--border)]">
              <img
                src="/assets/images/home__product-grid__product.png"
                alt="Bulbasaur companion figurine in a mossy glass habitat beside a Poké Ball in its presentation box"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mobile flanking visuals stack below the copy */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:hidden">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] border border-[var(--border)]">
            <img
              src="/assets/images/home__hero__background.png"
              alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] border border-[var(--border)]">
            <img
              src="/assets/images/home__product-grid__product.png"
              alt="Bulbasaur companion figurine in a mossy glass habitat beside a Poké Ball in its presentation box"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
