import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="grid grid-cols-1 place-items-center gap-6 max-w-3xl mx-auto text-center px-6">
        <h2
          id="shop-footer-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-white text-balance"
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-xl">
          Each companion ships with League Trainer Registry certification,
          insured regional delivery, and a custom Poké Ball habitat kit.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button asChild size="lg">
            <Link href="/about">Learn about certification</Link>
          </Button>
          <Link
            href="/contact"
            className="text-white underline underline-offset-4 decoration-white/50 hover:decoration-white transition-colors"
          >
            Contact KantoDex Market
          </Link>
        </div>
      </div>
    </section>
  );
}
