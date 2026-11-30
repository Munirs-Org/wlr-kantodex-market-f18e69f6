"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ShieldCheck, ShoppingCart } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  tier: string;
  price: number;
  image: string;
  alt: string;
  href: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
    href: "/products/pikachu-companion",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    tier: "Starter Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
    href: "/products/charmander-companion",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    tier: "Starter Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
    href: "/products/bulbasaur-companion",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    tier: "Starter Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
    href: "/products/squirtle-companion",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    tier: "Companion Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
    href: "/products/eevee-companion",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Companion Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
    href: "/products/gengar-companion",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Elite Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
    href: "/shop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Elite Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
    href: "/shop",
  },
];

const TIER_ORDER: Record<string, number> = {
  "Starter Tier": 0,
  "Companion Tier": 1,
  "Elite Tier": 2,
};

export default function ShopCatalogGrid() {
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const visible = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  function addToCart(c: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: { slug: c.slug, title: c.title, price: c.price, currency: "USD", image: c.image, quantity: 1 },
      })
    );
  }

  function reserve(c: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { item: c.title, model: c.title, price: c.price, currency: "USD", mode: "reserve" },
      })
    );
  }

  return (
    <section id="shop-catalog-grid" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Eight certified companions, each priced plainly with League Trainer Registry certification,
              a custom Poké Ball habitat kit, and insured regional delivery included.
            </p>
          </div>
          <div className="shrink-0">
            <label htmlFor="catalog-sort" className="sr-only">
              Sort companions
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-md border border-[#dcd6ca] bg-white px-4 py-2.5 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((c) => (
            <article
              key={c.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[#e2d9c9] bg-white"
            >
              <Link
                href={c.href}
                aria-label={`View details for ${c.title}`}
                className="after:absolute after:inset-0 after:z-0"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2efe8]">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[#1a1917]">
                    {c.title}
                  </h3>
                  <span className="shrink-0 rounded-full border border-[#dcd6ca] bg-[#f2efe8] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-[#55524c]">
                    {c.tier}
                  </span>
                </div>

                <p className="text-xl font-semibold tabular-nums text-[#1a1917]">
                  ${c.price.toLocaleString("en-US")}
                </p>

                <p className="flex items-center gap-1.5 text-xs text-[#55524c]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  League Trainer Registry Certified
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => addToCart(c)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-[#1a1917] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#33302b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                      Add to Cart
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(c)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[#9a3412] bg-transparent px-3 py-2 text-sm font-medium text-[#9a3412] transition-colors hover:bg-[#9a3412] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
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
