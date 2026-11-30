import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards = [
  {
    title: "Choosing a companion",
    description:
      "Compare every companion at transparent tiered prices, from Pikachu to Dragonite, and find the partner that fits your journey.",
    href: "/shop",
    cta: "Browse the shop",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Companion figurine displayed in a habitat tray with care guide booklet",
  },
  {
    title: "Certification and care",
    description:
      "Every companion ships with League Trainer Registry certification, an elemental care guide, and a custom Poké Ball habitat kit.",
    href: "/about",
    cta: "How certification works",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "Official certification scroll beside a companion habitat kit",
  },
  {
    title: "Talk to the concierge",
    description:
      "Questions about availability, delivery, or habitat setup? Our concierge team answers every inquiry personally.",
    href: "/contact",
    cta: "Contact the concierge",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Concierge desk with companion care materials arranged for an inquiry",
  },
];

export default function ContactFeatureCards() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917] text-balance">
            Guidance for every step of your journey
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#55524c]">
            Three ways to get the answers you need before your companion
            arrives, from first browse to doorstep delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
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
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                  {card.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
              <Link
                href={card.href}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 rounded-[12px]"
                aria-label={card.cta}
              >
                <span className="sr-only">{card.cta}</span>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
