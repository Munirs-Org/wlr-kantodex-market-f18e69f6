import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards = [
  {
    slotId: "guidance-matching",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Water droplet rippling, symbolizing elemental companion matching",
    title: "Which Companion is Right for You?",
    description:
      "Expert matching for your battling style and collection goals — our concierge pairs you with the companion that fits.",
  },
  {
    slotId: "guidance-delivery",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "KantoDex Market shipping box ready for insured delivery",
    title: "Securing Your Partner's Arrival",
    description:
      "Transit, packaging, and insured delivery guarantees — every companion travels protected from our care to your door.",
  },
  {
    slotId: "guidance-certification",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Official League Trainer Registry certificate with Poké Ball",
    title: "Authenticating Your Companion",
    description:
      "The certification process, verification, and registry benefits — League Trainer Registry papers with every companion.",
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
          style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
        >
          Guidance Trio
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700">
          Three ways our concierge helps before you commit.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {cards.map((card) => (
            <Card
              key={card.slotId}
              className="group min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8] transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none"
            >
              <CardHeader className="gap-2">
                <CardTitle className="font-serif text-xl tracking-tight text-stone-900">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed text-stone-700">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dcd6ca] bg-[#e8e3d9]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
          >
            Contact the concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
