import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section
      id="shop-footer-cta"
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-stone-900"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20 md:py-28">
        <div className="grid grid-cols-1 place-items-center gap-6 max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Ensuring the bond
          </p>
          <h2
            id="shop-footer-cta-heading"
            className="font-serif text-3xl md:text-5xl text-stone-50 text-balance"
          >
            Every companion arrives certified, covered, and habitat-ready
          </h2>
          <p className="text-base text-stone-300 leading-relaxed">
            Each reservation includes League Trainer Registry certification,
            insured regional delivery, and a custom Poké Ball habitat kit.
            Questions before you reserve? Our concierge is one email away.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button asChild>
              <Link
                href="/about"
                className="focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900"
              >
                Learn about certification
              </Link>
            </Button>
            <a
              href="mailto:concierge@kantodexmarket.com"
              aria-label="Email our concierge at concierge@kantodexmarket.com"
              className="text-sm font-medium text-amber-400 underline-offset-4 hover:underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-900 rounded"
            >
              Concierge: concierge@kantodexmarket.com
            </a>
          </div>
          <p className="text-sm text-stone-400">
            Insured regional delivery on every order
          </p>
        </div>
      </div>
    </section>
  );
}
