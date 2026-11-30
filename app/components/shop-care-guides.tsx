import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const guides = [
  {
    element: "Electric",
    title: "Electric care guide",
    copy: "Bright, social companions that thrive on routine. Keep their habitat warm and dry, offer daily play to burn energy, and schedule a full wellness check within the first week.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric element companion resting in a warm habitat",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    copy: "Confident and heat-loving. Maintain a steady basking temperature, keep flame sacs clear of drafts, and introduce new trainers slowly so trust builds on their terms.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire element companion in a sunlit terracotta habitat",
  },
  {
    element: "Water",
    title: "Water care guide",
    copy: "Calm, observant companions that need clean, filtered water and a dry resting ledge. Test water weekly and keep feeding times consistent to settle them quickly.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water element companion beside a clear filtered pool",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]"
            style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its
            type. Three elements cover the full roster, so you always know what
            your new partner needs from day one.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4] transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`Ask about the ${guide.element} care guide`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <CardContent className="p-0">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardHeader className="px-6 pt-6">
                <CardDescription className="text-xs font-semibold uppercase tracking-widest text-[#9a3412]">
                  {guide.element}
                </CardDescription>
                <CardTitle
                  className="text-xl font-semibold text-[#1a1917]"
                  style={{ fontFamily: "var(--font-display, Fraunces), serif" }}
                >
                  {guide.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6">
                <p className="text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </p>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-2">
                <span className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                  Read the care standards
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
