import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tag, Sparkles, Truck } from "lucide-react";

const cards = [
  {
    badge: "Pricing",
    title: "Transparent Pricing",
    body: "Every companion is listed at a plain, published price. No hidden fees, no haggling, no surprise costs at checkout.",
    icon: Tag,
    href: "/shop",
    linkLabel: "Browse the shop",
  },
  {
    badge: "Expertise",
    title: "Elemental Expertise",
    body: "Our team knows fire, water, grass, electric, and ghost types inside out, pairing each trainer with a companion that fits their lifestyle.",
    icon: Sparkles,
    href: "/about",
    linkLabel: "Meet the team",
  },
  {
    badge: "Delivery",
    title: "Insured Regional Delivery",
    body: "Each companion travels in a custom Poké Ball habitat kit with full insurance coverage from our door to yours.",
    icon: Truck,
    href: "/contact",
    linkLabel: "Ask about delivery",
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
            Three standards guide everything we do, from the moment a companion
            is listed to the moment it arrives at your door.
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
                <CardContent className="flex h-full flex-col p-6">
                  <span className="mb-1.5 inline-flex max-w-full">
                    <Badge variant="secondary" className="truncate">
                      {card.badge}
                    </Badge>
                  </span>
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {card.body}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link
                      href={card.href}
                      className="after:absolute after:inset-0 after:content-[''] inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                    >
                      {card.linkLabel}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
