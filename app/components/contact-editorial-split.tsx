import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-[var(--foreground)]">
              Connect with KantoDex Market
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 text-[var(--foreground)]/80 md:grid-cols-2">
              <p className="text-base leading-relaxed">
                Every companion we place is League Trainer Registry certified,
                priced plainly, and matched to the habitat kit it needs. Tell us
                where you are in your trainer journey and we will guide you to
                the right fit.
              </p>
              <p className="text-base leading-relaxed">
                Questions about certification, elemental care guides, or insured
                regional delivery? Our team reads every inquiry and replies with
                clear, practical next steps.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/shop"
                className="relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                Browse companions
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/contact__features__card-image.png"
                alt="Squirtle figurine in habitat tray beside Official Certificate scroll and care guide booklet"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
