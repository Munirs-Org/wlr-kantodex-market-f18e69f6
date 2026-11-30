"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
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
  tier: string;
  image: string;
  alt: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    price: 490,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Starter",
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Starter",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Advanced",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    tier: "Elite",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    tier: "Elite",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    tier: "Legendary",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

type SortKey = "featured" | "price-asc" | "price-desc";

const formatPrice = (value: number) =>
  `$${value.toLocaleString("en-US", { minimumFractionDigits: 0 })}`;

export default function ShopCatalogGrid() {
  const [sort, setSort] = useState<SortKey>("featured");

  const companions = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  const addToCart = (item: Companion) => {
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
  };

  const reserve = (item: Companion) => {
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
  };

  return (
    <section id="shop-catalog" className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Eight certified companions, each priced plainly with League
              Trainer Registry certification, a custom Poké Ball habitat kit,
              and insured regional delivery included.
            </p>
          </div>
          <div className="shrink-0">
            <label htmlFor="catalog-sort" className="sr-only">
              Sort companions
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0"
              />
              <CardContent className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardHeader className="px-4 pt-4">
                <div className="mb-1.5 flex min-w-0 flex-wrap gap-2">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate"
                  >
                    {item.tier}
                  </Badge>
                </div>
                <CardTitle className="text-base font-semibold text-foreground">
                  {item.title}
                </CardTitle>
                <p className="mt-1 text-sm font-medium tabular-nums text-foreground">
                  {formatPrice(item.price)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  League Trainer Registry certified
                </p>
              </CardHeader>
              <CardFooter className="relative z-10 flex flex-wrap gap-2 px-4 pb-4 pt-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => addToCart(item)}
                  className="min-w-[110px] flex-1 whitespace-nowrap bg-primary text-primary-foreground"
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => reserve(item)}
                  className="min-w-[110px] flex-1 whitespace-nowrap border border-border bg-background text-foreground"
                >
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground">
            <Link href="/contact">Reserve companion</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
