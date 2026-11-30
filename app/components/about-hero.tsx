import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="w-full bg-background font-[family-name:var(--font-body)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-12 gap-8">
          {/* Asymmetric left rail rule */}
          <div className="col-span-12 md:col-span-2 md:col-start-1">
            <div className="hidden md:block h-full w-px bg-border" aria-hidden="true" />
            <div className="md:hidden h-px w-16 bg-border mb-8" aria-hidden="true" />
          </div>

          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Our Mission
            </p>

            <h1
              id="about-hero-heading"
              className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-foreground text-balance"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-[65ch] text-base md:text-lg leading-[1.55] text-muted-foreground">
              We are a licensed storefront for individual Pokémon companions,
              offered at transparent tiered prices with League Trainer Registry
              certification, custom Poké Ball habitat kits, elemental care
              guides, and insured regional delivery. Every companion is a
              registered, traceable partner, not just a product.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Shop Pokémon
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
