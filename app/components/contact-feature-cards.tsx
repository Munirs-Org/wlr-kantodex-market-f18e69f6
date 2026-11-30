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
    alt: "Pikachu companion figurine in a custom Poké Ball habitat kit",
    badge: "Browse",
    title: "Find your companion",
    description:
      "Explore every certified companion with transparent tiered pricing, from Pikachu to Dragonite.",
    cta: "Shop companions",
  },
  {
    href: "/about",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "League Trainer Registry certificate scroll beside a care guide booklet",
    badge: "Learn",
    title: "Certification & care",
    description:
      "See how League Trainer Registry certification, habitat kits, and elemental care guides work.",
    cta: "How it works",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Squirtle figurine in habitat tray beside an Official Certificate scroll",
    badge: "Ask us",
    title: "Talk to the concierge",
    description:
      "Questions about a companion, delivery, or habitat fit? Send an inquiry and we will reply promptly.",
    cta: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="contact-feature-cards"
      aria-labelledby="contact-feature-cards-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="contact-feature-cards-heading"
            className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance"
          >
            Guidance for every step of your journey
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">
            Three ways to move forward, whether you are browsing companions,
            learning about certification, or ready to talk with our concierge
            team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="relative overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-sm"
            >
              <Link
                href={card.href}
                aria-label={card.title}
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
                <span className="mb-1.5 inline-flex max-w-full w-fit items-center rounded-md border border-border bg-surface-alt px-2.5 py-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase truncate">
                  {card.badge}
                </span>
                <CardTitle className="font-display text-xl font-semibold text-foreground">
                  {card.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-0">
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-primary">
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
