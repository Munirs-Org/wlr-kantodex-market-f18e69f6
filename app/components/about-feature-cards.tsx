import Link from "next/link";
import { BadgeCheck, Flame, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const cards = [
  {
    icon: BadgeCheck,
    badge: "Standards",
    title: "Transparent Pricing",
    copy: "Every companion is listed at a plain, tiered price. No haggling, no hidden fees, no surprise costs at pickup.",
    href: "/shop",
    linkLabel: "See the full price list",
  },
  {
    icon: Flame,
    badge: "Expertise",
    title: "Elemental Expertise",
    copy: "Fire, water, grass, electric, or ghost: each companion ships with a care guide written for its element.",
    href: "/shop",
    linkLabel: "Browse care guides",
  },
  {
    icon: ShieldCheck,
    badge: "Delivery",
    title: "Insured Regional Delivery",
    copy: "Companions travel in custom Poké Ball habitat kits, fully insured from our registry to your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section className="bg-[#f2efe8] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            How KantoDex Market serves every trainer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three standards hold across everything we sell, from a first
            Charmander to a fully certified Dragonite.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.title}
              className="relative rounded-xl border border-[#e2d9c9] bg-[#faf8f4] transition-shadow hover:shadow-sm"
            >
              <CardContent className="flex h-full flex-col gap-4 p-6">
                <Badge
                  variant="secondary"
                  className="w-fit rounded-md bg-[#e8e3d9] text-[#1a1917]"
                >
                  {card.badge}
                </Badge>
                <card.icon
                  className="h-7 w-7 text-[#9a3412]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="text-xl font-semibold text-[#1a1917]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#55524c]">
                  {card.copy}
                </p>
                <span className="relative z-10 mt-auto inline-flex items-center gap-1 text-sm font-semibold text-[#9a3412]">
                  {card.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </span>
              </CardContent>
              <Link
                href={card.href}
                className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f2efe8]"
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
