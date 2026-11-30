"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
  tier: string;
  href: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    tier: "Water",
    href: "/products/squirtle-companion",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    tier: "Normal",
    href: "/products/eevee-companion",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    tier: "Ghost",
    href: "/products/gengar-companion",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    tier: "Water",
    href: "/shop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    priceLabel: "$2,450",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
    tier: "Dragon",
    href: "/shop",
  },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

export default function HomePriceRail() {
  const [sort, setSort] = useState<SortValue>("featured");

  const cards = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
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

  return (
    <section className="w-full bg-[var(--surface)] py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--foreground)] md:text-3xl">
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#55524c] md:text-base">
              The rest of the roster, priced plainly. Every companion ships with
              League Trainer Registry certification and an elemental care guide.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <label
              htmlFor="price-rail-sort"
              className="text-sm font-medium text-[#55524c]"
            >
              Sort
            </label>
            <select
              id="price-rail-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((item) => (
            <article
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]"
            >
              <Link
                href={item.href}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0"
              >
                <div className="aspect-square w-full overflow-hidden bg-[var(--surface-alt)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>
              <div className="p-4">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-xs font-medium text-[#55524c]">
                  {item.tier}
                </span>
                <h3 className="truncate text-sm font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-semibold tabular-nums text-[var(--primary)]">
                  {item.priceLabel}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  >
                    Add to Cart
                  </button>
                  <Link
                    href="/contact"
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[var(--border)] bg-background px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  >
                    Reserve
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View all companions
          </Link>
        </div>
      </div>
    </section>
  );
}
