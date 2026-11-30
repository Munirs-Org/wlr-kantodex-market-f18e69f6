import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-1 hidden md:block">
            <div
              aria-hidden="true"
              className="h-full w-px bg-[#dcd6ca]"
            />
          </div>
          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#9a3412]">
              Our Mission
            </p>
            <h1
              id="about-hero-heading"
              className="mt-4 font-[family-name:var(--font-display)] text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-[#1a1917]"
            >
              About KantoDex Market
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#55524c]">
              Licensed companions delivered ethically and transparently, meeting
              the highest standards of certification and care. Every partner is
              a registered, traceable companion, not just a product.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
