import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="connect-intro"
      aria-labelledby="connect-intro-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 items-start">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-800 font-medium">
              Our concierge promise
            </p>
            <h2
              id="connect-intro-heading"
              className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-stone-900 [text-wrap:balance]"
            >
              Connect with KantoDex Market — Contact Kantodex Market
            </h2>
            <p className="mt-6 text-base text-stone-700 leading-relaxed max-w-[65ch]">
              Our team of Kanto Region experts supports you at every stage — from
              selecting your ideal companion to League Trainer Registry
              certification and insured regional delivery.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-stone-700 leading-relaxed">
              <p className="min-w-0">
                Transparent tiered pricing from Pikachu ($490) to Dragonite
                ($2,450), with every figure published plainly before you commit.
              </p>
              <p className="min-w-0">
                Every companion ships with certification, habitat kit, and
                elemental care guide — let&apos;s discuss your perfect companion.
              </p>
            </div>
            <div className="mt-10">
              <Link
                href="/wlr-templates/products"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
              >
                Browse companions
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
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
