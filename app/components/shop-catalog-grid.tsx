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

type Companion = {
  name: string;
  tier: string;
  price: string;
  img: string;
  alt: string;
};

const companions: Companion[] = [
  {
    name: "Pikachu",
    tier: "Starter",
    price: "$490",
    img: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu, Starter tier companion, $490",
  },
  {
    name: "Charmander",
    tier: "Starter",
    price: "$620",
    img: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander, Starter tier companion, $620",
  },
  {
    name: "Bulbasaur",
    tier: "Starter",
    price: "$540",
    img: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur, Starter tier companion, $540",
  },
  {
    name: "Squirtle",
    tier: "Starter",
    price: "$560",
    img: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle, Starter tier companion, $560",
  },
  {
    name: "Eevee",
    tier: "Field",
    price: "$680",
    img: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee, Field tier companion, $680",
  },
  {
    name: "Gengar",
    tier: "Mystic",
    price: "$1,380",
    img: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar, Mystic tier companion, $1,380",
  },
  {
    name: "Gyarados",
    tier: "Urban",
    price: "$1,890",
    img: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados, Urban tier companion, $1,890",
  },
  {
    name: "Dragonite",
    tier: "Legendary",
    price: "$2,450",
    img: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite, Legendary tier companion, $2,450",
  },
];

export default function ShopCatalogGrid() {
  return (
    <section
      id="companion-catalog"
      aria-labelledby="companion-catalog-heading"
      className="bg-[#f2efe8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
          The full registry
        </p>
        <h2
          id="companion-catalog-heading"
          className="mt-3 max-w-3xl font-serif text-3xl md:text-4xl text-stone-900 [text-wrap:balance]"
        >
          Shop Pokémon Companion E Commerce Store — Why Choose KantoDex Market
          for Shop Pokémon Companion E Commerce Store
        </h2>
        <p className="mt-4 max-w-2xl text-sm text-stone-600">
          Eight companions, eight transparent prices, one certification standard.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {companions.map((c) => (
            <Card
              key={c.name}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border-[#dcd6ca] bg-[#faf8f4] transition-[border-color,box-shadow] duration-200 hover:border-amber-700/40 hover:shadow-md"
            >
              <CardHeader className="gap-2 pb-0">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-[#e8e3d9] text-stone-700"
                  >
                    {c.tier}
                  </Badge>
                </div>
                <CardTitle className="font-serif text-xl text-stone-900">
                  {c.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dcd6ca] bg-[#e8e3d9]">
                  <img
                    src={c.img}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-4 text-2xl font-semibold tabular-nums text-stone-900">
                  {c.price}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-600">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-[#9a3412]"
                  />
                  League Trainer Registry certified
                </p>
              </CardContent>
              <CardFooter className="mt-auto pt-4">
                <Button
                  asChild
                  className="w-full rounded-lg bg-[#9a3412] text-white hover:bg-[#7c2a0e] focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                >
                  <Link href="/contact">Reserve companion</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <p aria-live="polite" className="mt-8 text-sm text-stone-600">
          Showing all {companions.length} certified companions.
        </p>
      </div>
    </section>
  );
}
