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
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            KantoDex Market — Licensed Companion Registry
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl tracking-tight text-stone-900 text-balance">
            Shop Pokémon Companion E Commerce Store — Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 text-base md:text-lg text-stone-600 leading-relaxed max-w-2xl">
            Browse the full registry of certified Pokémon companions at transparent tiered
            prices — every companion ships with League Trainer Registry certification, a
            custom Poké Ball habitat kit, an elemental care guide, and insured regional
            delivery.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-12 md:gap-8">
          {/* Left: tier legend + trust line */}
          <div className="md:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-stone-700">
              Tier Legend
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
              Every listing includes League Trainer Registry certification, and pricing is
              transparent — no hidden licensing fees.
            </p>
          </div>

          {/* Right: functional sort/filter toolbar */}
          <div className="md:col-span-7">
            <div className="rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-5 md:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-stone-700">
                Sort &amp; Filter
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sort-companions"
                    className="mb-1.5 block text-xs font-medium text-stone-700"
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
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="name-asc">Name: A to Z</option>
                    <option value="name-desc">Name: Z to A</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="filter-type"
                    className="mb-1.5 block text-xs font-medium text-stone-700"
                  >
                    Filter by type
                  </label>
                  <select
                    id="filter-type"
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
              <p aria-live="polite" className="mt-4 text-xs text-stone-600">
                {type
                  ? `Showing companions filtered by ${type}, ordered by ${sort.replace("-", " ")}.`
                  : `Showing all companions, ordered by ${sort.replace("-", " ")}.`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
