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
import { Badge } from "@/components/ui/badge";

type GuideCard = {
  badge: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
};

const cards: GuideCard[] = [
  {
    badge: "Browse",
    title: "Find your companion",
    description:
      "Compare every listed companion with transparent tiered pricing, from Pikachu to Dragonite.",
    href: "/shop",
    cta: "Shop companions",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Companion figurine displayed in a habitat tray with care guide booklet",
  },
  {
    badge: "Certification",
    title: "Registry certification",
    description:
      "Every companion ships with League Trainer Registry certification and an official care guide.",
    href: "/about",
    cta: "How certification works",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "Official certificate scroll beside a Poké Ball habitat kit",
  },
  {
    badge: "Concierge",
    title: "Talk to the concierge",
    description:
      "Questions about a companion, a habitat kit, or insured regional delivery? We reply quickly.",
    href: "/contact",
    cta: "Contact the concierge",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Concierge desk with companion care materials arranged neatly",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="contact-feature-cards"
      aria-labelledby="contact-feature-cards-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2
            id="contact-feature-cards-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl leading-tight text-foreground"
          >
            Three ways we guide you
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Whether you are browsing, checking certification, or ready to ask a
            question, the concierge team keeps every step simple.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Card
              key={card.href}
              className="relative overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-md"
            >
              <Link
                href={card.href}
                aria-label={card.title}
                className="after:absolute after:inset-0 after:z-0"
              />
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
              <CardHeader className="px-5 pt-5">
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <Badge
                    variant="outline"
                    className="inline-flex max-w-full truncate border-primary/30 text-primary"
                  >
                    {card.badge}
                  </Badge>
                </div>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl text-foreground">
                  {card.title}
                </CardTitle>
                <CardDescription className="mt-1 text-sm text-muted-foreground">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="px-5 pb-5 pt-2">
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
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
