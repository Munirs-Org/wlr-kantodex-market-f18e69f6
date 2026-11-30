import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certified",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery",
];

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--surface-alt)]">
      {/* Background layer */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/assets/images/home__hero__background.png"
          alt=""
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--surface-alt)]/70 via-[var(--surface-alt)]/40 to-[var(--surface-alt)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left flank visual */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border)]">
              <img
                src="/assets/images/home__product-grid__product-3.png"
                alt="Bulbasaur companion figurine in a glass habitat beside a Poké Ball"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Centered editorial column */}
          <div className="flex flex-col items-center text-center lg:col-span-6">
            <p className="mb-4 inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              KantoDex Market
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Choose your companion
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              Certified Pokémon companions at transparent tiered prices, each
              delivered with habitat kit, care guide, and insurance.
            </p>
            <ul className="mt-7 flex flex-col items-center gap-2.5">
              {keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)]">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/shop"
              className="mt-9 inline-flex items-center justify-center rounded-lg bg-[var(--primary)] px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            >
              Shop Pokémon
            </Link>
          </div>

          {/* Right flank visual */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--border)]">
              <img
                src="/assets/images/home__product-grid__product-3.png"
                alt="Bulbasaur companion figurine in a glass habitat beside a Poké Ball"
                loading="eager"
                decoding="sync"
                className="h-full w-full -scale-x-100 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
