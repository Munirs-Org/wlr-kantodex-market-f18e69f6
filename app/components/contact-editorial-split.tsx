import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: serif H2 + two-column body copy */}
          <div className="lg:col-span-7">
            <h2 className="font-[Fraunces,serif] text-3xl md:text-4xl leading-tight text-[#1a1917] max-w-[22ch]">
              Connect with KantoDex Market
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#55524c] max-w-[52ch]">
              Contact Kantodex Market for certification details, habitat kit
              questions, or delivery timing. Our team replies to every inquiry
              within one business day.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[#55524c]">
              <p className="text-sm leading-relaxed">
                Ask about League Trainer Registry certification, elemental care
                guides, or which companion fits your experience level. We keep
                pricing transparent on every tier, from Pikachu to Dragonite.
              </p>
              <p className="text-sm leading-relaxed">
                Every companion ships insured with a custom Poké Ball habitat
                kit and its Official Certificate. Tell us what you are looking
                for and we will point you to the right companion.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/shop"
                className="relative z-10 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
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
