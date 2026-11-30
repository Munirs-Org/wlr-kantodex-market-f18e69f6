"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, Flame, Leaf, Droplets, Sparkles, ArrowRight, type LucideIcon} from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
  blurb: string;
  icon: LucideIcon;
  tint: string;
};

const COMPANIONS: Companion[] = [
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Tier 2",
    element: "Fire",
    blurb: "Flame-tail care kit, heat-regulated habitat, and a fire-element guide.",
    icon: Flame,
    tint: "bg-[#f6e3d3]",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Tier 2",
    element: "Grass",
    blurb: "Sunlit planter habitat, growth tracking chart, and a grass-element guide.",
    icon: Leaf,
    tint: "bg-[#e2ead6]",
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Tier 2",
    element: "Water",
    blurb: "Filtered pool habitat, shell care set, and a water-element guide.",
    icon: Droplets,
    tint: "bg-[#d9e4ea]",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Tier 3",
    element: "Normal",
    blurb: "Adaptive den habitat, evolution journal, and a normal-element guide.",
    icon: Sparkles,
    tint: "bg-[#efe6d4]",
  },
];

const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type SortKey = "featured" | "price-asc" | "price-desc";

export default function WlrTemplatesProductsCatalog() {
  const [sort, setSort] = useState<SortKey>("featured");

  const cards = useMemo(() => {
    const list = [...COMPANIONS];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [sort]);

  const addToCart = (c: Companion) => {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: { slug: c.slug, title: c.title, price: c.price, currency: "USD", image: "", quantity: 1 },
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
    <section className="w-full bg-[var(--surface-alt)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
              Related Companions
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--foreground)] md:text-4xl">
              More companions, priced plainly
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Every companion ships League Trainer Registry certified with a habitat kit and elemental care guide.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="catalog-sort" className="text-sm font-medium text-[#55524c]">
              Sort
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[var(--primary)] hover:underline"
            >
              View Full Shop
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <article
                key={c.slug}
                className="relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]"
              >
                <Link
                  href={`/products/${c.slug}`}
                  aria-label={`View ${c.title}`}
                  className="after:absolute after:inset-0"
                >
                  <div className={`flex h-36 items-center justify-center ${c.tint}`}>
                    <Icon className="h-10 w-10 text-[var(--primary)]" aria-hidden="true" />
                  </div>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                    <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[#55524c]">
                      <BadgeCheck className="h-3.5 w-3.5 text-[var(--primary)]" aria-hidden="true" />
                      LTR Certified
                    </span>
                    <span className="inline-flex max-w-full items-center truncate rounded-full bg-[var(--primary)] px-2.5 py-0.5 text-xs font-semibold text-[var(--primary-foreground)]">
                      {c.tier}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--foreground)]">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#55524c]">{c.blurb}</p>
                  <p className="mt-3 text-xl font-semibold tabular-nums text-[var(--foreground)]">
                    {money(c.price)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(c)}
                      className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => reserve(c)}
                      className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
