import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Scale, Flame, Truck } from "lucide-react";

const cards = [
  {
    icon: Scale,
    badge: "Pricing",
    title: "Transparent Pricing",
    description:
      "Every companion is listed at a plain tiered price with no hidden fees. What you see on the card is what you pay.",
    href: "/shop",
    linkLabel: "Browse the shop",
  },
  {
    icon: Flame,
    badge: "Care",
    title: "Elemental Expertise",
    description:
      "Fire, water, grass, or electric, each companion ships with an elemental care guide matched to its type and temperament.",
    href: "/contact",
    linkLabel: "Ask about care",
  },
  {
    icon: Truck,
    badge: "Delivery",
    title: "Insured Regional Delivery",
    description:
      "Companions travel in custom Poké Ball habitat kits with insured regional delivery from our registry to your door.",
    href: "/contact",
    linkLabel: "Plan delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section className="bg-[#f2efe8] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three standards stand behind every companion we place: honest
            pricing, type-matched care, and delivery you can count on.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="relative rounded-xl border border-[#e2d9c9] bg-[#faf8f4] transition-colors hover:border-[#9a3412]/40"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#9a3412]/10 text-[#9a3412]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge variant="secondary">{card.badge}</Badge>
                  </div>
                  <CardTitle className="font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-[#9a3412]">
                    {card.linkLabel}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </CardContent>
                <Link
                  href={card.href}
                  className="after:absolute after:inset-0 after:rounded-xl"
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
