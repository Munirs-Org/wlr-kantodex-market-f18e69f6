import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    name: "Electric care",
    element: "Electric",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a warm habitat kit",
    copy: "Keep the habitat dry and ventilated, rotate charge stones weekly, and schedule a quiet rest corner away from other companions.",
  },
  {
    name: "Fire care",
    element: "Fire",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion beside a heat-safe habitat lamp",
    copy: "Provide a heat lamp zone, ember-safe bedding, and daily hydration checks so flame levels stay steady and comfortable.",
  },
  {
    name: "Water care",
    element: "Water",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water companion in a filtered habitat pool",
    copy: "Maintain a filtered pool at a steady depth, refresh water twice weekly, and offer a dry ledge for basking between swims.",
  },
];

export default function ShopCareGuides() {
  return (
    <section id="care-guides" className="w-full bg-[#e8e3d9] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917] text-balance">
              Care that arrives with the companion
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#55524c]">
              Every companion ships with an elemental care guide matched to its habitat kit, so the first week at home feels settled from day one.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Read the care standards
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.name}
              className="relative overflow-hidden rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] transition-shadow hover:shadow-md"
            >
              <Link
                href="/shop"
                className="after:absolute after:inset-0"
                aria-label={`View ${guide.element} companions and care details`}
              >
                <span className="sr-only">View {guide.element} companions</span>
              </Link>
              <div className="aspect-[4/3] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-display text-xl font-semibold text-[#1a1917]">{guide.name}</CardTitle>
                <CardDescription className="text-sm font-medium uppercase tracking-wide text-[#9a3412]">
                  {guide.element} element
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-[#55524c]">{guide.copy}</p>
              </CardContent>
              <CardFooter className="relative z-10">
                <span className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#9a3412]">
                  Care guide included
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
