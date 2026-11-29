import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Which Companion is Right for You?",
    body: "Expert matching for your battling style and collection goals.",
    href: "/shop",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Water droplet rippling, symbolizing elemental companion matching",
  },
  {
    title: "Securing Your Partner's Arrival",
    body: "Transit, packaging, and insured delivery guarantees.",
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "KantoDex Market shipping box ready for insured delivery",
  },
  {
    title: "Authenticating Your Companion",
    body: "Certification process, verification, and registry benefits.",
    href: "/about",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Official League Trainer Registry certificate with Poké Ball",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="guidance-trio"
      aria-labelledby="guidance-trio-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
          Guidance Trio
        </p>
        <h2
          id="guidance-trio-heading"
          className="mt-3 font-serif text-4xl tracking-tight text-stone-900 md:text-5xl"
        >
          Guidance Trio
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-700">
          Three ways our concierge helps before you commit.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
          {cards.map((card) => (
            <article
              key={card.title}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2efe8]">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl text-stone-900">
                  {card.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-stone-700">
                  {card.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
              <Link
                href={card.href}
                className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
              >
                <span className="sr-only">{card.title}</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
          >
            Contact the concierge
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
