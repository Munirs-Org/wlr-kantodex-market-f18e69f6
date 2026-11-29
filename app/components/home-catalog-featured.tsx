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
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion, $490",
  },
  {
    name: "Charmander",
    price: "$620",
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion, $620",
  },
  {
    name: "Bulbasaur",
    price: "$540",
    image: "/assets/images/home__product-grid__product-3.png",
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
            Pokémon Companion E Commerce Store — Why Choose KantoDex Market for
            Pokémon Companion E Commerce Store
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {companions.map((companion) => (
            <Card
              key={companion.name}
              className="group overflow-hidden rounded-xl border-[#dcd6ca] bg-white transition-shadow duration-200 hover:shadow-md focus-within:ring-2 focus-within:ring-amber-800"
            >
              <Link
                href="/shop"
                aria-label={`${companion.name} companion, ${companion.price} — view in the shop`}
                className="block min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
              >
                <CardContent className="p-0">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#e8e3d9]">
                    <img
                      src={companion.image}
                      alt={companion.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                </CardContent>
                <CardHeader className="min-w-0 px-5 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle className="min-w-0 font-serif text-xl text-stone-900">
                      {companion.name}
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      aria-label="League Trainer Registry certified"
                      className="shrink-0 gap-1 rounded-md bg-[#e8e3d9] text-[0.7rem] font-semibold uppercase tracking-wide text-amber-800"
                    >
                      <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                      Certified
                    </Badge>
                  </div>
                </CardHeader>
                <CardFooter className="justify-between px-5 pb-5 pt-1">
                  <span className="text-sm text-stone-600">
                    One companion, one price
                  </span>
                  <span className="font-serif text-lg tabular-nums text-stone-900">
                    {companion.price}
                  </span>
                </CardFooter>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            className="rounded-lg bg-[#9a3412] px-6 text-white hover:bg-[#7c2a0e]"
          >
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
