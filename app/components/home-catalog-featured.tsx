"use client";

import Link from "next/link";
import { BadgeCheck } from "lucide-react";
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
  price: number;
  image: string;
  alt: string;
};

const companions: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu Companion",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion on clean cream studio backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion on clean cream studio backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion on clean cream studio backdrop",
  },
];

function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}

export default function HomeCatalogFeatured() {
  function addToCart(companion: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:cart-add", {
        detail: {
          slug: companion.slug,
          title: companion.title,
          price: companion.price,
          currency: "USD",
          image: companion.image,
          quantity: 1,
        },
      })
    );
  }

  function reserve(companion: Companion) {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: {
          item: companion.title,
          model: companion.title,
          price: companion.price,
          currency: "USD",
          mode: "reserve",
        },
      })
    );
  }

  return (
    <section
      id="catalog"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="catalog-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="catalog-heading"
            className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917] text-balance"
          >
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#55524c]">
            Transparent tiered pricing on certified companions, with habitat
            kits and care guides included. No hidden fees, ever.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-[#f2efe8] transition-shadow duration-200 hover:shadow-md"
            >
              <Link
                href={`/products/${companion.slug}`}
                aria-label={`View details for ${companion.title}`}
                className="after:absolute after:inset-0 after:z-0"
              />

              <CardHeader className="p-0">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8e3d9]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-[#e2d9c9] bg-[#faf8f4]/95 px-3 py-1 text-xs font-semibold text-[#9a3412]">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    LTR Certified
                  </span>
                </div>
              </CardHeader>

              <CardContent className="px-5 pt-4">
                <CardTitle className="font-display text-xl font-semibold text-[#1a1917]">
                  {companion.title}
                </CardTitle>
                <p className="mt-1 text-sm text-[#55524c]">
                  Certified companion with habitat kit
                </p>
                <p className="mt-3 font-display text-2xl font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(companion.price)}
                </p>
              </CardContent>

              <CardFooter className="px-5 pb-5 pt-4">
                <div className="relative z-10 grid w-full grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => addToCart(companion)}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-[8px] bg-[#9a3412] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(companion)}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-[8px] border border-[#9a3412] bg-transparent px-4 py-2.5 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-[#9a3412]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Reserve
                  </button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the full roster
          </Link>
        </div>
      </div>
    </section>
  );
}
