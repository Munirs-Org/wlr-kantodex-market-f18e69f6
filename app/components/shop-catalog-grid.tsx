"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";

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
    title: "Pikachu",
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander",
    tier: "Ember Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur",
    tier: "Seed Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle",
    tier: "Tide Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
  },
  {
    slug: "eevee-companion",
    title: "Eevee",
    tier: "Bond Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar",
    tier: "Shadow Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados",
    tier: "Storm Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite",
    tier: "Dragon Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

const TIERS = ["All tiers", ...Array.from(new Set(COMPANIONS.map((c) => c.tier)))];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function ShopCatalogGrid() {
  const [tier, setTier] = useState("All tiers");

  const visible = useMemo(
    () => (tier === "All tiers" ? COMPANIONS : COMPANIONS.filter((c) => c.tier === tier)),
    [tier]
  );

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
    <section
      id="shop-catalog-grid"
      className="w-full bg-[#f2efe8] py-20 md:py-28"
      style={{ fontFamily: "'Plus Jakarta Sans', var(--font-body, sans-serif), sans-serif" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9a3412]">
              The registry
            </p>
            <h2
              className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[#1a1917] md:text-4xl"
              style={{ fontFamily: "'Fraunces', var(--font-display, serif), serif" }}
            >
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Eight certified companions, each priced plainly with League Trainer Registry
              certification, a custom Poké Ball habitat kit, and insured regional delivery.
            </p>
          </div>
          <div className="shrink-0">
            <label htmlFor="tier-filter" className="sr-only">
              Filter companions by tier
            </label>
            <select
              id="tier-filter"
              value={tier}
              onChange={(event) => setTier(event.target.value)}
              className="h-10 rounded-[8px] border border-[#e2d9c9] bg-[#faf8f4] px-3 text-sm text-[#1a1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {TIERS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <article
              key={item.slug}
              className="relative flex flex-col overflow-hidden rounded-[8px] border border-[#e2d9c9] bg-[#faf8f4] transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View details for ${item.title}`}
                className="after:absolute after:inset-0 after:z-0"
              >
                <span className="sr-only">View details for {item.title}</span>
              </Link>
              <div className="relative h-48 w-full overflow-hidden border-b border-[#e2d9c9] bg-[#f2efe8]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex max-w-full items-center truncate rounded-[6px] border border-[#e2d9c9] bg-[#f2efe8] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                    {item.tier}
                  </span>
                </div>
                <h3
                  className="text-lg font-semibold text-[#1a1917]"
                  style={{ fontFamily: "'Fraunces', var(--font-display, serif), serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-base font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(item.price)}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-[#55524c]">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#9a3412]" aria-hidden="true" />
                  League Trainer Registry certified
                </p>
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-3 p-4 pt-0">
                <button
                  type="button"
                  onClick={() => reserve(item)}
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] bg-[#9a3412] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  Reserve companion
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-[8px] border border-[#e2d9c9] bg-[#faf8f4] px-3 py-2 text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
