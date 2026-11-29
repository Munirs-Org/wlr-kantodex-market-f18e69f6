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

const guides = [
  {
    type: "Electric",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
    title: "Electric care",
    copy: "Grounding mats and surge-safe habitat kits for Pikachu-class companions, with charge-cycle routines that keep energy steady and bonding calm.",
    image: null as string | null,
    alt: "",
  },
  {
    type: "Fire",
    badgeClass: "bg-orange-100 text-orange-900 border-orange-200",
    title: "Fire care",
    copy: "Flame-safe enclosures and thermal comfort guidance for Charmander-class companions, from ember-safe bedding to warmth-graded rest areas.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Fire-type habitat care — controlled warm flame",
  },
  {
    type: "Water",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-200",
    title: "Water care",
    copy: "Filtered aquatic habitats and hydration schedules for Squirtle-class companions, with water-quality checks built into every weekly routine.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Water-type habitat care — clean rippling water",
  },
];

export default function ShopCareGuides() {
  return (
    <section
      id="elemental-care"
      aria-labelledby="elemental-care-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Elemental care guides
          </p>
          <h2
            id="elemental-care-heading"
            className="mt-3 font-serif text-3xl md:text-4xl text-stone-900 [text-wrap:balance]"
          >
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 md:text-base">
            Every companion ships with an elemental care guide matched to its
            type — habitat setup, feeding rhythm, and bonding rituals.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {guides.map((guide) => (
            <Card
              key={guide.type}
              className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e8e3d9]">
                {guide.image ? (
                  <img
                    src={guide.image}
                    alt={guide.alt}
                    loading="eager"
                    decoding="sync"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-amber-100 via-[#f2efe8] to-[#e8e3d9]"
                  />
                )}
                <div className="absolute left-4 top-4">
                  <Badge
                    variant="outline"
                    className={`${guide.badgeClass} rounded-md border font-semibold`}
                  >
                    {guide.type}
                  </Badge>
                </div>
              </div>
              <CardHeader className="min-w-0">
                <CardTitle className="font-serif text-2xl text-stone-900">
                  {guide.title}
                </CardTitle>
                <CardDescription className="sr-only">
                  {guide.type}-type elemental care guide
                </CardDescription>
              </CardHeader>
              <CardContent className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed text-stone-600">
                  {guide.copy}
                </p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button asChild variant="link" className="px-0 text-[#9a3412]">
                  <Link href="/about">Read the care standards</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
