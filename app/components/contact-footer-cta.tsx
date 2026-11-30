import Link from "next/link";

export default function ContactFooterCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="w-full bg-[var(--accent)]"
      style={{ backgroundColor: "#9a3412" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative min-h-[240px] w-full overflow-hidden rounded-[12px]">
              <img
                src="/assets/images/contact__cta__background.png"
                alt="Glossy Poké Ball on cream surface with terracotta backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2
              id="contact-cta-heading"
              className="font-[family-name:var(--font-display)] text-3xl leading-tight text-white md:text-4xl"
            >
              Ready to Start Your Journey? Find Your Companion.
            </h2>
            <p className="mt-4 max-w-prose text-base text-white/90">
              Browse certified companions at transparent prices and bring home a
              friend backed by League Trainer Registry certification and insured
              regional delivery.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
