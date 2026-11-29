import Link from "next/link";
import { Zap, Flame, Droplets, ArrowRight } from "lucide-react";

type CareGuide = {
  element: string;
  title: string;
  copy: string;
  points: string[];
  image?: { src: string; alt: string };
  icon: React.ReactNode;
};

const guides: CareGuide[] = [
  {
    element: "Electric",
    title: "Electric care",
    copy: "Grounding mats and surge-safe habitat kits keep Pikachu-class companions comfortable from day one.",
    points: ["Grounded rest mats", "Surge-safe habitat kit"],
    icon: <Zap className="h-4 w-4" aria-hidden="true" />,
  },
  {
    element: "Fire",
    title: "Fire care",
    copy: "Flame-safe enclosures and thermal comfort guidance suit Charmander-class companions at every stage.",
    points: ["Flame-safe enclosure", "Thermal comfort plan"],
    image: {
      src: "/assets/images/home__features-2__card-image.png",
      alt: "Fire-type habitat care — controlled warm flame",
    },
    icon: <Flame className="h-4 w-4" aria-hidden="true" />,
  },
  {
    element: "Water",
    title: "Water care",
    copy: "Filtered aquatic habitats and hydration schedules keep Squirtle-class companions thriving.",
    points: ["Filtered aquatic habitat", "Hydration schedule"],
    image: {
      src: "/assets/images/home__features-2__card-image-2.png",
      alt: "Water-type habitat care — clean rippling water",
    },
    icon: <Droplets className="h-4 w-4" aria-hidden="true" />,
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="elemental-care"
      aria-labelledby="elemental-care-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Elemental care guides
          </p>
          <h2
            id="elemental-care-heading"
            className="mt-3 font-serif text-3xl md:text-4xl text-[#1a1917]"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#55524c] md:text-base">
            Every companion ships with an elemental care guide matched to its
            type, habitat setup, feeding rhythm, and bonding rituals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {guides.map((guide) => (
            <article
              key={guide.element}
              className="relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-transform duration-200 hover:-translate-y-1 focus-within:-translate-y-1"
            >
              {guide.image ? (
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#e8e3d9]">
                  <img
                    src={guide.image.src}
                    alt={guide.image.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#f2efe8]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#dcd6ca] bg-[#faf8f4] text-[#9a3412]">
                    {guide.icon}
                  </span>
                </div>
              )}

              <div className="flex min-w-0 flex-1 flex-col p-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#dcd6ca] bg-[#f2efe8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#9a3412]">
                  {guide.icon}
                  {guide.element}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-[#1a1917]">
                  {guide.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </p>
                <ul className="mt-4 space-y-2">
                  {guide.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-[#55524c]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="after:absolute after:inset-0 after:focus-visible:ring-2 after:focus-visible:ring-[#9a3412] focus-visible:outline-none"
              >
                <span className="sr-only">
                  Read the care standards for {guide.element.toLowerCase()}-type
                  companions
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12 md:mt-16">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
