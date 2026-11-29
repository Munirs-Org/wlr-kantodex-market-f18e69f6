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

type Companion = {
  name: string;
  tier: "Starter" | "Field" | "Mystic" | "Apex";
  price: string;
  seal: string;
  image?: { src: string; alt: string };
};

const companions: Companion[] = [
  {
    name: "Pikachu",
    tier: "Starter",
    price: "$490",
    seal: "LTR Registry Seal No. KD-001",
    image: {
      src: "/assets/images/home__product-grid__product.png",
      alt: "Pikachu, Starter tier companion, $490",
    },
  },
  {
    name: "Charmander",
    tier: "Starter",
    price: "$620",
    seal: "LTR Registry Seal No. KD-002",
    image: {
      src: "/assets/images/home__product-grid__product-2.png",
      alt: "Charmander, Starter tier companion, $620",
    },
  },
  {
    name: "Bulbasaur",
    tier: "Starter",
    price: "$540",
    seal: "LTR Registry Seal No. KD-003",
    image: {
      src: "/assets/images/home__product-grid__product-3.png",
      alt: "Bulbasaur, Starter tier companion, $540",
    },
  },
  {
    name: "Squirtle",
    tier: "Starter",
    price: "$560",
    seal: "LTR Registry Seal No. KD-004",
    image: {
      src: "/assets/images/home__product-grid-2__product.png",
      alt: "Squirtle, Starter tier companion, $560",
    },
  },
  {
    name: "Eevee",
    tier: "Field",
    price: "$680",
    seal: "LTR Registry Seal No. KD-005",
  },
  {
    name: "Gengar",
    tier: "Mystic",
    price: "$1,380",
    seal: "LTR Registry Seal No. KD-006",
  },
  {
    name: "Gyarados",
    tier: "Apex",
    price: "$1,890",
    seal: "LTR Registry Seal No. KD-007",
  },
  {
    name: "Dragonite",
    tier: "Apex",
    price: "$2,450",
    seal: "LTR Registry Seal No. KD-008",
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
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            The full registry
          </p>
          <h2
            id="companion-catalog-heading"
            className="mt-3 font-serif text-3xl md:text-4xl text-stone-900 [text-wrap:balance]"
          >
            Shop Pokémon Companion E Commerce Store — Why Choose KantoDex
            Market for Shop Pokémon Companion E Commerce Store
          </h2>
          <p className="mt-4 text-sm text-stone-600">
            Eight companions, eight transparent prices, one certification
            standard.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {companions.map((companion) => (
            <Card
              key={companion.name}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border-[#dcd6ca] bg-[#faf8f4] transition-shadow duration-200 hover:border-amber-700/40 hover:shadow-md"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="min-w-0 font-serif text-xl text-stone-900">
                    {companion.name} Companion
                  </CardTitle>
                  <Badge
                    variant="secondary"
                    className="shrink-0 rounded-md bg-[#e8e3d9] text-[10px] font-semibold uppercase tracking-wider text-stone-700"
                  >
                    {companion.tier}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dcd6ca] bg-[#e8e3d9]">
                  {companion.image ? (
                    <img
                      src={companion.image.src}
                      alt={companion.image.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="font-serif text-5xl text-stone-400"
                      >
                        {companion.name.charAt(0)}
                      </span>
                      <span className="sr-only">
                        {companion.name}, {companion.tier} tier companion,{" "}
                        {companion.price}
                      </span>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-2xl font-semibold tabular-nums text-stone-900">
                  {companion.price}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-stone-600">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-amber-800"
                  />
                  {companion.seal}
                </p>
              </CardContent>

              <CardFooter className="pt-0">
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
      </div>
    </section>
  );
}
