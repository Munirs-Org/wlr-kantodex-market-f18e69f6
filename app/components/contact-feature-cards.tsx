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
    title: "Browse the companions",
    description:
      "Every companion is listed at a transparent tiered price, from Pikachu to Dragonite, with certification included.",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Companion figurine displayed in its habitat tray with certificate and care guide",
    href: "/shop",
    linkLabel: "View the collection",
  },
  {
    title: "Certification and care",
    description:
      "League Trainer Registry certification, custom Poké Ball habitat kits, and elemental care guides travel with every companion.",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "Certification scroll and elemental care guide booklet arranged beside a habitat kit",
    href: "/about",
    linkLabel: "How certification works",
  },
  {
    title: "Talk to the concierge",
    description:
      "Questions about a companion, a habitat kit, or insured regional delivery? Send a note and we will respond promptly.",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Concierge desk still life with care guide and companion figurine",
    href: "/contact",
    linkLabel: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section id="contact-feature-cards" className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground text-balance">
            Three ways we guide you
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-muted-foreground">
            Whether you are choosing your first companion or adding to a seasoned
            team, start with the path that fits. Each route leads to a real
            answer from the KantoDex Market team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="relative overflow-hidden rounded-xl border border-border bg-surface transition-shadow hover:shadow-sm"
            >
              <Link
                href={card.href}
                aria-label={card.linkLabel}
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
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
                  <CardTitle className="font-display text-xl font-semibold text-foreground">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="pt-2">
                  <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-primary">
                    {card.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </CardFooter>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Contact the concierge
          </Link>
        </div>
      </div>
    </section>
  );
}
