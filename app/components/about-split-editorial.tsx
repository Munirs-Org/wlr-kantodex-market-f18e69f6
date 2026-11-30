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
    badge: "Registry Certified",
    icon: ShieldCheck,
    title: "League Trainer Registry (LTR) Certification",
    description:
      "Every companion is registered and certified before it leaves our care. Each ships with official LTR documentation verifying health, origin, and trainer eligibility.",
    points: [
      "Verified registry paperwork with every companion",
      "Health and temperament review before listing",
      "Transparent tiered pricing, no hidden fees",
    ],
    href: "/shop",
    cta: "View Certified Companions",
  },
  {
    badge: "Habitat Ready",
    icon: Package,
    title: "Custom Poké Ball Habitat Kits",
    description:
      "Each companion arrives with a habitat kit matched to its elemental needs, so the first night at home feels settled from the start.",
    points: [
      "Element-matched habitat and care setup",
      "Elemental care guide included in every kit",
      "Insured regional delivery to your door",
    ],
    href: "/contact",
    cta: "Ask About Habitat Kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Certification is not an add-on. It is the standard every
              companion meets before it is listed, priced, and prepared for a
              new trainer.
            </p>

            <div className="mt-10 space-y-6">
              {blocks.map((block) => (
                <Card
                  key={block.title}
                  className="relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--background)] transition-shadow hover:shadow-sm"
                >
                  <CardHeader>
                    <Badge
                      variant="secondary"
                      className="mb-1.5 inline-flex max-w-full truncate self-start bg-[var(--surface-alt)] text-[var(--primary)]"
                    >
                      {block.badge}
                    </Badge>
                    <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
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
                          className="flex items-start gap-2 text-sm text-[var(--foreground)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Link
                        href={block.href}
                        className="after:absolute after:inset-0 after:z-0 inline-flex items-center justify-center rounded-[8px] bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                      >
                        {block.cta}
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 md:pl-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="Official certificate document beside an open Poké Ball habitat kit on a warm neutral backdrop"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-sm text-[#55524c]">
              Certification documents and a habitat kit, prepared together for
              every KantoDex Market companion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
