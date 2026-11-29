import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Asymmetric left rail rule */}
          <div
            aria-hidden="true"
            className="hidden md:col-span-2 md:flex md:justify-end"
          >
            <span className="mt-2 block h-full w-px bg-[#dcd6ca]" />
          </div>

          <div className="min-w-0 md:col-start-3 md:col-span-8">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
              About Kantodex Market
            </p>

            <h1
              id="about-hero-heading"
              className="mt-4 font-serif text-4xl md:text-6xl tracking-tight text-[#1a1917] text-balance"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#55524c] max-w-2xl">
              About KantoDex Market — About Kantodex Market. Licensed
              e-commerce store selling individual Pokémon companions at
              transparent tiered prices, complete with League Trainer Registry
              certification, custom Poké Ball habitat kits, elemental care
              guides, and insured regional delivery.
            </p>

            <ul className="mt-8 space-y-3 text-base text-[#1a1917]">
              <li className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                />
                Each partner is a registered, traceable companion — not just a
                product
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                />
                Transparent tiered pricing from Pikachu ($490) to Dragonite
                ($2,450)
              </li>
              <li className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                />
                League Trainer Registry certification with every companion
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 active:translate-y-px"
              >
                Shop Pokémon
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center text-sm font-semibold text-[#1a1917] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
