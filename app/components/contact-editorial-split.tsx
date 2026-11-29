import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-12">
          {/* Left: serif H2 + two-column body copy */}
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-[#1a1917] max-w-[22ch]">
              Contact Kantodex Market
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#55524c] max-w-[52ch]">
              Questions about a companion, a certification, or a habitat kit?
              Our care team reads every message and replies within one business
              day.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8 text-[#1a1917]">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg">
                  Companion inquiries
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  Ask about availability, tiered pricing, or which companion
                  fits your experience level. We will match you with the right
                  fit before anything ships.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg">
                  Certification &amp; delivery
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  Every companion leaves with League Trainer Registry
                  certification and insured regional delivery. We can walk you
                  through the paperwork step by step.
                </p>
              </div>
            </div>
            <div className="mt-10">
              <Link
                href="/wlr-templates/products"
                className="relative z-10 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Browse companions
              </Link>
            </div>
          </div>

          {/* Right: certification still-life photo */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/contact__features__card-image.png"
                alt="Squirtle figurine in habitat tray beside Official Certificate scroll and care guide booklet"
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
