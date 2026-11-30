import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8">
          {/* Asymmetric left rail rule */}
          <div className="col-span-12 md:col-span-2 md:col-start-1 flex md:justify-end">
            <span
              aria-hidden="true"
              className="hidden md:block w-px self-stretch bg-[#9a3412]/40"
            />
          </div>

          <div className="col-span-12 md:col-start-3 md:col-span-8 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              Our Mission
            </p>

            <h1
              id="about-hero-heading"
              className="mt-4 font-[family-name:var(--font-display,var(--font-fraunces,Fraunces))] text-4xl md:text-5xl leading-[1.1] tracking-tight text-[#1a1917]"
            >
              About KantoDex Market
            </h1>

            <p className="mt-6 max-w-[62ch] text-base md:text-lg leading-relaxed text-[#55524c]">
              KantoDex Market is a licensed store for individual Pokémon
              companions, offered at transparent tiered prices. Every companion
              ships with League Trainer Registry certification, a custom Poké
              Ball habitat kit, an elemental care guide, and insured regional
              delivery.
            </p>

            <ul className="mt-6 space-y-2">
              {[
                "League Trainer Registry certification with every companion",
                "Custom Poké Ball habitat kit included",
                "Insured regional delivery on all orders",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-[#1a1917]">
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#9a3412]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#9a3412] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Questions about a companion? Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
