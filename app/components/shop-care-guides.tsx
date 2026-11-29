import Link from "next/link";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    element: "Electric",
    title: "Electric care guide",
    copy: "Pikachu and other electric companions need grounded play space, insulated perches, and a steady charge routine. We include a voltage-safe habitat checklist with every delivery.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a warm habitat",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    copy: "Charmander thrives with a flame-regulated enclosure, heat-tolerant bedding, and daily hydration checks. Our trainers walk you through the first week of settling in.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion in a flame-regulated enclosure",
  },
  {
    element: "Water",
    title: "Water care guide",
    copy: "Squirtle and other water companions arrive with a filtered tank plan, balanced salinity notes, and a feeding schedule tuned to their natural rhythm.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water companion swimming in a clear filtered tank",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      aria-labelledby="shop-care-guides-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2
            id="shop-care-guides-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-[#1a1917] tracking-tight"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide written by our
            trainers, so day one at home feels as settled as day one at the
            market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <article
              key={guide.element}
              className="relative overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9a3412]">
                  {guide.element}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {guide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </p>
              </div>
              <Link
                href="/contact"
                aria-label={`Ask about the ${guide.element.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
              />
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
