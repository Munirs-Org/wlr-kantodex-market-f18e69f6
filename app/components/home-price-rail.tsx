"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  image: string;
  alt: string;
  element: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    element: "Water",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    element: "Normal",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    element: "Ghost",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    element: "Water",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
    element: "Dragon",
  },
];

const SORTS = [
  { value: "roster", label: "Roster order" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}

export default function HomePriceRail() {
  const [sort, setSort] = useState<SortValue>("roster");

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
    <section
      id="price-rail"
      className="w-full scroll-mt-24 bg-[#faf8f4] py-10 md:py-14"
      aria-labelledby="price-rail-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="price-rail-heading"
              className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl"
            >
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-base text-[#55524c]">
              The rest of the roster, priced plainly. Every companion ships
              League Trainer Registry certified with its habitat kit.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label
              htmlFor="price-rail-sort"
              className="text-sm font-medium text-[#55524c]"
            >
              Sort
            </label>
            <select
              id="price-rail-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortValue)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {cards.map((item) => (
            <li key={item.slug} className="relative">
              <article className="flex h-full flex-col overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white">
                <Link
                  href={`/products/${item.slug}`}
                  className="after:absolute after:inset-0"
                  aria-label={`View ${item.title}`}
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
                <div className="flex flex-1 flex-col gap-1 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#9a3412]">
                    {item.element}
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#1a1917]">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold tabular-nums text-[#1a1917]">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <div className="relative z-10 grid w-full grid-cols-2 gap-3 px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="rounded-lg bg-[#9a3412] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    Add to Cart
                  </button>
                  <Link
                    href="/contact"
                    className="rounded-lg border border-[#dcd6ca] bg-white px-3 py-2 text-center text-xs font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    Reserve
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <Link
            href="/shop"
            className="rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            View all companions
          </Link>
        </div>
      </div>
    </section>
  );
}
