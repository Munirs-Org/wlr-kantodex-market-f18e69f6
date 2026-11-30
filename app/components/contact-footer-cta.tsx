import Link from "next/link";

export default function ContactFooterCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px]">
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
            <p className="mt-4 max-w-prose text-base leading-relaxed text-white/90">
              Browse certified companions at transparent tiered prices, each
              arriving with League Trainer Registry certification, a custom
              habitat kit, and insured regional delivery.
            </p>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
