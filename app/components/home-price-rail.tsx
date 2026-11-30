"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Companion = {
  slug: string;
  title: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
};

const companions: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    priceLabel: "$2,450",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
  },
];

export default function HomePriceRail() {
  const addToCart = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: c.slug,
          title: c.title,
          price: c.price,
          currency: "USD",
          image: c.image,
          quantity: 1,
        },
      })
    );
  };

  const reserve = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          item: c.title,
          model: c.title,
          price: c.price,
          currency: "USD",
          mode: "reserve",
        },
      })
    );
  };

  return (
    <section
      id="price-rail"
      className="w-full py-10 md:py-14"
      style={{ backgroundColor: "#faf8f4" }}
      aria-labelledby="price-rail-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="price-rail-heading"
              className="text-2xl md:text-3xl font-semibold tracking-tight"
              style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-sm md:text-base" style={{ color: "#55524c" }}>
              Tiered pricing for the rest of the roster, each with League Trainer
              Registry certification and a habitat kit included.
            </p>
          </div>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: "#9a3412", color: "#ffffff" }}
          >
            View all companions
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {companions.map((c) => (
            <Card
              key={c.slug}
              className="relative flex flex-col overflow-hidden"
              style={{
                backgroundColor: "#f2efe8",
                border: "1px solid #dcd6ca",
                borderRadius: "10px",
              }}
            >
              <Link
                href={`/products/${c.slug}`}
                aria-label={`View details for ${c.title}`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">{c.title}</span>
              </Link>
              <CardHeader className="p-0">
                <div className="aspect-square w-full overflow-hidden" style={{ backgroundColor: "#e8e3d9" }}>
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="flex-1 px-4 pt-4 pb-2">
                <CardTitle
                  className="text-base font-semibold"
                  style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
                >
                  {c.title}
                </CardTitle>
                <p
                  className="mt-1 text-sm font-semibold tabular-nums"
                  style={{ color: "#9a3412" }}
                >
                  {c.priceLabel}
                </p>
              </CardContent>
              <CardFooter className="px-4 pb-4 pt-0">
                <div className="flex w-full flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(c)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ backgroundColor: "#9a3412", color: "#ffffff" }}
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(c)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ backgroundColor: "transparent", color: "#1a1917", border: "1px solid #dcd6ca" }}
                  >
                    Reserve
                  </button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
