import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-[var(--foreground)]">
              Connect with KantoDex Market
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-foreground)] max-w-[60ch]">
              Contact Kantodex Market for companion availability, certification
              questions, or delivery planning. Our team replies to every inquiry
              within one business day.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 max-w-[65ch]">
              <p className="text-base leading-relaxed text-[var(--foreground)]">
                Every companion ships with League Trainer Registry certification,
                a custom Poké Ball habitat kit, and an elemental care guide
                matched to its type.
              </p>
              <p className="text-base leading-relaxed text-[var(--foreground)]">
                Tell us which companion you have in mind and we will confirm
                current availability, transparent tiered pricing, and insured
                regional delivery timelines.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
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
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
