import Link from "next/link";
import { BadgeCheck } from "lucide-react";

export default function HomeSplitEditorial() {
  return (
    <section
      id="certified-before-it-ships"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2">
        {/* Text left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-md border border-[#dcd6ca] bg-[#f2efe8] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#9a3412]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            League Trainer Registry
          </span>
          <h2 className="mt-5 font-[Fraunces,serif] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
            Certified before it ships
          </h2>
          <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-[#55524c]">
            Every companion leaves KantoDex Market with a League Trainer
            Registry certificate verifying its health screening, elemental
            profile, and trainer match. You see the certification before the
            Poké Ball is ever sealed.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Learn about our standards
          </Link>
        </div>

        {/* Photograph right */}
        <div className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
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
