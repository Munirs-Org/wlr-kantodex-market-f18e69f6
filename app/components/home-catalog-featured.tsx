"use client";

import Link from "next/link";
import { BadgeCheck } from "lucide-react";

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

  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
            Every companion, priced plainly
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Transparent tiered pricing on certified companions, with League
            Trainer Registry certification and insured regional delivery
            included in every listing.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {companions.map((item) => (
            <article
              key={item.slug}
              className="relative overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-white"
            >
              <Link
                href={`/products/${item.slug}`}
                className="after:absolute after:inset-0"
                aria-label={`View ${item.title}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f2efe8]">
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2d9c9] bg-[#f2efe8] px-3 py-1 text-xs font-medium text-[#9a3412]">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  LTR Certified
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#1a1917]">
                  {item.title}
                </h3>
                <p className="mt-1 text-lg font-semibold tabular-nums text-[#1a1917]">
                  {formatPrice(item.price)}
                </p>

                <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-[8px] bg-[#9a3412] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Add to Cart
                  </button>
                  <Link
                    href="/contact"
                    className="flex-1 min-w-[110px] whitespace-nowrap shrink-0 rounded-[8px] border border-[#dcd6ca] bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                  >
                    Reserve
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-[8px] border border-[#dcd6ca] bg-white px-6 py-3 text-sm font-semibold text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the full roster
          </Link>
        </div>
      </div>
    </section>
  );
}
