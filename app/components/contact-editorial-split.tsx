import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-[#1a1917]">
              Connect with KantoDex Market
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[#55524c] leading-relaxed">
              <p>
                Every companion we place travels with League Trainer Registry
                certification, a custom Poké Ball habitat kit, and an elemental
                care guide written for its type. If you have questions before
                you choose, our team is glad to walk you through each tier.
              </p>
              <p>
                Ask about transparent pricing, insured regional delivery, or
                which companion fits your home and routine. We answer every
                inquiry personally, so you can bring home a certified companion
                with complete confidence.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/wlr-templates/products"
                className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Browse companions
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8]">
              <div className="aspect-[4/5] w-full">
                <img
                  src="/assets/images/contact__features__card-image.png"
                  alt="Squirtle figurine in habitat tray beside Official Certificate scroll and care guide booklet"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
