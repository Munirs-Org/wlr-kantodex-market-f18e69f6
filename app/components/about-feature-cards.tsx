import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Scale, Sparkles, Truck } from "lucide-react";

const cards = [
  {
    tag: "Pricing",
    title: "Transparent Pricing",
    description:
      "Every companion carries one plainly listed price, from Pikachu at $490 to Dragonite at $2,450. No hidden fees, no haggling.",
    href: "/shop",
    linkLabel: "See the full price list",
    icon: Scale,
  },
  {
    tag: "Care",
    title: "Elemental Expertise",
    description:
      "Fire, water, grass, or ghost, each companion ships with an elemental care guide and a custom Poké Ball habitat kit matched to its needs.",
    href: "/contact",
    linkLabel: "Ask about care guides",
    icon: Sparkles,
  },
  {
    tag: "Delivery",
    title: "Insured Regional Delivery",
    description:
      "Every companion travels in a climate-controlled carrier with full insurance coverage from our registry to your door.",
    href: "/contact",
    linkLabel: "Plan your delivery",
    icon: Truck,
  },
];

export default function AboutFeatureCards() {
  return (
    <section
      id="about-feature-cards"
      aria-labelledby="about-feature-cards-heading"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="about-feature-cards-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
          >
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three standards hold across everything we sell: honest prices,
            elemental know-how, and delivery you can count on.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.title}
                className="relative rounded-[12px] border border-[#dcd6ca] bg-[#f2efe8] transition-colors hover:border-[#9a3412]/40"
              >
                <CardHeader>
                  <Badge
                    variant="secondary"
                    className="w-fit rounded-[6px] border border-[#dcd6ca] bg-[#e8e3d9] text-xs font-medium text-[#1a1917]"
                  >
                    {card.tag}
                  </Badge>
                  <CardTitle className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8e3d9] text-[#9a3412]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                      {card.linkLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
                <Link
                  href={card.href}
                  aria-label={card.linkLabel}
                  className="after:absolute after:inset-0 after:rounded-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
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
