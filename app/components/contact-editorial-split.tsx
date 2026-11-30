import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: serif H2 + two-column body copy */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-tight text-[#1a1917] md:text-4xl">
              Contact Kantodex Market
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Every companion leaves our care with League Trainer Registry
              certification, a custom Poké Ball habitat kit, and an elemental
              care guide. Tell us which companion you have in mind and our team
              will walk you through pricing, habitat setup, and insured
              regional delivery.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 text-base leading-relaxed text-[#55524c] sm:grid-cols-2">
              <p>
                Transparent tiered pricing means the number you see is the
                number you pay. Pikachu starts at $490 and Dragonite at $2,450,
                with certification paperwork included in every tier.
              </p>
              <p>
                Prefer to browse first? Our full companion catalog lists each
                Pokémon with its certification status, habitat kit contents,
                and delivery coverage before you commit.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/shop"
                className="relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Browse companions
              </Link>
            </div>
          </div>

          {/* Right: certification still-life photo */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8]">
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
