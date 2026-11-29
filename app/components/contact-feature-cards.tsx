import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
      "The certification process, verification, and registry benefits — understand exactly what League Trainer Registry status means.",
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
          {cards.map((card) => (
            <Card
              key={card.slotId}
              className="group min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8] transition-transform duration-200 hover:-translate-y-1"
            >
              <CardHeader className="pb-0">
                <CardTitle className="font-serif text-xl text-stone-900">
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dcd6ca] bg-[#e8e3d9]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardDescription className="mt-4 text-base leading-relaxed text-stone-700">
                  {card.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-sm font-medium text-[#9a3412] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
                >
                  Contact the concierge
                  <span aria-hidden="true">→</span>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
