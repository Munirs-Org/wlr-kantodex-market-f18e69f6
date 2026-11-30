"use client";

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
    <section className="bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Transparent tiered pricing on three of our most requested starters.
            Each one ships League Trainer Registry certified, habitat ready, and
            insured door to door.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-sm"
            >
              <Link
                href={`/products/${item.slug}`}
                aria-label={`View ${item.title}`}
                className="after:absolute after:inset-0"
              />
              <CardHeader>
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full truncate"
                >
                  LTR Certified
                </Badge>
                <CardTitle className="font-display text-xl font-semibold text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 font-display text-2xl font-semibold tabular-nums text-foreground">
                  {formatPrice(item.price)}
                </p>
              </CardContent>
              <CardFooter>
                <div className="flex w-full flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => reserve(item)}
                    className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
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
            className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the full roster
          </Link>
        </div>
      </div>
    </section>
  );
}
