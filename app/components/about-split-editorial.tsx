import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck, Package } from "lucide-react";

const blocks = [
  {
    icon: ShieldCheck,
    badge: "Registry Certified",
    title: "LTR Certification Process",
    description:
      "Every companion is examined and registered with the League Trainer Registry before it leaves our care. You receive the official certification record with your companion, confirming health, temperament, and elemental readiness.",
    points: [
      "Independent LTR health and temperament review",
      "Official certification record issued with every companion",
    ],
    href: "/shop",
    linkLabel: "See certified companions",
  },
  {
    icon: Package,
    badge: "Habitat Ready",
    title: "Custom Poké Ball Habitat Kits",
    description:
      "Each companion ships with a custom Poké Ball habitat kit matched to its elemental needs, so the first night at home feels settled from the moment it arrives.",
    points: [
      "Element-matched habitat kit included with every order",
      "Elemental care guide tailored to your companion",
    ],
    href: "/contact",
    linkLabel: "Ask about habitat kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="about-split-editorial"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Text column */}
          <div className="md:col-span-6">
            <Badge variant="secondary" className="mb-4">
              Certification &amp; Care
            </Badge>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[55ch] text-base leading-relaxed text-[#55524c]">
              KantoDex Market certifies every companion before it ships, then
              equips you with the habitat and care guidance to keep it thriving.
            </p>

            <div className="mt-8 space-y-6">
              {blocks.map((block) => (
                <Card
                  key={block.title}
                  className="relative rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-sm"
                >
                  <Link
                    href={block.href}
                    className="after:absolute after:inset-0"
                    aria-label={block.linkLabel}
                  >
                    <span className="sr-only">{block.linkLabel}</span>
                  </Link>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#9a3412]/10 text-[#9a3412]">
                        <block.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="outline">{block.badge}</Badge>
                    </div>
                    <CardTitle className="mt-3 font-[family-name:var(--font-display)] text-xl text-[#1a1917]">
                      {block.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                      {block.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {block.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-[#1a1917]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9a3412]"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9a3412]">
                      {block.linkLabel}
                      <span aria-hidden="true">&rarr;</span>
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Photographic slot */}
          <div className="md:col-span-6 md:pl-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#f2efe8]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="Clean studio photo: official certificate document beside an open Poké Ball habitat kit on warm neutral backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
