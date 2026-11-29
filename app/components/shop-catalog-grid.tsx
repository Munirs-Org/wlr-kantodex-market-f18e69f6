"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">The full registry</p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl text-[#1a1917]">Shop Pokémon Companion</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#55524c]">
          Eight companions, eight transparent prices, one certification standard. Every listing carries a League Trainer Registry seal before it ships.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="tier-filter" className="text-xs font-semibold uppercase tracking-[0.15em] text-[#55524c]">
              Tier
            </label>
            <select
              id="tier-filter"
              value={tier}
              onChange={(e) => setTier(e.target.value as (typeof TIERS)[number])}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="catalog-sort" className="text-xs font-semibold uppercase tracking-[0.15em] text-[#55524c]">
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="rounded-md border border-[#dcd6ca] bg-white px-3 py-2 text-sm text-[#1a1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <p aria-live="polite" className="mt-4 text-sm text-[#55524c]">
          Showing {visible.length} of {COMPANIONS.length} companions
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {visible.map((c) => (
            <Card
              key={c.slug}
              className="group relative min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href={`/products/${c.slug}`}
                aria-label={`View ${c.name}`}
                className="after:absolute after:inset-0"
              >
                <span className="sr-only">View {c.name}</span>
                <div
                  className="w-full overflow-hidden bg-[#f2efe8]"
                  style={{ aspectRatio: "4 / 3" }}
                >
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Link>
              <CardContent className="relative z-10 space-y-2 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="break-words text-base font-semibold leading-snug text-[#1a1917]">
                    {c.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-[#f2efe8] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                    {c.tier}
                  </span>
                </div>
                <p className="text-base font-semibold tabular-nums text-[#1a1917]">
                  {c.priceLabel}
                </p>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#55524c]">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#9a3412]" />
                  <span>LTR certified · Registry no. on request</span>
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button
                    type="button"
                    size="sm"
                    className="flex-1 rounded-lg bg-[#9a3412] text-xs font-semibold text-white hover:bg-[#7c2a0e]"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("wlr:cart-add", {
                          detail: { slug: c.slug, name: c.name, price: c.price },
                        })
                      )
                    }
                  >
                    Add to Cart
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="flex-1 rounded-lg border border-[#dcd6ca] bg-white text-xs font-semibold text-[#1a1917] hover:bg-[#f2efe8]"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("wlr:open-quote", {
                          detail: { slug: c.slug, name: c.name },
                        })
                      )
                    }
                  >
                    Reserve
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Button
            type="button"
            className="rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white hover:bg-[#7c2a0e]"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("wlr:open-quote", {
                  detail: { slug: visible[0]?.slug, name: visible[0]?.name },
                })
              )
            }
          >
            Reserve companion
          </Button>
        </div>
      </div>
    </section>
  );
}
