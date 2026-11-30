"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ShieldCheck } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Tier 2",
    element: "Fire",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Tier 2",
    element: "Grass",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Tier 2",
    element: "Water",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Tier 3",
    element: "Normal",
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
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
              Related Companions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              More certified companions raised under the same League Trainer
              Registry standards, each priced plainly with care guides and
              insured delivery included.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="companion-sort"
              className="text-xs font-medium uppercase tracking-wide text-[#55524c]"
            >
              Sort by
            </label>
            <select
              id="companion-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((item) => (
            <article
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] p-5"
            >
              <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                <Badge
                  variant="secondary"
                  className="inline-flex max-w-full truncate gap-1"
                >
                  <ShieldCheck aria-hidden="true" className="h-3 w-3" />
                  LTR Certified
                </Badge>
                <Badge variant="outline" className="inline-flex max-w-full truncate">
                  {item.tier}
                </Badge>
              </div>
              <h3 className="text-lg font-semibold text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#55524c]">
                {item.element} element
              </p>
              <p className="mt-3 text-xl font-semibold tabular-nums text-[var(--foreground)]">
                ${item.price.toLocaleString("en-US")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => reserve(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                >
                  Reserve
                </button>
              </div>
              <Link
                href={`/products/${item.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View details for ${item.title}`}
              >
                <span className="sr-only">View details</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--primary)] px-5 py-2.5 text-sm font-medium text-[var(--primary)] transition-colors hover:bg-[var(--primary)] hover:text-[var(--primary-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View Full Shop
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
