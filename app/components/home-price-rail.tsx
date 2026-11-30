"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  image: string;
  alt: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
  },
];

const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
] as const;

type SortId = (typeof SORTS)[number]["id"];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function HomePriceRail() {
  const [sort, setSort] = useState<SortId>("featured");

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
    <section
      id="price-rail"
      aria-labelledby="price-rail-heading"
      className="w-full bg-[#f2efe8] py-10 md:py-14"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="price-rail-heading"
              className="font-[Fraunces,serif] text-2xl md:text-3xl font-semibold tracking-tight text-[#1a1917]"
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#55524c]">
              The rest of the roster, priced plainly. Every companion ships
              League Trainer Registry certified with its habitat kit.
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
              onChange={(event) => setSort(event.target.value as SortId)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              {SORTS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((item) => (
            <article
              key={item.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-white"
            >
              <Link
                href={`/products/${item.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View details for ${item.title}`}
              >
                <span className="block aspect-square w-full overflow-hidden bg-[#f2efe8]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </span>
              </Link>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-[#1a1917]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium tabular-nums text-[#9a3412]">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[#9a3412] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-xs font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            View all companions
          </Link>
        </div>
      </div>
    </section>
  );
}
