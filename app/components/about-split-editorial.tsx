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
import { ShieldCheck, Package } from "lucide-react";

const blocks = [
  {
    icon: ShieldCheck,
    badge: "Certification",
    title: "League Trainer Registry certified",
    description:
      "Every companion is registered with the League Trainer Registry before it leaves our care. You receive the official LTR certificate with the companion's health record and tiered pricing breakdown.",
    href: "/shop",
    cta: "View Certified Companions",
  },
  {
    icon: Package,
    badge: "Habitat Kit",
    title: "Custom Poké Ball habitat kits",
    description:
      "Each companion ships with a custom Poké Ball habitat kit matched to its elemental needs, so the transition from our care to yours starts on the right footing.",
    href: "/contact",
    cta: "Ask About Habitat Kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Certification is not an add-on. It is the standard every
              KantoDex Market companion meets before it is listed, priced, and
              prepared for delivery.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6">
              {blocks.map((block) => (
                <Card
                  key={block.title}
                  className="relative overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--background)]"
                >
                  <CardHeader>
                    <Badge
                      variant="secondary"
                      className="mb-1.5 inline-flex max-w-full truncate self-start"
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
                    <block.icon
                      aria-hidden="true"
                      className="h-6 w-6 text-[var(--primary)]"
                      strokeWidth={1.5}
                    />
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={block.href}
                      className="after:absolute after:inset-0 after:content-['']"
                    >
                      <span className="inline-flex items-center whitespace-nowrap text-sm font-semibold text-[var(--primary)] underline-offset-4 hover:underline">
                        {block.cta}
                        <span aria-hidden="true" className="ml-1.5">
                          &rarr;
                        </span>
                      </span>
                    </Link>
                  </CardFooter>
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
          </div>
        </div>
      </div>
    </section>
  );
}
