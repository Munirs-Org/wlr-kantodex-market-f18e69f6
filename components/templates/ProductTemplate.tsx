// components/templates/ProductTemplate.tsx
// Master layout component for Product items populated via Product Reducer.
import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { ProductPurchaseActions } from "@/components/templates/ProductPurchaseActions";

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
    hero?: { headline?: string; subheadline?: string };
    features?: Array<{ title: string; description: string }>;
    faqs?: Array<{ question: string; answer: string }>;
    specifications?: Record<string, string | number>;
    variants?: Array<{ title: string; sku: string; price: number; inventory?: number }>;
    inventory?: number;
    images?: string[];
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export function ProductTemplate({ data }: { data: ProductData }) {
  const cleanDash = (s: unknown) => String(s ?? "").replace(/s*—s*/g, ", ");
  const content = data.content || {};
  const price = typeof content.price === "number" && Number.isFinite(content.price) ? content.price : 0;
  const currency = content.currency || "USD";
  const formattedPrice =
    price > 0
      ? new Intl.NumberFormat("en-US", { style: "currency", currency }).format(price)
      : "Contact for Pricing";
  const formattedComparePrice =
    typeof content.compareAtPrice === "number" && content.compareAtPrice > price
      ? new Intl.NumberFormat("en-US", { style: "currency", currency }).format(content.compareAtPrice)
      : null;
  const rawDescriptionText =
    (typeof content.description === "string" && content.description.trim()) ||
    (typeof content.hero?.subheadline === "string" && content.hero.subheadline.trim()) ||
    "";
  const descriptionText = rawDescriptionText ? cleanDash(rawDescriptionText) : "";
  const features = Array.isArray(content.features) ? content.features : [];
  const faqs = Array.isArray(content.faqs) ? content.faqs : [];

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
                  loading="eager"
                  decoding="sync"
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
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground text-balance">
                {data.title}
              </h1>
              {content.sku && (
                <p className="text-xs font-mono text-muted-foreground">SKU: {content.sku}</p>
              )}
            </div>

            {/* Price block */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold tabular-nums text-foreground">{formattedPrice}</span>
              {formattedComparePrice && (
                <span className="text-lg tabular-nums text-muted-foreground line-through">
                  {formattedComparePrice}
                </span>
              )}
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                {(content.inventory ?? 1) > 0 ? "In Stock" : "Backorder"}
              </span>
            </div>

            {/* Description */}
            {descriptionText ? (
              <p className="text-base text-muted-foreground leading-relaxed">
                {descriptionText}
              </p>
            ) : null}

            {/* Interactive Purchase & Add to Cart Actions */}
            <ProductPurchaseActions
              slug={data.slug}
              title={data.title}
              price={price}
              currency={currency}
              image={data.featuredImageUrl ?? null}
              inStock={(content.inventory ?? 1) > 0}
              addToCartLabel="Add to Cart"
            />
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
                    <dt className="font-semibold text-foreground">{cleanDash(key)}</dt>
                    <dd className="col-span-2 text-muted-foreground">{cleanDash(value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* Product Highlights */}
      {features.length > 0 && (
        <section className="py-16 px-6 sm:px-12 border-b border-border">
          <div className="max-w-5xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold tracking-tight">What&apos;s Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feat, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-card p-6 space-y-2">
                  <h3 className="font-semibold text-base text-foreground">{cleanDash(feat.title)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cleanDash(feat.description)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-16 px-6 sm:px-12 bg-muted/20 border-b border-border">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-card p-6 space-y-2">
                  <h3 className="font-semibold text-base text-foreground">{cleanDash(faq.question)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cleanDash(faq.answer)}</p>
                </div>
              ))}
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
