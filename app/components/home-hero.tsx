import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certified",
  "Custom Poké Ball habitat kit included",
  "Insured regional delivery",
];

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden min-h-[78svh] flex items-center justify-center py-20 md:py-28">
      <img
        src="/assets/images/home__hero__background.png"
        alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
        loading="eager"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(250,248,244,0.82) 0%, rgba(250,248,244,0.55) 55%, rgba(250,248,244,0) 100%)",
        }}
      />
      <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center px-6">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground,#55524c)]">
          KantoDex Market
        </p>
        <h1 className="font-[var(--font-display),serif] text-4xl md:text-6xl font-semibold tracking-tight text-[var(--foreground)] text-balance">
          Choose your companion
        </h1>
        <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-[var(--muted-foreground,#55524c)]">
          Certified Pokémon companions at transparent tiered prices, each
          delivered with habitat kit, care guide, and insurance.
        </p>
        <ul className="mt-7 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-sm font-medium text-[var(--foreground)]"
            >
              <Check
                aria-hidden="true"
                className="h-4 w-4 text-[var(--primary)]"
                strokeWidth={2.5}
              />
              {point}
            </li>
          ))}
        </ul>
        <Link
          href="/shop"
          className="mt-9 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-8 py-3.5 text-base font-semibold text-[var(--primary-foreground,#ffffff)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
        >
          Shop Pokémon
        </Link>
      </div>
    </section>
  );
}
