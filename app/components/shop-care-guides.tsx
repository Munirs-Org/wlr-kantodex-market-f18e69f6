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

const guides = [
  {
    element: "Electric",
    title: "Electric care guide",
    copy: "Steady voltage routines, insulated habitat wiring, and calm handling keep an Electric companion bright and settled from day one.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a softly lit habitat",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    copy: "Heat-regulated enclosures, ember-safe bedding, and a steady feeding rhythm keep a Fire companion healthy through every season.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion beside a warm, controlled heat source",
  },
  {
    element: "Water",
    title: "Water care guide",
    copy: "Filtered aquatic zones, daily hydration checks, and gentle drying rituals keep a Water companion thriving in any home.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water companion in a clear, filtered pool habitat",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      aria-labelledby="shop-care-guides-heading"
      className="w-full bg-[var(--surface-alt)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mb-12 max-w-2xl">
          <h2
            id="shop-care-guides-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its
            nature. Three elements, three clear routines, one standard of care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)] transition-shadow hover:shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <CardHeader>
                <span className="mb-1.5 inline-flex max-w-full items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-medium tracking-wide text-[#55524c]">
                  {guide.element}
                </span>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1" />
              <CardFooter>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary)]">
                  Read the full guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardFooter>
              <Link
                href="/contact"
                aria-label={`Ask about the ${guide.element} care guide`}
                className="after:absolute after:inset-0 after:z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
              />
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-alt)]"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
