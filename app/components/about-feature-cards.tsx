import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag, Flame, Truck } from "lucide-react";

const cards = [
  {
    badge: "Pricing",
    title: "Transparent Pricing",
    description:
      "Every companion is listed at a plain, tiered price. No hidden fees, no haggling. What you see on the card is what you pay.",
    href: "/shop",
    linkLabel: "Browse the shop",
    icon: Tag,
  },
  {
    badge: "Care",
    title: "Elemental Expertise",
    description:
      "Fire, water, grass, or electric, each companion ships with an elemental care guide and a custom Poké Ball habitat kit matched to its needs.",
    href: "/shop",
    linkLabel: "Explore companions",
    icon: Flame,
  },
  {
    badge: "Delivery",
    title: "Insured Regional Delivery",
    description:
      "Every companion travels in a certified habitat carrier with full insurance coverage from our registry to your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
    icon: Truck,
  },
];

export default function AboutFeatureCards() {
  return (
    <section
      id="about-feature-cards"
      aria-labelledby="about-feature-cards-heading"
      className="bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="about-feature-cards-heading"
            className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Three standards we hold on every order, from first browse to
            arrival at your door.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="relative overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/40"
              >
                <CardHeader>
                  <Badge
                    variant="secondary"
                    className="mb-1.5 inline-flex max-w-full truncate self-start"
                  >
                    {card.badge}
                  </Badge>
                  <CardTitle className="flex items-center gap-2.5 font-display text-xl font-semibold text-foreground">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    {card.linkLabel}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </CardContent>
                <Link
                  href={card.href}
                  className="after:absolute after:inset-0"
                  aria-label={`${card.linkLabel}: ${card.title}`}
                >
                  <span className="sr-only">{card.linkLabel}</span>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
