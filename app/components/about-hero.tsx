import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="w-full bg-background py-20 md:py-28"
      aria-labelledby="about-hero-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-2 md:col-start-1 flex justify-start">
            <span
              aria-hidden="true"
              className="hidden md:block h-full w-px bg-primary/40"
            />
          </div>

          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-primary"
              />
              Our Mission
            </p>

            <h1
              id="about-hero-heading"
              className="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
              Licensed KantoDex Market companions are ethically and
              transparently delivered, meeting the highest standards of
              certification and care. We aim to bridge the gap between
              competitive battling, companion collecting, and simplified,
              transparent retail for trainers across the region. Each partner
              is a registered, traceable companion, not just a product.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
