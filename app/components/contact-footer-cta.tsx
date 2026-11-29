import Link from "next/link";

export default function ContactFooterCta() {
  return (
    <section
      id="closing-cta"
      data-region="contact-footer-cta"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
      style={{ backgroundColor: "#9a3412" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="col-span-1 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full min-h-[220px] overflow-hidden rounded-xl">
              <img
                src="/assets/images/contact__cta__background.png"
                alt="Glossy Poké Ball on a cream surface against a terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="col-span-1 min-w-0 lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              Begin your journey
            </p>
            <h2 className="mt-4 font-serif text-4xl tracking-tight text-white md:text-5xl">
              Ready to Start Your Journey? Find Your Companion.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90">
              Eight companions, transparent tiered pricing, and insured regional
              delivery, the market is open.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-md bg-white px-7 py-3 text-base font-semibold text-[#9a3412] hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#9a3412]"
              >
                Shop Pokémon
              </Link>
            </div>
            <p className="mt-6 text-sm tabular-nums text-white/80">
              Companions from $490 (Pikachu) to $2,450 (Dragonite)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
