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
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Transparent tiered pricing on every companion in the roster, each
            arriving League Trainer Registry certified with its habitat kit and
            elemental care guide.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((companion) => (
            <Card
              key={companion.slug}
              className="relative overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-white"
            >
              <Link
                href={`/products/${companion.slug}`}
                aria-label={`View ${companion.title}`}
                className="after:absolute after:inset-0"
              />
              <CardHeader className="pb-3">
                <Badge
                  variant="secondary"
                  className="w-fit gap-1.5 rounded-full border border-[#e2d9c9] bg-[#f2efe8] px-3 py-1 text-xs font-medium text-[#9a3412]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  LTR Certified
                </Badge>
                <CardTitle className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {companion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[10px] border border-[#e2d9c9] bg-[#f2efe8]">
                  <img
                    src={companion.image}
                    alt={companion.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-2xl font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(companion.price)}
                </p>
              </CardContent>
              <CardFooter className="relative z-10 grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="default"
                  className="rounded-[8px] bg-[#9a3412] text-white hover:bg-[#7c2a0e]"
                  onClick={() => addToCart(companion)}
                >
                  Add to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-[8px] border-[#dcd6ca] bg-transparent text-[#1a1917] hover:bg-[#f2efe8]"
                  onClick={() => reserve(companion)}
                >
                  Reserve
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            variant="default"
            className="rounded-[8px] bg-[#9a3412] px-6 text-white hover:bg-[#7c2a0e]"
          >
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
