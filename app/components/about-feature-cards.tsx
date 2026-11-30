import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tag, Flame, Truck } from "lucide-react";

const cards = [
  {
    icon: Tag,
    title: "Transparent Pricing",
    body: "Every companion carries a published tiered price, from Pikachu at $490 to Dragonite at $2,450. No haggling, no hidden fees.",
    href: "/shop",
    linkLabel: "See the full price list",
  },
  {
    icon: Flame,
    title: "Elemental Expertise",
    body: "Fire, water, grass, electric, or ghost: each companion ships with an elemental care guide matched to its type and temperament.",
    href: "/contact",
    linkLabel: "Ask about a care guide",
  },
  {
    icon: Truck,
    title: "Insured Regional Delivery",
    body: "Every companion travels in a custom Poké Ball habitat kit under insured regional delivery, tracked from our care team to your door.",
    href: "/contact",
    linkLabel: "Plan your delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section id="about-feature-cards" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-4">
            Our standards
          </Badge>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917] text-balance">
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three commitments shape every companion we place, from the moment it
            is certified to the day it arrives at your home.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="relative rounded-xl border border-[#e2d9c9] bg-[#f2efe8] transition-colors hover:border-[#9a3412]/40"
            >
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#9a3412]/10 text-[#9a3412]">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#55524c]">{card.body}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[#9a3412]">
                  {card.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </CardContent>
              <Link
                href={card.href}
                className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                aria-label={`${card.linkLabel}: ${card.title}`}
              >
                <span className="sr-only">{card.linkLabel}</span>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
