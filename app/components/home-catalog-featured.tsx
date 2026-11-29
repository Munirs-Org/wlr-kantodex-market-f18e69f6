import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";

const companions = [
  {
    slug: "pikachu",
    name: "Pikachu",
    price: "$490",
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion on clean cream studio backdrop",
  },
  {
    slug: "charmander",
    name: "Charmander",
    price: "$620",
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion on clean cream studio backdrop",
  },
  {
    slug: "bulbasaur",
    name: "Bulbasaur",
    price: "$540",
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion on clean cream studio backdrop",
  },
];

export default function HomeCatalogFeatured() {
  return (
    <section
      id="catalog"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#faf8f4" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl md:text-4xl font-semibold tracking-tight"
            style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
          >
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "#55524c" }}>
            Transparent tiered pricing on every companion we place. Each one
            ships League Trainer Registry certified, habitat-ready, and fully
            insured.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative overflow-hidden rounded-xl border transition-shadow hover:shadow-sm"
              style={{ backgroundColor: "#ffffff", borderColor: "#e2d9c9" }}
            >
              <Link
                href="/shop"
                className="after:absolute after:inset-0"
                aria-label={`View ${companion.name} in the full roster`}
              />
              <CardHeader className="pb-3">
                <Badge
                  variant="secondary"
                  className="w-fit gap-1.5 rounded-full border"
                  style={{ backgroundColor: "#f2efe8", borderColor: "#e2d9c9", color: "#9a3412" }}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Certified
                </Badge>
                <CardTitle
                  className="text-xl font-semibold"
                  style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
                >
                  {companion.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border" style={{ borderColor: "#e2d9c9" }}>
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <p
                  className="text-lg font-semibold tabular-nums"
                  style={{ color: "#9a3412" }}
                >
                  {companion.price}
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" className="rounded-lg">
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
