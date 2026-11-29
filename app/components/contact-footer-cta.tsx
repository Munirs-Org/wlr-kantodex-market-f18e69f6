import Link from "next/link";

export default function ContactFooterCta() {
  return (
    <section
      id="closing-cta"
      aria-labelledby="closing-cta-heading"
      className="w-full bg-[#9a3412]"
      style={{ paddingTop: "clamp(72px,10vw,140px)", paddingBottom: "clamp(72px,10vw,140px)" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Poké Ball still-life — left column */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative overflow-hidden rounded-[14px] border border-[#dcd6ca]/40 bg-[#f2efe8]">
              <img
                src="/assets/images/contact__cta__background.png"
                alt="Glossy Poké Ball on a cream surface against a terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Serif CTA headline + button — right column */}
          <div className="lg:col-span-7 min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-200">
              Begin your journey
            </p>
            <h2
              id="closing-cta-heading"
              className="mt-4 font-serif text-4xl tracking-tight text-stone-900 md:text-5xl"
              style={{ textWrap: "balance" }}
            >
              Ready to Start Your Journey? Find Your Companion.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-700">
              Eight companions, transparent tiered pricing, and insured regional
              delivery — the market is open.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#1a1917] px-7 py-3.5 text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2 focus-visible:ring-offset-[#9a3412] hover:bg-[#33302b]"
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
