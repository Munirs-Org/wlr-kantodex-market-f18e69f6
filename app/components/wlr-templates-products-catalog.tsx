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
};

const COMPANIONS: Companion[] = [
  { slug: "charmander-companion", title: "Charmander Companion", price: 620, tier: "Starter Tier", element: "Fire" },
  { slug: "bulbasaur-companion", title: "Bulbasaur Companion", price: 540, tier: "Starter Tier", element: "Grass" },
  { slug: "squirtle-companion", title: "Squirtle Companion", price: 560, tier: "Starter Tier", element: "Water" },
  { slug: "eevee-companion", title: "Eevee Companion", price: 680, tier: "Adaptive Tier", element: "Normal" },
];

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function WlrTemplatesProductsCatalog() {
  const [sort, setSort] = useState<SortKey>("featured");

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
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Related Companions
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              More companions, priced plainly
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--muted-foreground,--color-muted)] text-[#55524c]">
              Every companion ships League Trainer Registry certified with a habitat kit and elemental care guide.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="companion-sort" className="text-sm font-medium text-[#55524c]">
              Sort
            </label>
            <select
              id="companion-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {SORT_OPTIONS.map((option) => (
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
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View details for ${item.title}`}
              >
                <span className="sr-only">View details</span>
              </Link>

              <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--foreground)]">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  Certified
                </span>
                <span className="inline-flex max-w-full truncate rounded-full bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                  {item.tier}
                </span>
              </div>

              <h3 className="text-lg font-semibold leading-snug text-[var(--foreground)]">{item.title}</h3>
              <p className="mt-1 text-sm text-[#55524c]">{item.element} element · LTR certified</p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                {formatPrice(item.price)}
              </p>

              <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => reserve(item)}
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Reserve
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
