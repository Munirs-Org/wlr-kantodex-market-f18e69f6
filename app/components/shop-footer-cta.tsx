import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 place-items-center gap-6 px-6 text-center">
        <h2
          id="shop-footer-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)] text-balance"
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="max-w-xl text-base md:text-lg leading-relaxed text-white/90">
          League Trainer Registry certification, a custom Poké Ball habitat kit,
          and insured regional delivery are included with every companion.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button asChild size="lg">
            <a href="/about">Learn about certification</a>
          </Button>
          <Link
            href="/contact"
            className="text-sm font-semibold text-white/90 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            Contact KantoDex Market
          </Link>
        </div>
      </div>
    </section>
  );
}
