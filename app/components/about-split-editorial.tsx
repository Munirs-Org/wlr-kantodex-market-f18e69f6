import Link from "next/link";
import { ShieldCheck, PackageCheck, ArrowRight } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Registry-verified before listing",
    body: "LTR verification covers species, move sets, and habitat kit combinations, with insurance on every order.",
  },
  {
    icon: PackageCheck,
    title: "Records confirmed before delivery",
    body: "Data verification confirms each companion's registry record before delivery, so nothing arrives undocumented.",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="ltr-certification-split"
      aria-labelledby="ltr-certification-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
              Certification &amp; Care
            </p>
            <h2
              id="ltr-certification-heading"
              className="mt-4 font-serif text-3xl tracking-tight text-[#1a1917] md:text-4xl"
            >
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#55524c]">
              Every companion passes a physical League Trainer Registry check
              verifying species, method, and habitat readiness before listing.
            </p>

            <div className="mt-8 space-y-6">
              {points.map((point) => (
                <div key={point.title} className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#9a3412] text-white">
                    <point.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg text-[#1a1917]">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-[#55524c]">
                      {point.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-6">
              <h3 className="font-serif text-lg text-[#1a1917]">
                KantoDex Market Habitat Kit
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#55524c]">
                Every companion ships with a custom Poké Ball habitat kit, a
                band companion, and the elemental care guide for its species.
              </p>
              <Link
                href="/shop"
                className="relative z-10 mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#9a3412] hover:underline"
              >
                Browse certified companions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="min-w-0 md:col-span-6 md:pl-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="League Trainer Registry certificate displayed beside an open Poké Ball habitat kit"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
