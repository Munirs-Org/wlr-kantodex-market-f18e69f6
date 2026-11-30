"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Companion = {
  slug: string;
  title: string;
  tier: string;
  price: number;
  image: string;
  alt: string;
  seal: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    tier: "Starter Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    tier: "Starter Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    tier: "Starter Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    tier: "Companion Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Advanced Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Elite Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Elite Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
];

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A to Z" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function ShopCatalogGrid() {
  const [sort, setSort] = useState<SortId>("featured");

  const companions = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [sort]);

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

  return (
    <section id="shop-catalog-grid" className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Eight certified companions, each priced plainly with League Trainer
              Registry certification, a custom Poké Ball habitat kit, and insured
              regional delivery included.
            </p>
          </div>
          <div className="shrink-0">
            <label htmlFor="catalog-sort" className="sr-only">
              Sort companions
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortId)}
              className="h-10 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {SORTS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0 after:z-0"
              />
              <CardContent className="p-0">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface-alt)]">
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
                <div className="mb-1.5">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate rounded-md bg-[var(--surface-alt)] text-xs font-medium text-[#55524c]"
                  >
                    {item.tier}
                  </Badge>
                </div>
                <CardTitle className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-sm tabular-nums text-[var(--foreground)]">
                  {formatPrice(item.price)}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-4 pb-4">
                <p className="flex items-center gap-1.5 text-xs text-[#55524c]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  {item.seal}
                </p>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2 px-4 pb-5">
                <Button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap rounded-md bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => reserve(item)}
                  className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap rounded-md border border-[var(--border)] bg-background text-foreground hover:bg-[var(--surface-alt)]"
                >
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            className="h-11 rounded-md bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/contact">Reserve companion</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
