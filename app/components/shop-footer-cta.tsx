import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section
      id="shop-footer-cta"
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="grid grid-cols-1 place-items-center gap-6 max-w-3xl mx-auto text-center px-6">
        <h2
          id="shop-footer-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--accent-foreground)] text-balance"
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="text-base md:text-lg leading-relaxed text-white/90 max-w-xl">
          League Trainer Registry certification, a custom Poké Ball habitat kit,
          and insured regional delivery come standard with every companion.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <Button asChild size="lg">
            <Link href="/about">Learn about certification</Link>
          </Button>
          <Link
            href="/contact"
            className="text-sm font-semibold text-white underline-offset-4 hover:underline"
          >
            Contact KantoDex Market
          </Link>
        </div>
      </div>
    </section>
  );
}
