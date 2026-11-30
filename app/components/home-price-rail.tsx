"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Companion = {
  title: string;
  slug: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
  badge: string;
};

const companions: Companion[] = [
  {
    title: "Squirtle Companion",
    slug: "squirtle-companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    badge: "Water",
  },
  {
    title: "Eevee Companion",
    slug: "eevee-companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    badge: "Normal",
  },
  {
    title: "Gengar Companion",
    slug: "gengar-companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    badge: "Ghost",
  },
  {
    title: "Gyarados Companion",
    slug: "gyarados-companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    badge: "Water",
  },
  {
    title: "Dragonite Companion",
    slug: "dragonite-companion",
    price: 2450,
    priceLabel: "$2,450",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
    badge: "Dragon",
  },
];

function addToCart(item: Companion) {
  window.dispatchEvent(
    new CustomEvent("wlr:cart-add", {
      detail: {
        slug: item.slug,
        title: item.title,
        price: item.price,
        currency: "USD",
        image: item.image,
        quantity: 1,
      },
    })
  );
}

function reserve(item: Companion) {
  window.dispatchEvent(
    new CustomEvent("wlr:open-quote", {
      detail: {
        item: item.title,
        model: item.title,
        price: item.price,
        currency: "USD",
        mode: "reserve",
      },
    })
  );
}

export default function HomePriceRail() {
  return (
    <section className="w-full bg-surface py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            Squirtle to Dragonite
          </h2>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            View all companions
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background"
            >
              <CardHeader className="p-4 pb-2">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-md border border-border bg-surface-alt px-2 py-0.5 text-xs font-medium text-muted-foreground">
                  {item.badge}
                </span>
                <CardTitle className="text-base font-semibold text-foreground">
                  {item.title}
                </CardTitle>
                <p className="text-sm font-medium tabular-nums text-primary">
                  {item.priceLabel}
                </p>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="aspect-square w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2 p-4 pt-0">
                <button
                  type="button"
                  data-action="add-to-cart"
                  onClick={() => addToCart(item)}
                  className="relative z-10 inline-flex min-w-[110px] flex-1 items-center justify-center whitespace-nowrap rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Add to Cart
                </button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => reserve(item)}
                  className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap border border-border bg-background text-foreground"
                >
                  Reserve
                </Button>
              </CardFooter>
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View details for ${item.title}`}
                className="after:absolute after:inset-0"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
