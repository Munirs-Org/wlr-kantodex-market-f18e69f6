"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShoppingBag, ArrowRight } from "lucide-react";

type Companion = {
  slug: string;
  title: string;
  price: number;
  element: string;
  tier: string;
  tile: string;
  glyph: string;
};

const companions: Companion[] = [
  {
    slug: "charmander",
    title: "Charmander",
    price: 620,
    element: "Fire",
    tier: "Starter Tier",
    tile: "bg-gradient-to-br from-orange-100 to-amber-200",
    glyph: "Ch",
  },
  {
    slug: "bulbasaur",
    title: "Bulbasaur",
    price: 540,
    element: "Grass",
    tier: "Starter Tier",
    tile: "bg-gradient-to-br from-emerald-100 to-green-200",
    glyph: "Bu",
  },
  {
    slug: "squirtle",
    title: "Squirtle",
    price: 560,
    element: "Water",
    tier: "Starter Tier",
    tile: "bg-gradient-to-br from-sky-100 to-blue-200",
    glyph: "Sq",
  },
  {
    slug: "eevee",
    title: "Eevee",
    price: 680,
    element: "Normal",
    tier: "Signature Tier",
    tile: "bg-gradient-to-br from-amber-100 to-orange-200",
    glyph: "Ee",
  },
];

function addToCart(item: Companion) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("wlr:cart-add", {
      detail: {
        slug: item.slug,
        title: item.title,
        price: item.price,
        currency: "USD",
        image: "",
        quantity: 1,
      },
    })
  );
}

export default function WlrTemplatesProductsCatalog() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#1a1917] md:text-4xl">
              Related Companions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#55524c]">
              Starter companions raised, certified, and habitat-ready from the
              same KantoDex Market care program as Pikachu.
            </p>
          </div>
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center gap-2 self-start rounded-[8px] bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] md:self-auto"
          >
            View Full Shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {companions.map((item) => (
            <li key={item.slug} className="relative">
              <Link
                href={`/shop#${item.slug}`}
                className="after:absolute after:inset-0 after:rounded-[12px] after:content-['']"
                aria-label={`View ${item.title}, $${item.price}`}
              >
                <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#e2d9c9] bg-white transition-shadow hover:shadow-md">
                  <div
                    className={`flex h-40 items-center justify-center ${item.tile}`}
                  >
                    <span className="font-[family-name:var(--font-display)] text-4xl font-semibold text-[#1a1917]/70">
                      {item.glyph}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="secondary"
                        className="gap-1 rounded-full bg-[#f2efe8] text-[#1a1917]"
                      >
                        <ShieldCheck className="h-3 w-3 text-[#9a3412]" aria-hidden="true" />
                        Certified
                      </Badge>
                      <Badge
                        variant="outline"
                        className="rounded-full border-[#dcd6ca] text-[#55524c]"
                      >
                        {item.tier}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#55524c]">
                        {item.element} element · LTR certified
                      </p>
                    </div>
                    <p className="mt-auto text-xl font-semibold tabular-nums text-[#1a1917]">
                      ${item.price.toLocaleString("en-US")}
                    </p>
                    <button
                      type="button"
                      onClick={() => addToCart(item)}
                      className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-[8px] border border-[#9a3412] px-4 py-2.5 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-[#9a3412] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      Add to Cart
                    </button>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
