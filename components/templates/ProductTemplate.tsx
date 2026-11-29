// components/templates/ProductTemplate.tsx
// Master layout component for Product items populated via Product Reducer.
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export interface ProductData {
  id?: string;
  title: string;
  slug: string;
  category?: string | null;
  tags?: string[];
  featuredImageUrl?: string | null;
  content?: {
    sku?: string;
    price?: number;
    currency?: string;
    compareAtPrice?: number | null;
    description?: string;
    specifications?: Record<string, string | number>;
    variants?: Array<{ title: string; sku: string; price: number; inventory?: number }>;
    inventory?: number;
    images?: string[];
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export function ProductTemplate({ data }: { data: ProductData }) {
  const content = data.content || {};
  const price = typeof content.price === "number" ? content.price : 0;
  const currency = content.currency || "USD";
  const formattedPrice = new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price);
  const formattedComparePrice = content.compareAtPrice
    ? new Intl.NumberFormat("en-US", { style: "currency", currency }).format(content.compareAtPrice)
    : null;

  return (
    <div className="flex-1 min-h-screen bg-background text-foreground">
      {/* Product Hero Section */}
      <section className="py-16 px-6 sm:px-12 border-b border-border">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="w-full aspect-square rounded-2xl overflow-hidden border border-border bg-muted/40 shadow-sm relative">
              {data.featuredImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={data.featuredImageUrl}
                  alt={data.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                  No Image Available
                </div>
              )}
            </div>
          </div>

          {/* Product Purchase & Details */}
          <div className="space-y-6">
            <div className="space-y-2">
              {data.category && (
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary">
                  {data.category}
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                {data.title}
              </h1>
              {content.sku && (
                <p className="text-xs font-mono text-muted-foreground">SKU: {content.sku}</p>
              )}
            </div>

            {/* Price block */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-foreground">{formattedPrice}</span>
              {formattedComparePrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formattedComparePrice}
                </span>
              )}
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {(content.inventory ?? 1) > 0 ? "In Stock" : "Backorder"}
              </span>
            </div>

            {/* Description */}
            {content.description ? (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {content.description}
              </p>
            ) : null}

            {/* Action buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                className="flex-1 inline-flex items-center justify-center rounded-lg text-sm font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 shadow-md"
              >
                Add to Cart
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors border border-border bg-card hover:bg-muted text-foreground h-12 px-6"
              >
                Request Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      {content.specifications && Object.keys(content.specifications).length > 0 && (
        <section className="py-16 px-6 sm:px-12 bg-muted/20 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Technical Specifications</h2>
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              <dl className="divide-y divide-border">
                {Object.entries(content.specifications).map(([key, value]) => (
                  <div key={key} className="px-6 py-4 grid grid-cols-3 gap-4 text-xs sm:text-sm">
                    <dt className="font-semibold text-foreground">{key}</dt>
                    <dd className="col-span-2 text-muted-foreground">{String(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* Related Products Feed */}
      <section className="py-16 px-6 sm:px-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-2xl font-bold tracking-tight">Related Products</h2>
          <DynamicPostFeed
            postTypeSlug="products"
            contextual={{
              category: data.category ?? undefined,
              tags: data.tags ?? [],
              currentSlug: data.slug,
            }}
            limit={3}
          />
        </div>
      </section>
    </div>
  );
}
