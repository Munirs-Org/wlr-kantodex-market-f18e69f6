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
    copy: "Grounded habitats, surge-safe lighting, and a steady routine keep electric companions bright without overwhelming a new trainer.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a softly lit habitat kit",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    copy: "Heat-regulated enclosures, flame-safe materials, and daily hydration checks come standard with every fire-element companion.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion beside a warm, controlled habitat lamp",
  },
  {
    element: "Water",
    title: "Water care guide",
    copy: "Filtered aquatic zones, humidity balance, and clean water schedules arrive documented with each water-element companion.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water companion in a clear, filtered habitat pool",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="shop-care-guides"
      aria-labelledby="shop-care-guides-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="shop-care-guides-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its
            type, written by our trainers and printed into the habitat kit.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`Ask about the ${guide.element.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:z-0 after:content-['']"
              >
                <span className="sr-only">
                  Ask about the {guide.element.toLowerCase()} care guide
                </span>
              </Link>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader className="relative z-10">
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-xs font-medium uppercase tracking-widest text-[#9a3412]">
                  {guide.element} element
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm leading-relaxed text-[#55524c]">
                  {guide.copy}
                </p>
              </CardContent>
              <CardFooter className="relative z-10">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a3412]">
                  Ask our trainers
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
