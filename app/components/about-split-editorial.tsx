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
    badge: "Certification",
    icon: ShieldCheck,
    title: "League Trainer Registry (LTR) certified",
    description:
      "Every companion is registered, health screened, and issued an official LTR certificate before it ever leaves our care.",
    points: [
      "Registry paperwork completed in your name",
      "Verified health and temperament screening",
      "Certificate ships inside the travel case",
    ],
    href: "/shop",
    cta: "View Certified Companions",
  },
  {
    badge: "Habitat Kit",
    icon: Package,
    title: "Custom Poké Ball habitat kit included",
    description:
      "Each companion arrives with a habitat kit matched to its elemental needs, assembled and quality checked by our care team.",
    points: [
      "Element-matched Poké Ball habitat",
      "Starter care guide for the first 30 days",
      "Insured regional delivery to your door",
    ],
    href: "/shop",
    cta: "Explore Habitat Kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Text column */}
          <div className="md:col-span-6">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-[#55524c]">
              Certification is not an add-on. It is the standard every
              KantoDex Market companion meets before adoption day.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {blocks.map((block) => {
                const Icon = block.icon;
                return (
                  <Card
                    key={block.title}
                    className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] transition-shadow hover:shadow-sm"
                  >
                    <Link
                      href={block.href}
                      className="after:absolute after:inset-0"
                      aria-label={block.cta}
                    >
                      <span className="sr-only">{block.cta}</span>
                    </Link>
                    <CardHeader>
                      <Badge
                        variant="secondary"
                        className="mb-1.5 inline-flex max-w-full w-fit truncate border border-[var(--border)] bg-[var(--surface)] text-[var(--primary)]"
                      >
                        {block.badge}
                      </Badge>
                      <CardTitle className="flex items-start gap-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                        <Icon
                          aria-hidden="true"
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                        />
                        <span>{block.title}</span>
                      </CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed text-[#55524c]">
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
                    </CardContent>
                    <CardFooter>
                      <span className="relative z-10 inline-flex w-full items-center justify-center whitespace-nowrap rounded-md border border-[var(--primary)] bg-[var(--background)] px-4 py-2 text-sm font-medium text-[var(--primary)]">
                        {block.cta}
                      </span>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Photographic slot */}
          <div className="md:col-span-6 md:pl-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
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
