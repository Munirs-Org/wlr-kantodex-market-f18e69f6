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
  name: string;
  tier: string;
  price: number;
  image: string;
  alt: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    name: "Pikachu Companion",
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander-companion",
    name: "Charmander Companion",
    tier: "Starter Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur-companion",
    name: "Bulbasaur Companion",
    tier: "Starter Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle-companion",
    name: "Squirtle Companion",
    tier: "Starter Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee-companion",
    name: "Eevee Companion",
    tier: "Advanced Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    name: "Gengar Companion",
    tier: "Advanced Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    name: "Gyarados Companion",
    tier: "Elite Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    name: "Dragonite Companion",
    tier: "Elite Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

export default function ShopCatalogGrid() {
  const [sort, setSort] = useState<SortValue>("featured");

  const visible = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [sort]);

  function addToCart(item: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: item.slug,
          title: item.name,
          price: item.price,
          currency: "USD",
          image: item.image,
          quantity: 1,
        },
      })
    );
  }

  return (
    <section id="shop-catalog" className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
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
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.name}`}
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
                <div className="mb-1.5 flex max-w-full">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate"
                  >
                    {item.tier}
                  </Badge>
                </div>
                <CardTitle className="font-display text-lg font-semibold text-foreground">
                  {item.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <p className="text-2xl font-semibold tabular-nums text-foreground">
                  ${item.price.toLocaleString("en-US")}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  League Trainer Registry certified
                </p>
              </CardContent>
              <CardFooter className="px-4 pb-4">
                <div className="relative z-10 flex w-full flex-wrap gap-2">
                  <Button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="min-w-[110px] flex-1 whitespace-nowrap bg-primary text-primary-foreground"
                  >
                    Add to Cart
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="min-w-[110px] flex-1 whitespace-nowrap border border-primary text-primary"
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
