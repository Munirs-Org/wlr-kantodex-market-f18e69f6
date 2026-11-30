import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag, ShieldCheck, Truck } from "lucide-react";

const cards = [
  {
    badge: "Standards",
    icon: Tag,
    title: "Transparent Pricing",
    body: "Every companion carries a plainly listed tier price, from Pikachu at $490 to Dragonite at $2,450. No hidden fees, no surprise surcharges.",
    href: "/shop",
    linkLabel: "Browse the shop",
  },
  {
    badge: "Expertise",
    icon: ShieldCheck,
    title: "Elemental Expertise",
    body: "Our team writes elemental care guides for each companion, so fire, water, grass, and electric types all settle into the right habitat from day one.",
    href: "/shop",
    linkLabel: "See care guides",
  },
  {
    badge: "Delivery",
    icon: Truck,
    title: "Insured Regional Delivery",
    body: "Each companion ships in a custom Poké Ball habitat kit with fully insured regional delivery and League Trainer Registry certification included.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section
      id="about-feature-cards"
      aria-labelledby="about-feature-cards-heading"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="about-feature-cards-heading"
            className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
          >
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Three standards guide every companion we place: honest pricing,
            elemental know-how, and delivery you can count on.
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
                <Link
                  href={card.href}
                  className="after:absolute after:inset-0 after:z-0"
                  aria-label={`${card.title} at KantoDex Market`}
                >
                  <CardHeader>
                    <Badge
                      variant="secondary"
                      className="mb-1.5 inline-flex max-w-full truncate self-start"
                    >
                      {card.badge}
                    </Badge>
                    <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle className="font-display text-xl font-semibold text-foreground">
                      {card.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary whitespace-nowrap shrink-0">
                      {card.linkLabel}
                      <span aria-hidden="true">→</span>
                    </span>
                  </CardContent>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
