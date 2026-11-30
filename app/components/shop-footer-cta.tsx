import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function ShopFooterCta() {
  return (
    <section
      aria-labelledby="shop-footer-cta-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 place-items-center gap-6 px-6 text-center">
        <ShieldCheck
          aria-hidden="true"
          className="h-10 w-10 text-[var(--accent-foreground)]"
        />
        <h2
          id="shop-footer-cta-heading"
          className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--accent-foreground)] md:text-4xl"
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/90">
          League Trainer Registry certification, a custom Poké Ball habitat kit,
          and insured regional delivery come standard with every companion.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Learn about certification
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[8px] border border-white/60 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
