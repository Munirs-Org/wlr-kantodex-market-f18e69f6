import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

const companions = [
  {
    name: "Pikachu",
    price: "$490",
    src: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion, $490",
  },
  {
    name: "Charmander",
    price: "$620",
    src: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion, $620",
  },
  {
    name: "Bulbasaur",
    price: "$540",
    src: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion, $540",
  },
];

export default function HomeCatalogFeatured() {
  return (
    <section
      id="featured-companions"
      aria-labelledby="featured-companions-heading"
      className="bg-[#f2efe8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            The Companions
          </p>
          <h2
            id="featured-companions-heading"
            className="mt-3 font-serif text-3xl tracking-tight text-stone-900 md:text-4xl"
          >
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base text-stone-600">
            One transparent price per companion — certification, habitat kit,
            and care guide included. No hidden fees, ever.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {companions.map((companion) => (
            <Link
              key={companion.name}
              href="/shop"
              className="group block min-w-0 rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
              aria-label={`${companion.name} companion, ${companion.price} — view in shop`}
            >
              <Card className="h-full min-w-0 border-[#dcd6ca] bg-white transition-shadow duration-200 group-hover:shadow-md">
                <CardHeader>
                  <Badge
                    variant="secondary"
                    className="w-fit gap-1.5 bg-[#f2efe8] text-amber-800"
                    aria-label="League Trainer Registry certified"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Certified
                  </Badge>
                  <CardTitle className="font-serif text-xl text-stone-900">
                    {companion.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#f2efe8]">
                    <img
                      src={companion.src}
                      alt={companion.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <p className="text-lg font-semibold tabular-nums text-stone-900">
                    {companion.price}
                  </p>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild>
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
