import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    element: "Electric",
    title: "Electric care guide",
    description:
      "Grounded habitats, surge-safe lighting, and a steady play routine keep electric companions bright without overstimulation.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Electric companion resting in a softly lit habitat",
  },
  {
    element: "Fire",
    title: "Fire care guide",
    description:
      "Heat-graded enclosures, flame-safe substrates, and daily hydration checks form the core of every fire-element routine.",
    image: "/assets/images/home__features-2__card-image-2.png",
    alt: "Fire companion basking in a warm habitat corner",
  },
  {
    element: "Water",
    title: "Water care guide",
    description:
      "Filtered pools, graded depth zones, and dry resting ledges keep water companions healthy between swims.",
    image: "/assets/images/home__features-2__card-image.png",
    alt: "Water companion swimming in a clear filtered pool",
  },
];

export default function ShopCareGuides() {
  return (
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
            Care that arrives with the companion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every companion ships with an elemental care guide matched to its
            type. Each card covers habitat setup, feeding rhythm, and the first
            thirty days at home.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {guides.map((guide) => (
            <Card
              key={guide.element}
              className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)] transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`Read the ${guide.element.toLowerCase()} care guide`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <div className="relative h-44 w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.image}
                  alt={guide.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader className="gap-1.5">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full self-start truncate rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[#55524c]"
                >
                  {guide.element}
                </Badge>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  {guide.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed text-[#55524c]">
                  {guide.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="sr-only">
                Elemental care guidance for {guide.element.toLowerCase()}{" "}
                companions from KantoDex Market.
              </CardContent>
              <CardFooter className="relative z-10 pt-0">
                <Button
                  asChild
                  variant="outline"
                  className="w-full whitespace-nowrap rounded-[8px] border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]"
                >
                  <Link href="/contact">
                    Read the care standards
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
