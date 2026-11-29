import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="connect-intro"
      aria-labelledby="connect-intro-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Text column — left */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a3412]">
              Our concierge promise
            </p>
            <h2
              id="connect-intro-heading"
              className="mt-4 font-serif text-4xl leading-[1.1] tracking-[-0.02em] text-[#1a1917] [text-wrap:balance] md:text-5xl"
              style={{ fontFamily: "Fraunces, serif" }}
            >
              Connect with KantoDex Market — Contact Kantodex Market
            </h2>

            <p className="mt-6 max-w-[65ch] text-base leading-relaxed text-[#55524c]">
              Our team of Kanto Region experts is here to support you at every
              stage, from selecting your ideal partner to ensuring safe arrival
              and expert care. Let&apos;s discuss your perfect companion.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
              <div className="min-w-0">
                <p className="text-base leading-relaxed text-[#55524c]">
                  Transparent tiered pricing from Pikachu{" "}
                  <span className="tabular-nums">($490)</span> to Dragonite{" "}
                  <span className="tabular-nums">($2,450)</span>
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-base leading-relaxed text-[#55524c]">
                  Every companion ships with certification, habitat kit, and
                  elemental care guide
                </p>
              </div>
            </div>

            <p className="mt-8 text-base leading-relaxed text-[#55524c]">
              Let&apos;s discuss your perfect companion.
            </p>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Browse companions
              </Link>
            </div>
          </div>

          {/* Image column — right */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/contact__features__card-image.png"
                alt="Squirtle companion with League Trainer Registry certificate and care guide"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
