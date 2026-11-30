"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Companion = {
  slug: string;
  title: string;
  tier: string;
  price: number;
  image: string;
  alt: string;
  seal: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    tier: "Starter Tier",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    tier: "Ember Tier",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    tier: "Seed Tier",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    tier: "Tide Tier",
    price: 560,
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    tier: "Bond Tier",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Shadow Tier",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Storm Tier",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Dragon Tier",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
    seal: "League Trainer Registry certified",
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
    <section id="shop-catalog-grid" className="w-full bg-[var(--color-surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl">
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
              className="h-10 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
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
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-[var(--color-background)] transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View details for ${item.title}`}
                className="after:absolute after:inset-0 after:z-0"
              >
                <span className="sr-only">View details for {item.title}</span>
              </Link>
              <CardHeader className="pb-3">
                <div className="mb-1.5 flex min-w-0">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate rounded-full border border-[#e2d9c9] bg-[var(--color-surface-alt)] text-xs font-medium text-[#55524c]"
                  >
                    {item.tier}
                  </Badge>
                </div>
                <CardTitle className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-foreground)]">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-[#e2d9c9] bg-[var(--color-surface-alt)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tabular-nums text-[var(--color-foreground)]">
                  {formatPrice(item.price)}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#55524c]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
                  />
                  {item.seal}
                </p>
              </CardContent>
              <CardFooter className="relative z-10 flex flex-wrap gap-2 border-t border-[#e2d9c9] pt-4">
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => reserve(item)}
                  className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[var(--color-border)] bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[var(--color-surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  Reserve
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            Reserve companion
          </Link>
        </div>
      </div>
    </section>
  );
}