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
    href: "/shop",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Pikachu companion figurine on a parchment display shelf",
    eyebrow: "Browse",
    title: "Find your companion",
    description:
      "Every companion is listed at a transparent tiered price, from Pikachu to Dragonite, with certification included.",
    linkLabel: "Browse companions",
  },
  {
    href: "/wlr-templates/products",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "Charmander figurine beside its elemental care guide booklet",
    eyebrow: "Prepare",
    title: "Care guides by element",
    description:
      "Elemental care guides and custom Poké Ball habitat kits arrive with each companion so day one goes smoothly.",
    linkLabel: "Read the guides",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Squirtle figurine in habitat tray beside Official Certificate scroll",
    eyebrow: "Ask us",
    title: "Talk to the concierge",
    description:
      "Questions about pricing, delivery, or League Trainer Registry certification? Our concierge replies personally.",
    linkLabel: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="contact-feature-cards"
      aria-labelledby="contact-feature-cards-heading"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="contact-feature-cards-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-[#1a1917]"
          >
            Guidance for every step
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#55524c]">
            Whether you are choosing a first companion or preparing a habitat,
            start here. Each path leads somewhere useful.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card
              key={card.href}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-sm"
            >
              <Link
                href={card.href}
                className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                aria-label={`${card.linkLabel}: ${card.title}`}
              >
                <span className="block aspect-[4/3] w-full min-h-[120px] overflow-hidden bg-[#f2efe8]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </span>
              </Link>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9a3412]">
                  {card.eyebrow}
                </p>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <span className="relative z-20 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                  {card.linkLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
