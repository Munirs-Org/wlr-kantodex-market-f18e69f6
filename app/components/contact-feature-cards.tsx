import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const cards = [
  {
    href: "/shop",
    image: "/assets/images/contact__features-2__card-image.png",
    alt: "Pikachu companion figurine displayed with its tiered price card",
    eyebrow: "Browse",
    title: "Find your companion",
    description:
      "Compare every certified companion, from Pikachu to Dragonite, with transparent tiered pricing and full care details.",
    cta: "View the shop",
  },
  {
    href: "/about",
    image: "/assets/images/contact__features-2__card-image-2.png",
    alt: "League Trainer Registry certificate scroll beside a Poké Ball habitat kit",
    eyebrow: "Certification",
    title: "How certification works",
    description:
      "Every companion ships with League Trainer Registry certification, a custom habitat kit, and an elemental care guide.",
    cta: "Read our standards",
  },
  {
    href: "/contact",
    image: "/assets/images/contact__features-2__card-image-3.png",
    alt: "Care guide booklet and insured delivery packaging prepared for a companion",
    eyebrow: "Support",
    title: "Talk to the concierge",
    description:
      "Questions about a companion, delivery, or habitat setup? Send an inquiry and our concierge team will respond promptly.",
    cta: "Contact the concierge",
  },
];

export default function ContactFeatureCards() {
  return (
    <section
      id="contact-feature-cards"
      aria-labelledby="contact-feature-cards-heading"
      className="bg-[#faf8f4] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="contact-feature-cards-heading"
            className="font-display text-3xl md:text-4xl leading-tight text-[#1a1917]"
          >
            Guidance for every step
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Three quick paths to the answers you need, whether you are
            choosing a companion, checking certification, or reaching our
            concierge team.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Card
              key={card.href}
              className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-[#f2efe8] transition-shadow hover:shadow-sm"
            >
              <Link
                href={card.href}
                aria-label={card.title}
                className="after:absolute after:inset-0 after:z-0"
              />
              <CardHeader className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9a3412]">
                  {card.eyebrow}
                </p>
                <CardTitle className="mt-2 font-display text-xl text-[#1a1917]">
                  {card.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {card.description}
                </CardDescription>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-0">
                <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap shrink-0 text-sm font-semibold text-[#9a3412]">
                  {card.cta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
