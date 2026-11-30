"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, CalendarCheck, ShieldCheck, ArrowRight } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
};

const COMPANIONS: Companion[] = [
  { slug: "charmander-companion", title: "Charmander Companion", price: 620, tier: "Tier 2", element: "Fire" },
  { slug: "bulbasaur-companion", title: "Bulbasaur Companion", price: 540, tier: "Tier 2", element: "Grass" },
  { slug: "squirtle-companion", title: "Squirtle Companion", price: 560, tier: "Tier 2", element: "Water" },
  { slug: "eevee-companion", title: "Eevee Companion", price: 680, tier: "Tier 3", element: "Normal" },
];

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

type SortValue = (typeof SORTS)[number]["value"];

function formatPrice(n: number) {
  return "$" + n.toLocaleString("en-US");
}

export default function WlrTemplatesProductsCatalog() {
  const [sort, setSort] = useState<SortValue>("featured");

  const cards = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  function addToCart(c: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: c.slug,
          title: c.title,
          price: c.price,
          currency: "USD",
          image: "",
          quantity: 1,
        },
      })
    );
  }

  function reserve(c: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          item: c.title,
          model: c.title,
          price: c.price,
          currency: "USD",
          mode: "reserve",
        },
      })
    );
  }

  return (
    <section className="w-full bg-[#f2efe8] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Editorial heading row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a3412]">
              Related Companions
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[#1a1917] md:text-4xl">
              More companions, priced plainly
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#55524c]">
              Every companion ships League Trainer Registry certified with a habitat kit, an elemental care guide, and insured regional delivery.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="catalog-sort" className="text-sm font-medium text-[#55524c]">
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Four companion cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <article
              key={c.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[#dcd6ca] bg-[#faf8f4]"
            >
              {/* Thumbnail frame */}
              <div className="flex h-40 items-center justify-center bg-[#e8e3d9]">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#dcd6ca] bg-[#faf8f4]">
                  <ShieldCheck className="h-7 w-7 text-[#9a3412]" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-1">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Certified
                  </Badge>
                  <Badge variant="outline">{c.tier}</Badge>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-[#55524c]">
                  {c.element} element · habitat kit included
                </p>
                <p className="mt-3 text-xl font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(c.price)}
                </p>

                <div className="mt-5 grid w-full grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(c)}
                    className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#9a3412] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(c)}
                    className="relative z-10 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#dcd6ca] bg-transparent px-3 py-2 text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    Reserve
                  </button>
                </div>
              </div>

              {/* Stretched whole-card link */}
              <Link
                href={`/products/${c.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View ${c.title}`}
              >
                <span className="sr-only">View {c.title}</span>
              </Link>
            </article>
          ))}
        </div>

        {/* CTA row */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
