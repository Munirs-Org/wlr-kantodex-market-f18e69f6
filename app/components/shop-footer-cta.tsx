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
          className="font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--accent-foreground)] md:text-4xl"
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/90">
          Each companion ships with League Trainer Registry certification, a
          custom Poké Ball habitat kit, and an elemental care guide. Insured
          regional delivery brings it all safely to your door.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Button asChild>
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
