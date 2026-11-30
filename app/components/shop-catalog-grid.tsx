"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Companion = {
  slug: string;
  title: string;
  tier: "Starter" | "Companion" | "Elite" | "Legendary";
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
    tier: "Companion",
    price: 680,
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    tier: "Elite",
    price: 1380,
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion studio portrait on warm cream backdrop",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    tier: "Legendary",
    price: 1890,
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion studio portrait on warm cream backdrop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    tier: "Legendary",
    price: 2450,
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion studio portrait on warm cream backdrop",
  },
];

const TIER_ORDER: Record<Companion["tier"], number> = {
  Starter: 0,
  Companion: 1,
  Elite: 2,
  Legendary: 3,
};

type SortKey = "featured" | "price-asc" | "price-desc" | "tier";

export default function ShopCatalogGrid() {
  const [sort, setSort] = useState<SortKey>("featured");

  const visible = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "tier")
      list.sort(
        (a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier] || a.price - b.price
      );
    return list;
  }, [sort]);

  const addToCart = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: c.slug,
          title: c.title,
          price: c.price,
          currency: "USD",
          image: c.image,
          quantity: 1,
        },
      })
    );
  };

  return (
    <section id="shop-catalog-grid" className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
              Shop Pokémon Companion
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Eight certified companions, each priced plainly with League
              Trainer Registry certification, a habitat kit, and insured
              regional delivery included.
            </p>
          </div>
          <div className="shrink-0">
            <label
              htmlFor="catalog-sort"
              className="mb-1.5 block text-sm font-medium text-[#1a1917]"
            >
              Sort companions
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full rounded-[8px] border border-[#e2d9c9] bg-white px-3 py-2 text-sm text-[#1a1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] md:w-56"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="tier">Tier: starter to legendary</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((c) => (
            <Card
              key={c.slug}
              className="group relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md"
            >
              <Link
                href={`/products/${c.slug}`}
                aria-label={`View details for ${c.title}`}
                className="after:absolute after:inset-0"
              />
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2efe8]">
                  <img
                    src={c.image}
                    alt={c.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <Badge
                    variant="secondary"
                    className="absolute left-3 top-3 border border-[#e2d9c9] bg-white/90 text-[#1a1917]"
                  >
                    {c.tier}
                  </Badge>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-[#1a1917]">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-xl font-semibold tabular-nums text-[#9a3412]">
                    ${c.price.toLocaleString("en-US")}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#55524c]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#9a3412]"
                    />
                    League Trainer Registry certified
                  </p>
                </div>
              </CardContent>
              <CardFooter className="relative z-10 grid grid-cols-2 gap-3 border-t border-[#e2d9c9] p-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => addToCart(c)}
                  className="min-w-[110px] flex-1 whitespace-nowrap rounded-[8px] border-[#e2d9c9] text-[#1a1917] hover:bg-[#f2efe8]"
                >
                  Add to Cart
                </Button>
                <Button
                  asChild
                  className="min-w-[110px] flex-1 whitespace-nowrap rounded-[8px] bg-[#9a3412] text-white hover:bg-[#7c2a0e]"
                >
                  <Link href="/contact">Reserve</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
