import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, PackageCheck } from "lucide-react";

const blocks = [
  {
    badge: "Track A",
    badgeVariant: "secondary" as const,
    icon: ShieldCheck,
    title: "Registry certification",
    description:
      "Every companion is examined, registered, and issued an official League Trainer Registry certificate before it ever leaves our care.",
    points: [
      "Health and temperament review by certified staff",
      "Registry ID recorded on the certificate of authenticity",
      "Elemental care notes matched to each companion",
    ],
    href: "/shop",
    cta: "View certified companions",
  },
  {
    badge: "Habitat Kit",
    badgeVariant: "outline" as const,
    icon: PackageCheck,
    title: "Custom Poké Ball habitat kits",
    description:
      "Each companion ships with a habitat kit built for its element, so the first night home feels familiar and calm.",
    points: [
      "Element-matched bedding, lighting, and enrichment",
      "Custom Poké Ball rest shell included with every order",
      "Packed and inspected alongside the certification check",
    ],
    href: "/contact",
    cta: "Ask about habitat kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="about-split-editorial"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Text column */}
          <div className="md:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Two steps stand between our care and your door. Each one is
              documented, inspected, and included with every companion at no
              extra cost.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {blocks.map((block) => {
                const Icon = block.icon;
                return (
                  <Card
                    key={block.title}
                    className="relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--background)]"
                  >
                    <Link
                      href={block.href}
                      className="after:absolute after:inset-0"
                      aria-label={block.cta}
                    />
                    <CardHeader>
                      <Badge
                        variant={block.badgeVariant}
                        className="mb-1.5 inline-flex max-w-full truncate"
                      >
                        {block.badge}
                      </Badge>
                      <CardTitle className="flex items-center gap-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                        <Icon
                          className="h-5 w-5 shrink-0 text-[var(--primary)]"
                          aria-hidden="true"
                        />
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
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                              aria-hidden="true"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter>
                      <Button
                        asChild
                        variant="outline"
                        className="relative z-10 whitespace-nowrap"
                      >
                        <Link href={block.href}>{block.cta}</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Photographic slot */}
          <div className="md:col-span-6 md:mt-12">
            <div className="overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="Clean studio photo: official certificate document beside an open Poké Ball habitat kit on warm neutral backdrop"
                loading="eager"
                decoding="sync"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
