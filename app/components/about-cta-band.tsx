import Link from "next/link";

export default function AboutCtaBand() {
  return (
    <section
      id="about-cta-band"
      aria-labelledby="about-cta-heading"
      className="w-full bg-[#9a3412] py-20 md:py-28 font-[family-name:var(--font-body)]"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <h2
          id="about-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-white text-balance"
        >
          Questions about a companion?
        </h2>
        <p className="text-base md:text-lg leading-[1.55] text-white/90 max-w-[65ch]">
          Our team is glad to help you choose the right companion, review care
          needs, or walk through certification and delivery details.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-sm"
          >
            Contact us
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#9a3412] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Shop Pokémon
          </Link>
        </div>
      </div>
    </section>
  );
}
