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
  image: string;
  alt: string;
  href: string;
  tier: string;
};

const companions: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    href: "/products/squirtle-companion",
    tier: "Water",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    href: "/products/eevee-companion",
    tier: "Normal",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    href: "/products/gengar-companion",
    tier: "Ghost",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    href: "/shop",
    tier: "Water",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
    href: "/shop",
    tier: "Dragon",
  },
];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function HomePriceRail() {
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

  return (
    <section className="w-full bg-surface py-10 md:py-14">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Squirtle to Dragonite
          </h2>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            View all companions
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background"
            >
              <Link
                href={item.href}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0"
              />
              <CardHeader className="pb-2">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full truncate"
                >
                  {item.tier}
                </Badge>
                <CardTitle className="truncate text-base font-semibold text-foreground">
                  {item.title}
                </CardTitle>
                <p className="text-sm font-medium tabular-nums text-muted-foreground">
                  {formatPrice(item.price)}
                </p>
              </CardHeader>
              <CardContent className="pb-2">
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
              <CardFooter className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => addToCart(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0"
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  asChild
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 border border-border bg-background text-foreground"
                >
                  <Link href="/contact">Reserve</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
