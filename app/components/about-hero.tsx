import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "League Trainer Registry certification with every companion",
  "Transparent, tiered pricing on all eight companions",
];

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="about-hero-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-1 md:col-start-2">
            <div
              aria-hidden="true"
              className="hidden md:block h-full w-px bg-[#dcd6ca]"
            />
          </div>
          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              About KantoDex Market
            </p>
            <h1
              id="about-hero-heading"
              className="mt-5 font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-[#1a1917]"
            >
              About KantoDex Market
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#55524c]">
              We are a licensed storefront for individual Pokémon companions,
              delivered ethically and transparently at plainly tiered prices.
              Every partner is a registered, traceable companion, not just a
              product, bridging competitive battling, companion collecting, and
              simplified retail for trainers across the region.
            </p>
            <ul className="mt-8 space-y-3">
              {keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9a3412]/10">
                    <Check className="h-3.5 w-3.5 text-[#9a3412]" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#1a1917]">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Shop Pokémon
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[8px] border border-[#dcd6ca] bg-transparent px-6 py-3 text-sm font-semibold text-[#1a1917] transition-colors hover:border-[#9a3412] hover:text-[#9a3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
