"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

type Companion = {
  slug: string;
  name: string;
  tier: "Starter" | "Field" | "Mystic" | "Urban" | "Legendary";
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
};

const COMPANIONS: Companion[] = [
  { slug: "pikachu-companion", name: "Pikachu Companion", tier: "Starter", price: 490, priceLabel: "$490", image: "/assets/images/home__product-grid__product.png", alt: "Pikachu, Starter tier companion, $490" },
  { slug: "charmander-companion", name: "Charmander Companion", tier: "Starter", price: 620, priceLabel: "$620", image: "/assets/images/home__product-grid__product-2.png", alt: "Charmander, Starter tier companion, $620" },
  { slug: "bulbasaur-companion", name: "Bulbasaur Companion", tier: "Starter", price: 540, priceLabel: "$540", image: "/assets/images/home__product-grid__product-3.png", alt: "Bulbasaur, Starter tier companion, $540" },
  { slug: "squirtle-companion", name: "Squirtle Companion", tier: "Starter", price: 560, priceLabel: "$560", image: "/assets/images/home__product-grid-2__product.png", alt: "Squirtle, Starter tier companion, $560" },
  { slug: "eevee-companion", name: "Eevee Companion", tier: "Field", price: 680, priceLabel: "$680", image: "/assets/images/home__product-grid-2__product-2.png", alt: "Eevee, Field tier companion, $680" },
  { slug: "gengar-companion", name: "Gengar Companion", tier: "Mystic", price: 1380, priceLabel: "$1,380", image: "/assets/images/home__product-grid-2__product-3.png", alt: "Gengar, Mystic tier companion, $1,380" },
  { slug: "gyarados-companion", name: "Gyarados Companion", tier: "Urban", price: 1890, priceLabel: "$1,890", image: "/assets/images/home__product-grid-2__product-4.png", alt: "Gyarados, Urban tier companion, $1,890" },
  { slug: "dragonite-companion", name: "Dragonite Companion", tier: "Legendary", price: 2450, priceLabel: "$2,450", image: "/assets/images/home__product-grid-2__product-5.png", alt: "Dragonite, Legendary tier companion, $2,450" },
];

const TIERS = ["All tiers", "Starter", "Field", "Mystic", "Urban", "Legendary"] as const;

export default function ShopCatalogGrid() {
  const [tier, setTier] = useState<(typeof TIERS)[number]>("All tiers");
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const visible = useMemo(() => {
    const filtered = tier === "All tiers" ? COMPANIONS : COMPANIONS.filter((c) => c.tier === tier);
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [tier, sort]);

  return (
    <section id="companion-catalog" className="py-20 md:py-28" style={{ backgroundColor: "#f2efe8" }}>
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">The full registry</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl text-stone-900">Shop Pokémon Companion</h2>
        <p className="mt-3 max-w-xl text-sm text-stone-600">
          Eight companions, eight transparent prices, one certification standard. Every listing carries a League Trainer Registry seal before it ships.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="tier-filter" className="text-xs font-semibold uppercase tracking-[0.15em] text-stone-500">
              Tier
            </label>
            <select
              id="tier-filter"
              value={tier}
              onChange={(e) => setTier(e.target.value as (typeof TIERS)[number])}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="catalog-sort" className="text-xs font-semibold uppercase tracking-[0.15em] text-stone-500">
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <p aria-live="polite" className="mt-4 text-sm text-stone-600">
          Showing {visible.length} of {COMPANIONS.length} companions
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {visible.map((c) => (
            <Card
              key={c.slug}
              className="group relative min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-shadow duration-200 hover:border-amber-700/40 hover:shadow-md"
            >
              <Link
                href={`/products/${c.slug}`}
                aria-label={`View ${c.name}`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">View {c.name}</span>
              </Link>
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#e8e3d9]">
                <img
                  src={c.image}
                  alt={c.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
              <CardHeader className="min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="min-w-0 font-serif text-lg text-stone-900">{c.name}</CardTitle>
                  <Badge variant="secondary" className="shrink-0">
                    {c.tier}
                  </Badge>
                </div>
                <p className="mt-1 text-sm tabular-nums text-stone-900">{c.priceLabel}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-stone-600">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-800" aria-hidden="true" />
                  LTR certified · Registry no. on request
                </p>
              </CardHeader>
              <CardContent className="min-w-0" />
              <CardFooter className="relative z-10 grid grid-cols-2 gap-3 w-full">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("wlr:cart-add", {
                        detail: { slug: c.slug, title: c.name, price: c.price, currency: "USD", image: c.image, quantity: 1 },
                      })
                    )
                  }
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  className="w-full"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("wlr:open-quote", {
                        detail: { item: c.name, model: c.name, price: c.price, currency: "USD", mode: "reserve" },
                      })
                    )
                  }
                >
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            Reserve companion
          </Link>
        </div>
      </div>
    </section>
  );
}
