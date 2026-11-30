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
      id="home-catalog-featured"
      aria-labelledby="home-catalog-featured-heading"
      className="w-full bg-[var(--surface)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="home-catalog-featured-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl"
          >
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Transparent tiered pricing on League Trainer Registry certified
            companions. No hidden fees, no haggling.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--background)]"
            >
              <Link
                href={`/products/${companion.slug}`}
                aria-label={`View details for ${companion.title}`}
                className="after:absolute after:inset-0"
              />
              <CardHeader className="pb-3">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full items-center gap-1.5 truncate border border-[var(--border)] bg-[var(--surface-alt)] text-[#55524c]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                  <span className="truncate">LTR Certified</span>
                </Badge>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                  {companion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface-alt)]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                  {formatPrice(companion.price)}
                </p>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                <button
                  type="button"
                  data-action="add-to-cart"
                  onClick={() => addToCart(companion)}
                  className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap rounded-[10px] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => reserve(companion)}
                  className="relative z-10 min-w-[110px] flex-1 whitespace-nowrap rounded-[10px] border border-[var(--border)] bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2"
                >
                  Reserve
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
