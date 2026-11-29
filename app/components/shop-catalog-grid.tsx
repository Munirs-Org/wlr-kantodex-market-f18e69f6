"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

type Companion = {
  slug: string;
  name: string;
  price: number;
  tier: string;
  image: string;
  alt: string;
};

const companions: Companion[] = [
  {
    slug: "pikachu",
    name: "Pikachu",
    price: 490,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander",
    name: "Charmander",
    price: 620,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur",
    name: "Bulbasaur",
    price: 540,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle",
    name: "Squirtle",
    price: 560,
    tier: "Starter",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee",
    name: "Eevee",
    price: 680,
    tier: "Companion",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar",
    name: "Gengar",
    price: 1380,
    tier: "Advanced",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados",
    name: "Gyarados",
    price: 1890,
    tier: "Elite",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite",
    name: "Dragonite",
    price: 2450,
    tier: "Legendary",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function ShopCatalogGrid() {
  function reserve(companion: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: companion.slug,
          title: companion.name,
          price: companion.price,
          currency: "USD",
          image: companion.image,
          quantity: 1,
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          item: companion.name,
          model: companion.name,
          price: companion.price,
          currency: "USD",
          mode: "reserve",
        },
      })
    );
  }

  return (
    <section id="shop-catalog-grid" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Eight certified companions, each listed at one transparent price.
            Every reservation includes League Trainer Registry certification,
            a custom Poké Ball habitat kit, and insured regional delivery.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative flex flex-col overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
            >
              <Link
                href="/contact"
                aria-label={`View ${companion.name} companion details`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-[#f2efe8] text-[11px] font-medium uppercase tracking-wide text-[#55524c]"
                  >
                    {companion.tier}
                  </Badge>
                </div>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {companion.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-[#e2d9c9] bg-[#f2efe8]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-[family-name:var(--font-body)] text-2xl font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(companion.price)}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#55524c]">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#9a3412]"
                  />
                  League Trainer Registry certified
                </p>
              </CardContent>
              <CardFooter className="pt-2">
                <button
                  type="button"
                  onClick={() => reserve(companion)}
                  className="relative z-10 w-full rounded-lg bg-[#9a3412] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  Reserve companion
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
