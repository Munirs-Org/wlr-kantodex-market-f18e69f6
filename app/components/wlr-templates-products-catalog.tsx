"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BadgeCheck, ArrowRight } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
  blurb: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    price: 490,
    tier: "Starter Tier",
    element: "Electric",
    blurb: "A bright, social first companion with an easy elemental care routine.",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Starter Tier",
    element: "Fire",
    blurb: "Warm-natured and steady, matched with a flame-safe habitat kit.",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Starter Tier",
    element: "Grass",
    blurb: "A calm, low-drama companion that thrives in a planted habitat.",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Starter Tier",
    element: "Water",
    blurb: "Playful and dependable, happiest with a fresh-water habitat kit.",
  },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}

export default function WlrTemplatesProductsCatalog() {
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
          image: "",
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
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Related Companions
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              More companions, priced plainly
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Every companion ships League Trainer Registry certified with a
              habitat kit, elemental care guide, and insured regional delivery.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="companion-sort"
              className="text-sm font-medium text-[#55524c]"
            >
              Sort
            </label>
            <select
              id="companion-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {SORTS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((item) => (
            <article
              key={item.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-5"
            >
              <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                <span className="inline-flex max-w-full items-center truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                  {item.tier}
                </span>
                <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-xs font-medium text-[var(--primary-foreground)]">
                  <BadgeCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                  Certified
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--primary)]">
                {item.element}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                {item.blurb}
              </p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                {formatPrice(item.price)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => reserve(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Reserve
                </button>
              </div>
              <Link
                href={"/products/" + item.slug}
                className="after:absolute after:inset-0"
                aria-label={"View details for " + item.title}
              >
                <span className="sr-only">View details</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
