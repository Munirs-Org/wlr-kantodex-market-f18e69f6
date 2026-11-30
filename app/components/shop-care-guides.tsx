import Link from "next/link";

const guides = [
  {
    element: "Electric",
    title: "Electric care",
    copy: "Grounded habitats, static-safe enrichment, and a steady charge routine keep electric companions bright and settled from day one.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric element care guide",
  },
  {
    element: "Fire",
    title: "Fire care",
    copy: "Heat-regulated enclosures, flame-safe substrates, and daily warmth checks keep fire companions healthy through every season.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire element care guide",
  },
  {
    element: "Water",
    title: "Water care",
    copy: "Filtered aquatic habitats, balanced humidity, and clean-water schedules keep water companions thriving in your home.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Water element care guide",
  },
];

export default function ShopCareGuides() {
  return (
    <section id="shop-care-guides" className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-[var(--foreground)] text-balance">
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its type. Three elements, three simple routines, one healthy companion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <article
              key={guide.element}
              className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface)]">
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium tracking-wide text-[#55524c]">
                  {guide.element}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">{guide.copy}</p>
              </div>
              <Link
                href="/shop"
                aria-label={`Read the ${guide.element} care guide`}
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              />
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
          >
            Read the care standards
          </Link>
        </div>
      </div>
    </section>
  );
}
