"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ArrowRight } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
  tile: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Tier 2",
    element: "Fire",
    tile: "bg-[#f6dcc8]",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Tier 1",
    element: "Grass",
    tile: "bg-[#dfe6d2]",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Tier 1",
    element: "Water",
    tile: "bg-[#d3e2e8]",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Tier 2",
    element: "Normal",
    tile: "bg-[#ece0cd]",
  },
];

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function WlrTemplatesProductsCatalog() {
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
          image: "",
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
    <section className="w-full bg-[#e8e3d9] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              Related Companions
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              More companions, priced plainly
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Every companion ships League Trainer Registry certified with a
              habitat kit, elemental care guide, and insured regional delivery.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <label className="sr-only" htmlFor="companion-sort">
              Sort companions
            </label>
            <select
              id="companion-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] md:w-56"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Link
              href="/shop"
              className="relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-[#9a3412] hover:underline"
            >
              View Full Shop
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <article
              key={item.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4]"
            >
              <Link
                href={`/products/${item.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View ${item.title}`}
              >
                <div
                  className={`flex h-36 items-center justify-center ${item.tile}`}
                >
                  <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#1a1917]">
                    {item.title.split(" ")[0]}
                  </span>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#dcd6ca] bg-[#f2efe8] px-2.5 py-1 text-xs font-medium text-[#1a1917]">
                    <BadgeCheck className="h-3.5 w-3.5 text-[#9a3412]" aria-hidden="true" />
                    Certified
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#55524c]">
                    {item.tier}
                  </span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#55524c]">
                  {item.element} element care guide included
                </p>
                <p className="mt-3 font-[family-name:var(--font-body)] text-xl font-semibold tabular-nums text-[#1a1917]">
                  ${item.price.toLocaleString("en-US")}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[#9a3412] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[#dcd6ca] bg-transparent px-3 py-2 text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
