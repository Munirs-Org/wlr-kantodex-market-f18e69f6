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

  return (
    <section className="w-full bg-[var(--color-surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-foreground)] md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Transparent tiered pricing on every certified companion, with
            League Trainer Registry certification, habitat kits, and insured
            regional delivery included.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <Link
                href={`/products/${companion.slug}`}
                aria-label={`View details for ${companion.title}`}
                className="after:absolute after:inset-0"
              />
              <CardContent className="p-4 pb-0">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface-alt)]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
              <CardHeader className="px-5 pt-4">
                <div className="mb-1.5 flex flex-wrap min-w-0 gap-2">
                  <Badge
                    variant="secondary"
                    className="inline-flex max-w-full truncate rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[11px] font-medium uppercase tracking-wide text-[#55524c]"
                  >
                    LTR Certified
                  </Badge>
                </div>
                <CardTitle className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-foreground)]">
                  {companion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <p className="text-xl font-semibold tabular-nums text-[var(--color-primary)]">
                  {formatPrice(companion.price)}
                </p>
              </CardContent>
              <CardFooter className="relative z-10 px-5 pb-5">
                <div className="flex w-full flex-wrap gap-2">
                  <Button
                    type="button"
                    onClick={() => addToCart(companion)}
                    className="min-w-[110px] flex-1 whitespace-nowrap rounded-[8px] bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Add to Cart
                  </Button>
                  <Button
                    type="button"
                    asChild
                    variant="outline"
                    className="min-w-[110px] flex-1 whitespace-nowrap rounded-[8px] border border-primary bg-background text-primary hover:bg-primary/5"
                  >
                    <Link href="/contact">Reserve</Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            className="rounded-[8px] bg-primary px-6 text-primary-foreground hover:bg-primary/90"
          >
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
