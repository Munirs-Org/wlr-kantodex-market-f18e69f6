import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#faf8f4]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-12 md:py-28">
        {/* Left editorial text column */}
        <div className="relative z-10 md:col-span-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
            KantoDex Market
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-tight text-[#1a1917] sm:text-5xl lg:text-6xl">
            Choose your
            <br />
            companion
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[#55524c] sm:text-lg">
            Certified Pokémon companions at transparent tiered prices, each
            delivered with habitat kit, care guide, and insurance.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Shop Pokémon
            </Link>
          </div>
        </div>

        {/* Right hero product photograph */}
        <div className="relative md:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#e2d9c9]">
            <img
              src="/assets/images/home__hero__background.png"
              alt="Studio-lit Pikachu and Eevee figurines in glass terrarium habitat beside a Poké Ball on cream backdrop"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Directional edge gradient fading from the page surface into the subject */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, rgba(250,248,244,0.85) 0%, rgba(250,248,244,0.35) 30%, rgba(250,248,244,0) 55%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
