import Link from "next/link";

export default function ContactEditorialSplit() {
  return (
    <section
      id="contact-editorial-split"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: serif H2 + two-column body copy */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-tight text-[var(--foreground)] md:text-4xl">
              Connect with KantoDex Market
            </h2>
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-[var(--muted-foreground)]">
              Contact Kantodex Market for certification questions, care
              guidance, or delivery details.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                Every companion ships with League Trainer Registry
                certification, an elemental care guide, and a custom Poké Ball
                habitat kit. Our team can walk you through any of these before
                you reserve.
              </p>
              <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                Send us a note through the inquiry form and we will reply with
                transparent tiered pricing, insured regional delivery options,
                and the certification status of the companion you have in mind.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              >
                Browse companions
              </Link>
            </div>
          </div>

          {/* Right: certification still-life photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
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
