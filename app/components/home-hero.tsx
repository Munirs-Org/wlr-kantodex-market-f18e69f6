import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certification",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery",
];

export default function HomeHero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative overflow-hidden bg-[var(--background)]"
    >
      <div className="relative flex min-h-[78svh] items-center justify-center py-20 md:py-28">
        <img
          src="/assets/images/home__hero__background.png"
          alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--background)_0%,var(--background)_45%,transparent_100%)] opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--background)]/65"
        />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            KantoDex Market
          </p>
          <h1
            id="home-hero-heading"
            className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl"
          >
            Choose your companion
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
            Certified Pokémon companions at transparent tiered prices, each
            delivered with habitat kit, care guide, and insurance.
          </p>

          <ul className="mt-7 flex flex-col items-center gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
            {keyPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]"
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]">
                  <Check
                    className="h-3 w-3 text-[var(--primary-foreground)]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-8 py-3.5 text-base font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Shop Pokémon
          </Link>
        </div>
      </div>
    </section>
  );
}
