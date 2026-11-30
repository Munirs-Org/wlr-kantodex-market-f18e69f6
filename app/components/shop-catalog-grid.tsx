"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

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
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    tier: "Starter Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    tier: "Starter Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    tier: "Starter Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    tier: "Elemental Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Elite Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Elite Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Legendary Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

const TIERS = ["All tiers", "Starter Tier", "Elemental Tier", "Elite Tier", "Legendary Tier"];

function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}

export default function ShopCatalogGrid() {
  const [tier, setTier] = useState("All tiers");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    let list = COMPANIONS.filter((c) => tier === "All tiers" || c.tier === tier);
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [tier, sort]);

  function addToCart(item: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: item.slug,
          title: item.title,
          price: item.price,
          currency: "USD",
          image: item.image,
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
    <section id="shop-catalog" className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
            Shop Pokémon Companion
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#55524c]">
            Eight certified companions, each priced plainly with League Trainer Registry certification, a custom Poké Ball habitat kit, and insured regional delivery included.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <label htmlFor="tier-filter" className="text-sm font-medium text-[var(--foreground)]">
            Tier
          </label>
          <select
            id="tier-filter"
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            {TIERS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <label htmlFor="sort-order" className="ml-2 text-sm font-medium text-[var(--foreground)]">
            Sort
          </label>
          <select
            id="sort-order"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <article
              key={item.slug}
              className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View details for ${item.title}`}
                className="after:absolute after:inset-0"
              />

              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface-alt)]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-5">
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <span className="inline-flex max-w-full truncate items-center rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                    {item.tier}
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-[#55524c]">League Trainer Registry certified</p>
                <p className="mt-2 text-xl font-semibold tabular-nums text-[var(--foreground)]">
                  {formatPrice(item.price)}
                </p>

                <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary text-primary-foreground px-4 py-2 text-sm font-medium transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[var(--border)] bg-background text-foreground px-4 py-2 text-sm font-medium transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-6 py-3 text-sm font-medium transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Reserve companion
          </Link>
        </div>
      </div>
    </section>
  );
}
