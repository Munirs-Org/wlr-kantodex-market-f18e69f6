"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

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
    alt: "Pikachu companion, $490",
  },
  {
    slug: "charmander-companion",
    title: "Charmander Companion",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion, $620",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur Companion",
    price: 540,
    image: "/assets/images/home__product-grid__product-3.png",
    alt: "Bulbasaur companion, $540",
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
      id="featured-companions"
      aria-labelledby="featured-companions-heading"
      className="bg-[#f2efe8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            The Companions
          </p>
          <h2
            id="featured-companions-heading"
            className="mt-3 font-serif text-3xl md:text-4xl tracking-tight text-stone-900"
          >
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base text-stone-600">
            Three of our most-loved companions, each listed at one transparent
            price with League Trainer Registry certification included.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative min-w-0 overflow-hidden rounded-xl border border-[#dcd6ca] bg-white transition-shadow duration-200 hover:shadow-md focus-within:ring-2 focus-within:ring-amber-800"
            >
              <Link
                href={`/products/${companion.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View ${companion.title}, ${formatPrice(companion.price)}`}
              >
                <span className="sr-only">
                  View {companion.title}, {formatPrice(companion.price)}
                </span>
              </Link>
              <CardHeader className="pb-0">
                <div className="flex items-center justify-between gap-3">
                  <Badge
                    variant="secondary"
                    className="gap-1 rounded-md bg-[#f2efe8] text-amber-800"
                    aria-label="League Trainer Registry certified"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Certified
                  </Badge>
                  <span className="font-serif text-xl tabular-nums text-stone-900">
                    {formatPrice(companion.price)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#dcd6ca] bg-[#faf8f4]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardTitle className="mt-4 font-serif text-lg text-stone-900">
                  {companion.title}
                </CardTitle>
              </CardContent>
              <CardFooter className="relative z-10 mt-2 grid w-full grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="default"
                  className="rounded-lg bg-[#9a3412] text-white hover:bg-[#7c2a0e]"
                  onClick={() => addToCart(companion)}
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-lg border-[#dcd6ca] bg-white text-stone-900 hover:bg-[#f2efe8]"
                  onClick={() => reserve(companion)}
                >
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800 focus-visible:ring-offset-2"
          >
            Browse the full roster
          </Link>
        </div>
      </div>
    </section>
  );
}
