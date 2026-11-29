import Link from "next/link";
import { ArrowRight, BadgeCheck, Compass, PackageCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards = [
  {
    href: "/wlr-templates/products",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Certified companion figurine beside its League Trainer Registry certificate",
    icon: BadgeCheck,
    eyebrow: "Certification",
    title: "League Trainer Registry certified",
    description:
      "Every companion ships with its LTR certificate, so you know exactly who raised it and how it was trained.",
    linkLabel: "See certified companions",
  },
  {
    href: "/shop",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "Custom Poké Ball habitat kit laid out with elemental care guides",
    icon: PackageCheck,
    eyebrow: "Habitat kits",
    title: "Habitat-ready from day one",
    description:
      "Custom Poké Ball habitat kits and elemental care guides arrive with your companion, matched to its type.",
    linkLabel: "Browse the shop",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Concierge desk with care guide booklets and delivery paperwork",
    icon: Compass,
    eyebrow: "Concierge",
    title: "Guidance before you commit",
    description:
      "Not sure which companion fits your routine? Our concierge team helps you choose with confidence.",
    linkLabel: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight text-[#1a1917] md:text-4xl">
            Guidance for every step of the journey
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three ways we support trainers, from first question to first
            adventure together.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card
                key={card.href + card.title}
                className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
              >
                <Link
                  href={card.href}
                  aria-label={card.linkLabel}
                  className="after:absolute after:inset-0 after:z-0"
                />
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2efe8]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#9a3412]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {card.eyebrow}
                  </span>
                  <CardTitle className="font-display text-xl text-[#1a1917]">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                    {card.linkLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
