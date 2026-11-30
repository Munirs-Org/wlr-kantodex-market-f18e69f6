import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck, Package } from "lucide-react";

const blocks = [
  {
    icon: ShieldCheck,
    badge: "Certification",
    title: "League Trainer Registry certified",
    description:
      "Every companion is registered with the League Trainer Registry before it leaves our care. You receive the official LTR certificate, health record, and elemental care guide with each adoption.",
    href: "/shop",
    cta: "View Certified Companions",
  },
  {
    icon: Package,
    badge: "Habitat Kits",
    title: "Custom Poké Ball habitat kits",
    description:
      "Each companion ships with a custom Poké Ball habitat kit matched to its element, so the transition from our studio to your home is calm and comfortable from day one.",
    href: "/contact",
    cta: "Ask About Habitat Kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="about-split-editorial"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">
          {/* Text column */}
          <div className="md:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Certification is not an add-on. It is the standard every
              KantoDex Market companion meets before adoption, paired with the
              habitat kit it needs to settle in.
            </p>

            <div className="mt-8 space-y-5">
              {blocks.map((block) => (
                <Card
                  key={block.title}
                  className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)]"
                >
                  <Link
                    href={block.href}
                    className="after:absolute after:inset-0"
                    aria-label={block.cta}
                  />
                  <CardHeader>
                    <Badge
                      variant="outline"
                      className="mb-1.5 inline-flex max-w-full truncate border-[var(--primary)] text-[var(--primary)]"
                    >
                      {block.badge}
                    </Badge>
                    <CardTitle className="flex items-start gap-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                      <block.icon
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                      />
                      <span>{block.title}</span>
                    </CardTitle>
                    <CardDescription className="mt-2 text-sm leading-relaxed text-[#55524c]">
                      {block.description}
                    </CardDescription>
                  </CardHeader>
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
              ))}
            </div>
          </div>

          {/* Photographic slot */}
          <div className="md:col-span-6 md:pl-4">
            <div className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)]">
              <img
                src="/assets/images/about__features__card-image.png"
                alt="Clean studio photo: official certificate document beside an open Poké Ball habitat kit on warm neutral backdrop"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
