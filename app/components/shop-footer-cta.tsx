import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function ShopFooterCta() {
  return (
    <section
      className="w-full bg-[#9a3412] py-20 md:py-28"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-body, sans-serif), sans-serif" }}
    >
      <div className="mx-auto grid max-w-3xl grid-cols-1 place-items-center gap-6 px-6 text-center">
        <ShieldCheck className="h-8 w-8 text-white" aria-hidden="true" />
        <h2
          className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-white md:text-4xl"
          style={{ fontFamily: "'Fraunces', var(--font-display, serif), serif" }}
        >
          Every companion arrives certified, covered, and habitat-ready
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/90">
          Each companion ships with League Trainer Registry certification, an insured
          delivery guarantee, and a custom Poké Ball habitat kit. Elemental care guides
          come standard, so day one at home starts calm.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/about"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-7 py-3 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Learn about certification
          </Link>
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
