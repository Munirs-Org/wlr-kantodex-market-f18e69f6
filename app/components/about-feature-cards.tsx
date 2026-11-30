import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tag, Flame, Truck } from "lucide-react";

const cards = [
  {
    badge: "Standards",
    badgeVariant: "secondary" as const,
    icon: Tag,
    title: "Transparent Pricing",
    body: "Every companion is listed at a plain tiered price, from Pikachu at $490 to Dragonite at $2,450. No hidden fees, no haggling.",
    href: "/shop",
    linkLabel: "See the full price list",
  },
  {
    badge: "Expertise",
    badgeVariant: "outline" as const,
    icon: Flame,
    title: "Elemental Expertise",
    body: "Fire, water, grass, or electric, each companion ships with an elemental care guide and a custom Poké Ball habitat kit.",
    href: "/shop",
    linkLabel: "Browse care guides",
  },
  {
    badge: "Delivery",
    badgeVariant: "secondary" as const,
    icon: Truck,
    title: "Insured Regional Delivery",
    body: "Every companion travels insured with League Trainer Registry certification included before it ever leaves our care.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Three standards we hold on every order, from the first listing to the
            moment your companion arrives.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="relative overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-primary/40"
              >
                <Link
                  href={card.href}
                  aria-label={card.title}
                  className="after:absolute after:inset-0"
                >
                  <CardContent className="p-6">
                    <Badge
                      variant={card.badgeVariant}
                      className="mb-1.5 inline-flex max-w-full truncate"
                    >
                      {card.badge}
                    </Badge>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {card.body}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      <span className="relative z-10 inline-flex flex-1 min-w-[110px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {card.linkLabel}
                      </span>
                    </div>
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
