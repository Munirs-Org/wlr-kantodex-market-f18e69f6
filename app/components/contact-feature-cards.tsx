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
    alt: "Pikachu companion figurine displayed with its tiered price card",
    badge: "Browse",
    title: "Find your companion",
    description:
      "Compare every companion at transparent tiered prices, from Pikachu to Dragonite, and reserve the one that fits your journey.",
    cta: "View the shop",
  },
  {
    href: "/about",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "League Trainer Registry certificate scroll beside a Poké Ball habitat kit",
    badge: "Learn",
    title: "Know our standards",
    description:
      "See how League Trainer Registry certification, elemental care guides, and insured delivery shape every companion we place.",
    cta: "Read our story",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Care guide booklet and habitat tray prepared for a new trainer",
    badge: "Ask",
    title: "Talk to a concierge",
    description:
      "Questions about an element, a habitat kit, or delivery timing? Send a note and our concierge team will guide you.",
    cta: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
            Guidance for every step of your journey
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Three ways to get oriented before you write to us. Each path leads
            somewhere useful, so you arrive with the right questions.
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
                <span className="mb-1.5 inline-flex max-w-full truncate items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-primary">
                  {card.badge}
                </span>
                <CardTitle className="font-display text-xl font-semibold text-foreground">
                  {card.title}
                </CardTitle>
                <CardDescription className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardFooter className="px-5 pb-5 pt-2">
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
