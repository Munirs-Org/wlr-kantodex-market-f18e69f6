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
    title: "Registry certification",
    description:
      "Every companion is examined, documented, and registered with the League Trainer Registry before it leaves our care. The certificate travels with your companion.",
    href: "/shop",
    cta: "View certified companions",
  },
  {
    icon: Package,
    title: "Habitat kit included",
    description:
      "Each companion ships with a custom Poké Ball habitat kit matched to its elemental needs, assembled and quality-checked alongside the certification.",
    href: "/shop",
    cta: "Browse habitat kits",
  },
];

export default function AboutSplitEditorial() {
  return (
    <section
      id="about-features"
      className="w-full bg-[#e8e3d9] py-20 md:py-28 scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 items-center">
          <div className="md:col-span-6">
            <Badge variant="secondary" className="mb-4">
              Certification
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917] max-w-[22ch]">
              League Trainer Registry (LTR) Certification Process
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[#55524c]">
              Two commitments arrive with every companion: a verified registry
              certificate and a habitat kit built for its element.
            </p>

            <div className="mt-8 grid gap-4">
              {blocks.map((block) => (
                <Card
                  key={block.title}
                  className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-colors hover:border-[#9a3412]/40"
                >
                  <Link
                    href={block.href}
                    className="after:absolute after:inset-0"
                    aria-label={block.title}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#9a3412]/10 text-[#9a3412]">
                          <block.icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <CardTitle className="text-lg font-semibold text-[#1a1917]">
                          {block.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                        {block.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="pt-0">
                      <span className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 text-[#9a3412]">
                        {block.cta}
                        <span aria-hidden="true">&rarr;</span>
                      </span>
                    </CardFooter>
                  </Link>
                </Card>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 md:pl-6">
            <div className="overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4]">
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
