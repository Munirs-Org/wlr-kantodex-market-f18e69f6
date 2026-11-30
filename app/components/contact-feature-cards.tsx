import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
    href: "/shop",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Pokémon companion figurine in a custom Poké Ball habitat kit",
    badge: "Browse",
    title: "Find your companion",
    description:
      "Compare every certified companion at transparent tiered prices, from Pikachu to Dragonite.",
    cta: "Shop companions",
  },
  {
    href: "/about",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "League Trainer Registry certificate scroll beside a care guide booklet",
    badge: "Learn",
    title: "Certification & care",
    description:
      "See how League Trainer Registry certification and elemental care guides travel with every companion.",
    cta: "How it works",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Concierge desk with insured delivery packaging ready for a companion",
    badge: "Ask us",
    title: "Talk to the concierge",
    description:
      "Questions about a companion, a habitat kit, or insured regional delivery? We reply quickly.",
    cta: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="contact-feature-cards"
      aria-labelledby="contact-feature-cards-heading"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="contact-feature-cards-heading"
            className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
          >
            Guidance for every step
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">
            Three ways to get what you need, whether you are browsing, comparing
            certification details, or ready to talk with our concierge team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.href}
              className="relative overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-md"
            >
              <Link
                href={card.href}
                aria-label={card.title}
                className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
              >
                <span className="sr-only">{card.title}</span>
              </Link>
              <CardContent className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardHeader className="pt-5">
                <span className="mb-1.5 inline-flex max-w-full truncate items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                  {card.badge}
                </span>
                <CardTitle className="font-display text-xl font-semibold text-foreground">
                  {card.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-2">
                <span className="relative z-20 inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-sm font-semibold text-primary">
                  {card.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
