import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, Flame, Truck } from "lucide-react";

const cards = [
  {
    badge: "Pricing",
    title: "Transparent Pricing",
    copy: "Every companion carries a plainly listed tiered price, from Pikachu at $490 to Dragonite at $2,450. No hidden fees, no surprise surcharges.",
    href: "/shop",
    linkLabel: "Browse the shop",
    icon: Scale,
  },
  {
    badge: "Care",
    title: "Elemental Expertise",
    copy: "Each companion ships with an elemental care guide covering feeding, training, and habitat needs, plus a custom Poké Ball habitat kit.",
    href: "/contact",
    linkLabel: "Ask our care team",
    icon: Flame,
  },
  {
    badge: "Delivery",
    title: "Insured Regional Delivery",
    copy: "Every companion travels under insured regional delivery with League Trainer Registry certification included before it leaves our care.",
    href: "/contact",
    linkLabel: "Plan your delivery",
    icon: Truck,
  },
];

export default function AboutFeatureCards() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Three standards stand behind every companion we place: honest
            pricing, elemental care knowledge, and delivery you can count on.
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
                  aria-label={card.title}
                >
                  <CardHeader className="pb-2">
                    <Badge
                      variant="secondary"
                      className="mb-1.5 inline-flex max-w-full truncate self-start"
                    >
                      {card.badge}
                    </Badge>
                    <CardTitle className="font-display text-xl font-semibold text-foreground">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {card.copy}
                    </p>
                    <span className="relative z-10 mt-5 inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 text-primary">
                      {card.linkLabel}
                      <span aria-hidden="true">&rarr;</span>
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
