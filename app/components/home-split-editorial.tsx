import Link from "next/link";
import { BadgeCheck } from "lucide-react";

export default function HomeSplitEditorial() {
  return (
    <section
      id="certified"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#9a3412]">
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            League Trainer Registry
          </span>
          <h2 className="font-[Fraunces,serif] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
            Certified before it ships
          </h2>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
            Every companion passes a full League Trainer Registry check before
            leaving our care. You receive the official certificate, the
            companion&apos;s elemental care guide, and a custom Poké Ball
            habitat kit in the same insured delivery.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Learn about our standards
          </Link>
        </div>
        <div className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4]">
          <img
            src="/assets/images/home__features__card-image.png"
            alt="Official League Trainer Registry certificate beside a Poké Ball on terracotta surface"
            loading="eager"
            decoding="sync"
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
