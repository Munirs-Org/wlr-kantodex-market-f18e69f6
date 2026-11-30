import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ShopFooterCta() {
  return (
    <section className="w-full bg-[var(--accent)] py-20 md:py-28">
      <div className="grid grid-cols-1 place-items-center gap-6 max-w-3xl mx-auto text-center px-6">
        <h2 className="font-display text-3xl md:text-4xl leading-tight text-white">
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-xl">
          League Trainer Registry certification, insured delivery, and a custom
          Poké Ball habitat kit ship with every companion.
          <br className="hidden md:block" />
          Transparent pricing from KantoDex Market, always.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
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
