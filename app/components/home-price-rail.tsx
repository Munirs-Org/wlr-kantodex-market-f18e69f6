"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type RailItem = {
  slug: string;
  name: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
};

const RAIL: RailItem[] = [
  { slug: "squirtle-companion", name: "Squirtle Companion", price: 560, priceLabel: "$560", image: "/assets/images/home__product-grid-2__product.png", alt: "Squirtle, Starter tier companion, $560" },
  { slug: "eevee-companion", name: "Eevee Companion", price: 680, priceLabel: "$680", image: "/assets/images/home__product-grid-2__product-2.png", alt: "Eevee, Field tier companion, $680" },
  { slug: "gengar-companion", name: "Gengar Companion", price: 1380, priceLabel: "$1,380", image: "/assets/images/home__product-grid-2__product-3.png", alt: "Gengar, Mystic tier companion, $1,380" },
  { slug: "gyarados-companion", name: "Gyarados Companion", price: 1890, priceLabel: "$1,890", image: "/assets/images/home__product-grid-2__product-4.png", alt: "Gyarados, Urban tier companion, $1,890" },
  { slug: "dragonite-companion", name: "Dragonite Companion", price: 2450, priceLabel: "$2,450", image: "/assets/images/home__product-grid-2__product-5.png", alt: "Dragonite, Legendary tier companion, $2,450" },
];

export default function HomePriceRail() {
  return (
    <section className="bg-[#faf8f4] py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-[#1a1917]">
            Squirtle to Dragonite
          </h2>
          <p className="text-sm text-[#55524c]">
            Five more companions, same transparent pricing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {RAIL.map((item) => (
            <Card
              key={item.slug}
              className="group relative min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.name}`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">View {item.name}</span>
                <div
                  className="w-full overflow-hidden bg-[#f2efe8]"
                  style={{ aspectRatio: "1 / 1" }}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>
              <CardContent className="relative z-10 space-y-1 p-4">
                <h3 className="break-words text-sm font-semibold leading-snug text-[#1a1917]">
                  {item.name}
                </h3>
                <p className="text-sm font-semibold tabular-nums text-[#1a1917]">
                  {item.priceLabel}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1 rounded-lg bg-[#9a3412] text-xs font-semibold text-white hover:bg-[#7c2a0e]"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("wlr:cart-add", {
                          detail: { slug: item.slug, name: item.name, price: item.price },
                        })
                      )
                    }
                  >
                    Add to Cart
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-lg border border-[#dcd6ca] bg-white text-xs font-semibold text-[#1a1917] hover:bg-[#f2efe8]"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("wlr:open-quote", {
                          detail: { slug: item.slug, name: item.name },
                        })
                      )
                    }
                  >
                    Reserve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            View all companions
          </Link>
        </div>
      </div>
    </section>
  );
}
