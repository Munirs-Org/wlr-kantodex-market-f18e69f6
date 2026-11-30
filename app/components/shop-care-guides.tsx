import Link from "next/link";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    element: "Electric",
    title: "Electric care guide",
    description:
      "Grounded habitats, surge-safe lighting, and a steady play routine keep electric companions bright without overstimulation.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a softly lit habitat",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    description:
      "Heat-graded enclosures, flame-safe substrates, and daily hydration checks form the core of every fire-element routine.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion basking in a warm habitat corner",
  },
  {
    element: "Water",
    title: "Water care guide",
    description:
      "Filtered pools, graded depth zones, and dry resting ledges keep water companions healthy between swims.",
    image: "/assets/images/home__features-2__card-image-3.png",
    alt: "Water companion swimming in a clear filtered pool",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-body, sans-serif), sans-serif" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9a3412]">
            Elemental care
          </p>
          <h2
            className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#1a1917] md:text-4xl"
            style={{ fontFamily: "'Fraunces', var(--font-display, serif), serif" }}
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its type. Each
            card covers habitat setup, feeding rhythm, and the first thirty days at home.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <article
              key={guide.element}
              className="relative overflow-hidden rounded-[8px] border border-[#dcd6ca] bg-[#faf8f4] transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`Read the ${guide.element.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <div className="relative h-44 w-full overflow-hidden border-b border-[#dcd6ca]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2 p-5">
                <span className="mb-1.5 inline-flex max-w-full self-start truncate rounded-[6px] border border-[#dcd6ca] bg-[#f2efe8] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                  {guide.element}
                </span>
                <h3
                  className="text-xl font-semibold text-[#1a1917]"
                  style={{ fontFamily: "'Fraunces', var(--font-display, serif), serif" }}
                >
                  {guide.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#55524c]">{guide.description}</p>
              </div>
              <div className="relative z-10 p-5 pt-0">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] border border-[#dcd6ca] bg-[#faf8f4] px-4 py-2 text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  Read the care standards
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
