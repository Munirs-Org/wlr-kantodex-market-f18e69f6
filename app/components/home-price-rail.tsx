"use client";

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
  slug: string;
  title: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
  badge: string;
};

const companions: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    badge: "Water",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    badge: "Normal",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    badge: "Ghost",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    badge: "Water",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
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

export default function HomePriceRail() {
  return (
    <section className="w-full bg-background py-10 md:py-14">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground md:text-base">
              The rest of the roster, priced plainly. Every companion ships
              League Trainer Registry certified with its habitat kit.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            View all companions
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-surface"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0"
              />
              <CardHeader className="pb-2">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full truncate self-start"
                >
                  {item.badge}
                </Badge>
                <CardTitle className="text-base font-semibold leading-snug text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-3">
                <div className="aspect-square w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-lg font-semibold tabular-nums text-foreground">
                  {item.priceLabel}
                </p>
              </CardContent>
              <CardFooter className="relative z-10">
                <div className="flex w-full flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => addToCart(item)}
                    className="min-w-[110px] flex-1 whitespace-nowrap bg-primary text-primary-foreground"
                  >
                    Add to Cart
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="min-w-[110px] flex-1 whitespace-nowrap border border-border bg-background text-foreground"
                  >
                    <Link href="/contact">Reserve</Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
