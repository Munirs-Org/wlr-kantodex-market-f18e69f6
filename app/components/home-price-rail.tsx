"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type RailItem = {
  slug: string;
  title: string;
  price: number;
  priceLabel: string;
  image: string;
  alt: string;
  href: string;
};

const items: RailItem[] = [
  {
    slug: "squirtle-companion",
    title: "Squirtle Companion",
    price: 560,
    priceLabel: "$560",
    image: "/assets/images/home__product-grid-2__product.png",
    alt: "Squirtle companion thumbnail on cream backdrop",
    href: "/products/squirtle-companion",
  },
  {
    slug: "eevee-companion",
    title: "Eevee Companion",
    price: 680,
    priceLabel: "$680",
    image: "/assets/images/home__product-grid-2__product-2.png",
    alt: "Eevee companion thumbnail on cream backdrop",
    href: "/products/eevee-companion",
  },
  {
    slug: "gengar-companion",
    title: "Gengar Companion",
    price: 1380,
    priceLabel: "$1,380",
    image: "/assets/images/home__product-grid-2__product-3.png",
    alt: "Gengar companion thumbnail on cream backdrop",
    href: "/products/gengar-companion",
  },
  {
    slug: "gyarados-companion",
    title: "Gyarados Companion",
    price: 1890,
    priceLabel: "$1,890",
    image: "/assets/images/home__product-grid-2__product-4.png",
    alt: "Gyarados companion thumbnail on cream backdrop",
    href: "/shop",
  },
  {
    slug: "dragonite-companion",
    title: "Dragonite Companion",
    price: 2450,
    priceLabel: "$2,450",
    image: "/assets/images/home__product-grid-2__product-5.png",
    alt: "Dragonite companion thumbnail on cream backdrop",
    href: "/shop",
  },
];

function addToCart(item: RailItem) {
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

export default function HomePriceRail() {
  return (
    <section className="w-full bg-[var(--color-surface)] py-10 md:py-14">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-3xl">
              Squirtle to Dragonite
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#55524c] md:text-base">
              The rest of the roster, priced plainly. Every companion ships
              League Trainer Registry certified with its habitat kit.
            </p>
          </div>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-2 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-surface-alt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            View all companions
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <CardContent className="p-0">
                <Link
                  href={item.href}
                  aria-label={`View ${item.title}`}
                  className="after:absolute after:inset-0"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[var(--color-surface-alt)]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <div className="p-4">
                  <h3 className="truncate text-sm font-semibold text-[var(--color-foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium tabular-nums text-[var(--color-primary)]">
                    {item.priceLabel}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="grid grid-cols-2 gap-3 p-4 pt-0">
                <button
                  type="button"
                  onClick={() => addToCart(item)}
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary text-primary-foreground px-3 py-2 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  Add to Cart
                </button>
                <Link
                  href="/contact"
                  className="relative z-10 flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md border border-[var(--color-border)] bg-background text-foreground px-3 py-2 text-center text-xs font-semibold transition-colors hover:bg-[var(--color-surface-alt)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  Reserve
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}