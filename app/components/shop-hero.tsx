"use client";

import Link from "next/link";
import { useState } from "react";

const tiers = [
  { name: "Starter", dot: "bg-emerald-700" },
  { name: "Field", dot: "bg-amber-500" },
  { name: "Urban", dot: "bg-stone-500" },
  { name: "Mystic", dot: "bg-violet-600" },
  { name: "Legendary", dot: "bg-[#9a3412]" },
];

export default function ShopHero() {
  const [sort, setSort] = useState("price-asc");
  const [type, setType] = useState("");

  return (
    <section aria-labelledby="shop-hero-heading" className="bg-[#f2efe8]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            KantoDex Market — Licensed Companion Registry
          </p>
          <h1
            id="shop-hero-heading"
            className="mt-4 font-serif text-4xl tracking-tight text-balance text-stone-900 md:text-6xl"
          >
            Shop Pokémon Companion E&nbsp;Commerce Store — Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 md:text-lg">
            Browse the full registry of certified Pokémon companions at transparent tiered
            prices — every companion ships with League Trainer Registry certification, a
            custom Poké Ball habitat kit, an elemental care guide, and insured regional
            delivery.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-8 md:mt-16 md:grid-cols-12">
          {/* Left: tier legend + trust line */}
          <div className="md:col-span-6 lg:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-700">
              Tier legend
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {tiers.map((tier) => (
                <li key={tier.name} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 rounded-full ${tier.dot}`}
                  />
                  <span className="text-sm font-medium text-stone-800">{tier.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-stone-600">
              Every listing includes League Trainer Registry certification and transparent
              pricing — no hidden licensing fees.
            </p>
          </div>

          {/* Right: sort/filter toolbar */}
          <div className="md:col-span-6 lg:col-span-7 lg:col-start-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-700">
              Sort controls
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sort-companions"
                  className="mb-1.5 block text-xs font-medium text-stone-600"
                >
                  Sort companions
                </label>
                <select
                  id="sort-companions"
                  aria-label="Sort companions"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full rounded-lg border border-[#dcd6ca] bg-white px-3 py-2.5 text-sm text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="filter-type"
                  className="mb-1.5 block text-xs font-medium text-stone-600"
                >
                  Filter by type
                </label>
                <select
                  id="filter-type"
                  aria-label="Filter companions by type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full rounded-lg border border-[#dcd6ca] bg-white px-3 py-2.5 text-sm text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                >
                  <option value="" disabled>
                    All types
                  </option>
                  <option value="electric">Electric</option>
                  <option value="fire">Fire</option>
                  <option value="water">Water</option>
                  <option value="grass">Grass</option>
                  <option value="normal">Normal</option>
                  <option value="ghost">Ghost</option>
                  <option value="dragon">Dragon</option>
                </select>
              </div>
            </div>
            <p aria-live="polite" className="mt-3 text-xs text-stone-500">
              {type
                ? `Showing ${type} companions, sorted by ${
                    sort === "price-asc"
                      ? "price, low to high"
                      : sort === "price-desc"
                        ? "price, high to low"
                        : "name, A to Z"
                  }.`
                : `Showing all companions, sorted by ${
                    sort === "price-asc"
                      ? "price, low to high"
                      : sort === "price-desc"
                        ? "price, high to low"
                        : "name, A to Z"
                  }.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
