import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Text column */}
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-3xl leading-tight text-[var(--foreground)] md:text-4xl">
              Connect with KantoDex Market
            </h2>
            <p className="mt-3 text-lg text-[#55524c]">
              Contact Kantodex Market
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 text-[var(--foreground)] sm:grid-cols-2">
              <p className="text-base leading-relaxed">
                Every companion leaves our care with League Trainer Registry
                certification, a custom Poké Ball habitat kit, and an elemental
                care guide matched to its type. If you have a question about a
                companion, a certification, or an order in transit, our team is
                ready to help.
              </p>
              <p className="text-base leading-relaxed">
                Send us a note through the inquiry form and we will respond with
                clear, transparent answers about pricing, availability, and
                insured regional delivery. No pressure, no hidden fees, just
                honest guidance from trainers who care for these companions
                every day.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#7c2b0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                Browse companions
              </Link>
            </div>
          </div>

          {/* Image column */}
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
