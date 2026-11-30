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
  tier: string;
  price: number;
  image: string;
  alt: string;
};

const companions: Companion[] = [
  {
    slug: "pikachu-companion",
    title: "Pikachu",
    tier: "Starter",
    price: 490,
    image: "/assets/images/home__product-grid__product.png",
    alt: "Pikachu companion on clean cream studio backdrop",
  },
  {
    slug: "charmander-companion",
    title: "Charmander",
    tier: "Field",
    price: 620,
    image: "/assets/images/home__product-grid__product-2.png",
    alt: "Charmander companion on clean cream studio backdrop",
  },
  {
    slug: "bulbasaur-companion",
    title: "Bulbasaur",
    tier: "Starter",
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
    <section className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            The Companions
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Transparent tiered pricing on every companion in the roster, each
            arriving League Trainer Registry certified with its habitat kit and
            elemental care guide.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((item) => (
            <Card
              key={item.slug}
              className="relative overflow-hidden rounded-xl border border-[#e2d9c9] bg-[#faf8f4]"
            >
              <CardContent className="p-0">
                <Link
                  href={`/products/${item.slug}`}
                  aria-label={`View ${item.title}`}
                  className="after:absolute after:inset-0"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#f1ece2]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                      {item.title}
                    </h3>
                    <p className="text-xl font-semibold tabular-nums text-[#1a1917]">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="inline-flex max-w-full truncate rounded-full bg-[#1a1917] px-2.5 py-0.5 text-[11px] font-semibold text-[#faf8f4]"
                    >
                      Certified
                    </Badge>
                    <Badge
                      variant="outline"
                      className="inline-flex max-w-full truncate rounded-full border border-[#e2d9c9] bg-[#f1ece2] px-2.5 py-0.5 text-[11px] font-semibold text-[#55524c]"
                    >
                      {item.tier}
                    </Badge>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="relative z-10 px-5 pb-5">
                <div className="grid w-full grid-cols-2 gap-3">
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
                    className="whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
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
                    className="whitespace-nowrap rounded-[8px] border border-[#e2d9c9] bg-[#faf8f4] text-[#1a1917]"
                  >
                    Reserve
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            asChild
            className="rounded-[8px] bg-[var(--primary)] text-[var(--primary-foreground)]"
          >
            <Link href="/shop">Browse the full roster</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
