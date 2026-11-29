"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Flame, Leaf, Droplets, Heart, ArrowRight } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  tier: string;
  element: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const companions: Companion[] = [
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    tier: "Tier 2",
    element: "Fire",
    icon: Flame,
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    tier: "Tier 2",
    element: "Grass",
    icon: Leaf,
  },
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    tier: "Tier 2",
    element: "Water",
    icon: Droplets,
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    tier: "Tier 2",
    element: "Normal",
    icon: Heart,
  },
];

function formatPrice(value: number) {
  return "$" + value.toLocaleString("en-US");
}

export default function WlrTemplatesProductsCatalog() {
  function addToCart(item: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: item.slug,
          title: item.title,
          price: item.price,
          currency: "USD",
          image: "",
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
      id="related-companions"
      aria-labelledby="related-companions-heading"
      className="w-full bg-[#e8e3d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-800">
              Editorial Showcase
            </p>
            <h2
              id="related-companions-heading"
              className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-stone-900"
            >
              Related Companions
            </h2>
            <p className="mt-3 text-sm text-stone-600">
              Transparent tiered pricing across the starter roster, every companion certified and insured.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#e8e3d9]"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.slug}
                className="relative flex min-w-0 flex-col rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] p-5"
              >
                <Link
                  href={`/products/${item.slug}`}
                  aria-label={`View ${item.title}`}
                  className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] rounded-[12px]"
                >
                  <span className="sr-only">{item.title}</span>
                </Link>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-[#dcd6ca] bg-[#f2efe8]">
                    <Icon className="h-6 w-6 text-[#9a3412]" aria-hidden />
                  </div>
                  <Badge
                    variant="secondary"
                    aria-label="League Trainer Registry certified"
                    className="gap-1 bg-[#f2efe8] text-amber-800 border border-[#dcd6ca]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                    Certified
                  </Badge>
                </div>

                <h3 className="mt-4 text-lg font-semibold tracking-tight text-stone-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {item.element} element · {item.tier}
                </p>

                <div className="mt-4 flex min-w-0 items-baseline justify-between gap-2 border-t border-[#dcd6ca] pt-4">
                  <span className="text-xs font-medium uppercase tracking-[0.15em] text-stone-500">
                    Price
                  </span>
                  <span className="min-w-0 truncate text-xl font-semibold tabular-nums text-stone-900">
                    {formatPrice(item.price)}
                  </span>
                </div>

                <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 w-full">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="rounded-[8px] bg-[#9a3412] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="rounded-[8px] border border-[#9a3412] bg-transparent px-3 py-2 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-[#9a3412]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4]"
                  >
                    Reserve
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
