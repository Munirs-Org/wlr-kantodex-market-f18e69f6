import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#faf8f4]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-12 gap-8">
          {/* Asymmetric left rail rule */}
          <div className="col-span-12 md:col-span-2 md:col-start-1 flex md:justify-end">
            <div className="hidden md:block w-px self-stretch bg-[#dcd6ca]" aria-hidden="true" />
            <span className="md:hidden block h-px w-16 bg-[#9a3412]" aria-hidden="true" />
          </div>

          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              About KantoDex Market
            </p>

            <h1
              id="about-hero-heading"
              className="mt-5 font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-[#1a1917] text-balance"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-[#55524c]">
              Licensed companions, ethically and transparently delivered to
              trainers across the region. Every partner is a registered,
              traceable companion, certified by the League Trainer Registry and
              shipped with its own habitat kit.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-md bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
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
