import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tag, Flame, Truck, ArrowRight } from "lucide-react";

const standards = [
  {
    icon: Tag,
    badge: "Transparent Pricing",
    title: "Every price listed openly",
    body: "Tiered pricing for all eight companions is published plainly, from Pikachu ($490) to Dragonite ($2,450). No hidden fees, no haggling.",
    href: "/shop",
    linkLabel: "See the full catalog",
  },
  {
    icon: Flame,
    badge: "Elemental Expertise",
    title: "Care guides by element",
    body: "Detailed, element-specific care guides accompany every companion, from fire to water to grass, so each one thrives in your care.",
    href: "/contact",
    linkLabel: "Ask about care",
  },
  {
    icon: Truck,
    badge: "Insured Regional Delivery",
    title: "Protected transit",
    body: "Every regional order ships with insured delivery and a custom Poké Ball habitat kit, arriving safe, calm, and habitat-ready.",
    href: "/contact",
    linkLabel: "Plan a delivery",
  },
];

export default function AboutFeatureCards() {
  return (
    <section
      aria-labelledby="standards-cards-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="standards-cards-heading" className="sr-only">
          How KantoDex Market serves every trainer
        </h2>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
          Our Standards
        </p>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-stone-700">
          Three commitments behind every companion we deliver.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {standards.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.badge}
                className="relative min-w-0 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] transition hover:border-[#9a3412]/40 hover:shadow-sm"
              >
                <CardHeader>
                  <Badge
                    variant="secondary"
                    className="w-fit rounded-md bg-[#e8e3d9] text-[#9a3412]"
                  >
                    {item.badge}
                  </Badge>
                  <CardTitle className="mt-4 flex items-start gap-3 font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                    <Icon
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#9a3412]"
                    />
                    <span>{item.title}</span>
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-stone-700">
                    {item.body}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={item.href}
                    className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                  >
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9a3412]">
                      {item.linkLabel}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
