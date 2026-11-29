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
};

const COMPANIONS: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion, $560",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion, $680",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion, $1,380",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion, $1,890",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    priceLabel: "$2,450",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion, $2,450",
  },
];

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export default function HomePriceRail() {
  const [sort, setSort] = useState<SortKey>("featured");

  const companions = useMemo(() => {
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
    <section
      id="price-rail"
      aria-labelledby="price-rail-heading"
      className="w-full bg-[#f2efe8] py-10 md:py-14"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="sr-only">Full roster</p>
            <h2
              id="price-rail-heading"
              className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#1a1917] md:text-3xl"
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#55524c]">
              Five more companions, same transparent pricing.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label
              htmlFor="price-rail-sort"
              className="text-sm font-medium text-[#1a1917]"
            >
              Sort
            </label>
            <select
              id="price-rail-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          {companions.map((item) => (
            <li key={item.slug} className="min-w-0">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-colors duration-200 hover:bg-[#faf8f4] focus-within:bg-[#faf8f4]">
                <Link
                  href={`/products/${item.slug}`}
                  className="after:absolute after:inset-0"
                  aria-label={`View ${item.title}, ${item.priceLabel}`}
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#f2efe8]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold text-[#1a1917]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm tabular-nums text-[#55524c]">
                      {item.priceLabel}
                    </p>
                  </div>
                  <div className="mt-auto grid w-full grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="relative z-10 rounded-lg bg-[#9a3412] px-2 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                    >
                      Add to Cart
                    </button>
                    <Link
                      href="/contact"
                      className="relative z-10 rounded-lg border border-[#dcd6ca] bg-white px-2 py-2 text-center text-xs font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                    >
                      Reserve
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            View all companions
          </Link>
        </div>
      </div>
    </section>
  );
}
