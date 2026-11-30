"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ShieldCheck } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  tier: string;
  price: number;
  image: string;
  alt: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    tier: "Starter",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    tier: "Starter",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    tier: "Starter",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    tier: "Starter",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    tier: "Advanced",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Advanced",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Elite",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Elite",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

const TIERS = ["All tiers", "Starter", "Advanced", "Elite"];

const fmt = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function ShopCatalogGrid() {
  const [tier, setTier] = useState("All tiers");
  const [sort, setSort] = useState("featured");

  const cards = useMemo(() => {
    let list = COMPANIONS.filter((c) => tier === "All tiers" || c.tier === tier);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [tier, sort]);

  const addToCart = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: { slug: c.slug, title: c.title, price: c.price, currency: "USD", image: c.image, quantity: 1 },
      })
    );
  };

  const reserve = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { item: c.title, model: c.title, price: c.price, currency: "USD", mode: "reserve" },
      })
    );
  };

  return (
    <section id="shop-catalog-grid" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Eight certified companions, each priced plainly with League Trainer Registry certification,
              a custom Poké Ball habitat kit, and insured regional delivery included.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="tier-filter">
              Filter by tier
            </label>
            <select
              id="tier-filter"
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <label className="sr-only" htmlFor="sort-order">
              Sort companions
            </label>
            <select
              id="sort-order"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <article
              key={c.slug}
              className="relative flex flex-col overflow-hidden rounded-xl border border-[#e2d9c9] bg-white"
            >
              <Link
                href={`/products/${c.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View ${c.title}`}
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
                  <span className="shrink-0 rounded-full border border-[#dcd6ca] bg-[#f2efe8] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                    {c.tier}
                  </span>
                </div>
                <p className="text-xl font-semibold tabular-nums text-[#1a1917]">{fmt(c.price)}</p>
                <p className="flex items-center gap-1.5 text-xs text-[#55524c]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#9a3412]" aria-hidden="true" />
                  LTR Registry certified
                </p>
                <div className="mt-auto grid grid-cols-2 gap-3 w-full pt-2">
                  <button
                    type="button"
                    onClick={() => addToCart(c)}
                    className="relative z-10 rounded-lg border border-[#dcd6ca] bg-white px-3 py-2 text-sm font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(c)}
                    className="relative z-10 rounded-lg bg-[#9a3412] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#7c2a0e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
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
