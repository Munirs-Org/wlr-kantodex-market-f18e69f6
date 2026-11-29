"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BadgeCheck,
  Check,
  Crown,
  Leaf,
  Building2,
  Sparkles,
  BarChart3,
  Flame,
} from "lucide-react";

const tierLegend = [
  { label: "Starter", icon: Leaf, tint: "bg-green-100 text-green-800" },
  { label: "Field", icon: BarChart3, tint: "bg-amber-100 text-amber-800" },
  { label: "Urban", icon: Building2, tint: "bg-stone-200 text-stone-700" },
  { label: "Mystic", icon: Sparkles, tint: "bg-purple-100 text-purple-800" },
  { label: "Legendary", icon: Crown, tint: "bg-[#f2efe8] text-[#9a3412]" },
];

const trustPoints = [
  "League Trainer Registry certification with every companion",
  "Insured regional delivery and habitat-ready Poké Ball kits",
];

export default function ShopHero() {
  const [sortBy, setSortBy] = useState("price-asc");
  const [filterType, setFilterType] = useState("all");

  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Centered editorial headline */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Shop Pokémon Companion E Commerce Store
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[#1a1917] md:text-6xl">
            Shop KantoDex Market
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#55524c] md:text-lg">
            Eight companions, each priced plainly and certified before it
            ships. Browse the full registry, compare tiers, and reserve the
            partner that fits your journey.
          </p>
          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center rounded-md bg-[#9a3412] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Browse the registry
            </Link>
          </div>
        </div>

        {/* Asymmetric two-column band */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          {/* Left: tier legend + trust line */}
          <div className="md:col-span-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
              Tier Legend
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
              {tierLegend.map(({ label, icon: Icon, tint }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full ${tint}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-[#1a1917]">
                    {label}
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-[#1a1917]">
                  League Trainer Registry
                </span>
              </li>
            </ul>

            <ul className="mt-8 space-y-3 border-t border-[#dcd6ca] pt-6">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-[#55524c]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: functional sort/filter toolbar */}
          <div className="md:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1a1917]">
              Sort Controls
            </h2>
            <div className="mt-4 space-y-3 rounded-xl border border-[#dcd6ca] bg-[#f2efe8] p-5">
              <div>
                <label
                  htmlFor="shop-sort"
                  className="mb-1.5 block text-xs font-semibold text-[#1a1917]"
                >
                  Sort by Price (Low/High)
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] focus:border-[#9a3412] focus:outline-2 focus:outline-offset-1 focus:outline-[#9a3412]"
                >
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="shop-filter"
                  className="mb-1.5 block text-xs font-semibold text-[#1a1917]"
                >
                  Filter by Type
                </label>
                <select
                  id="shop-filter"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full rounded-md border border-[#dcd6ca] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#1a1917] focus:border-[#9a3412] focus:outline-2 focus:outline-offset-1 focus:outline-[#9a3412]"
                >
                  <option value="all">All types</option>
                  <option value="electric">Electric</option>
                  <option value="fire">Fire</option>
                  <option value="water">Water</option>
                  <option value="grass">Grass</option>
                  <option value="normal">Normal</option>
                  <option value="ghost">Ghost</option>
                  <option value="dragon">Dragon</option>
                </select>
              </div>
              <p className="flex items-center gap-2 pt-1 text-xs text-[#55524c]">
                <Flame className="h-3.5 w-3.5 text-[#9a3412]" aria-hidden="true" />
                Controls apply to the catalog below.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
