import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

export default function ShopFooterCta() {
  return (
    <section
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-[var(--neutral-dark)] py-20 md:py-28"
      style={{ backgroundColor: "#1a1917" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 place-items-center gap-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            Ensuring the bond
          </p>
          <h2
            id="shop-footer-cta-heading"
            className="font-serif text-3xl text-stone-50 text-balance md:text-5xl"
          >
            Every companion arrives certified, covered, and habitat-ready
          </h2>
          <p className="text-base leading-relaxed text-stone-300">
            Each reservation includes League Trainer Registry certification,
            insured regional delivery, and a custom Poké Ball habitat kit.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/about">Learn about certification</Link>
            </Button>
            <a
              href="mailto:concierge@kantodexmarket.com"
              aria-label="Email the KantoDex Market concierge at concierge@kantodexmarket.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-stone-300 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              concierge@kantodexmarket.com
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
