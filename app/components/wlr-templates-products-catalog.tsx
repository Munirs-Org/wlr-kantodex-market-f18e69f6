"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ShieldCheck, ShoppingBag, CalendarCheck } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
  glyph: string;
  tile: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Tier 2",
    element: "Fire",
    glyph: "Ch",
    tile: "linear-gradient(160deg, #fde8d8 0%, #f6c9a8 100%)",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Tier 2",
    element: "Grass",
    glyph: "Bu",
    tile: "linear-gradient(160deg, #e4eedd 0%, #c4d8b8 100%)",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Tier 2",
    element: "Water",
    glyph: "Sq",
    tile: "linear-gradient(160deg, #ddeaf0 0%, #b6cfdd 100%)",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Tier 3",
    element: "Normal",
    glyph: "Ee",
    tile: "linear-gradient(160deg, #f3e9d8 0%, #ddc6a3 100%)",
  },
];

type SortKey = "featured" | "price-asc" | "price-desc";

const SORTS: { value: SortKey; label: string }[] = [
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
              Every companion ships League Trainer Registry certified with a habitat kit and elemental care guide.
            </p>
          </div>
          <div className="shrink-0">
            <label htmlFor="related-sort" className="sr-only">
              Sort companions
            </label>
            <select
              id="related-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2 text-sm text-[#1a1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((item) => (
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
                  className="flex h-40 w-full items-center justify-center"
                  style={{ background: item.tile }}
                >
                  <span className="font-[family-name:var(--font-display)] text-4xl font-semibold text-[#1a1917]/70">
                    {item.glyph}
                  </span>
                </div>
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1 bg-[#e8e3d9] text-[#1a1917]">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Certified
                  </Badge>
                  <Badge variant="outline" className="border-[#dcd6ca] text-[#55524c]">
                    {item.tier}
                  </Badge>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#55524c]">{item.element} element</p>
                <p className="mt-2 text-xl font-semibold tabular-nums text-[#1a1917]">
                  ${item.price.toLocaleString("en-US")}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[#9a3412] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      Add to Cart
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[#dcd6ca] bg-transparent px-3 py-2 text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                      Reserve
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-md border border-[#1a1917] px-5 py-2.5 text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#1a1917] hover:text-[#faf8f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
