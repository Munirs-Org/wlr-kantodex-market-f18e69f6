"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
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
  return (
    <section className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Transparent tiered pricing on every companion in the roster, each
            arriving League Trainer Registry certified with its habitat kit and
            elemental care guide.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-border bg-background"
            >
              <CardHeader className="pb-3">
                <Badge
                  variant="secondary"
                  className="mb-1.5 inline-flex max-w-full w-fit truncate"
                >
                  LTR Certified
                </Badge>
                <Link
                  href={`/products/${item.slug}`}
                  className="after:absolute after:inset-0"
                >
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                </Link>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-2xl font-semibold tabular-nums text-foreground">
                  {formatPrice(item.price)}
                </p>
              </CardContent>
              <CardFooter className="relative z-10">
                <div className="flex w-full flex-wrap gap-2">
                  <button
                    type="button"
                    data-action="add-to-cart"
                    aria-label={`Add ${item.title} to cart`}
                    onClick={() => {
                      const detail = {
                        slug: item.slug,
                        title: item.title,
                        price: item.price,
                        currency: "USD",
                        image: item.image,
                        quantity: 1,
                      };
                      window.dispatchEvent(new CustomEvent("wlr:cart-add", { detail }));
                    }}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    Add to Cart
                  </button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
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
                      )
                    }
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 border border-border bg-background text-foreground"
                  >
                    Reserve
                  </Button>
                </div>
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
