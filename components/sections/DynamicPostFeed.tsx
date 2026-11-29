// components/sections/DynamicPostFeed.tsx
import React from "react";
import Link from "next/link";

interface DynamicFeedQuery {
  mode?: "explicit" | "contextual";
  category?: string;
  tags?: string[];
  limit?: number;
  sort?: "latest" | "featured" | "alphabetical";
  excludeSlug?: string;
}

interface PostManifestItem {
  id: string;
  title: string;
  slug: string;
  url: string;
  categorySlug?: string | null;
  categoryName?: string | null;
  tags: string[];
  excerpt?: string;
  price?: number;
  currency?: string;
  featuredImageUrl?: string | null;
  updatedAt: string;
}

interface PostManifest {
  postTypeSlug: string;
  routePrefix: string;
  includeParentSlug?: boolean;
  generatedAt: string;
  posts: PostManifestItem[];
}

function filterPostManifest(manifest: PostManifest, query: DynamicFeedQuery): PostManifestItem[] {
  if (!manifest || !Array.isArray(manifest.posts)) return [];
  let candidates = [...manifest.posts];
  if (query.excludeSlug) {
    candidates = candidates.filter((p) => p.slug !== query.excludeSlug);
  }
  const isContextual = query.mode === "contextual" || Boolean(query.excludeSlug);
  if (isContextual) {
    const targetCat = query.category ? query.category.toLowerCase().trim() : null;
    const queryTags = query.tags && query.tags.length > 0
      ? new Set(query.tags.map((t) => t.toLowerCase().trim()))
      : null;
    let matched: PostManifestItem[] = [];
    if (targetCat && queryTags) {
      matched = candidates.filter(
        (p) =>
          ((p.categorySlug && p.categorySlug.toLowerCase() === targetCat) ||
            (p.categoryName && p.categoryName.toLowerCase() === targetCat)) &&
          p.tags.some((t) => queryTags.has(t.toLowerCase().trim()))
      );
    }
    if (matched.length === 0 && targetCat) {
      matched = candidates.filter(
        (p) =>
          (p.categorySlug && p.categorySlug.toLowerCase() === targetCat) ||
          (p.categoryName && p.categoryName.toLowerCase() === targetCat)
      );
    }
    if (matched.length === 0 && queryTags) {
      matched = candidates.filter((p) => p.tags.some((t) => queryTags.has(t.toLowerCase().trim())));
    }
    if (matched.length > 0) candidates = matched;
  }
  const limit = typeof query.limit === "number" && query.limit > 0 ? query.limit : 6;
  return candidates.slice(0, limit);
}

interface DynamicPostFeedProps {
  postTypeSlug: string;
  category?: string;
  tags?: string[];
  limit?: number;
  sort?: "latest" | "featured" | "alphabetical";
  contextual?: {
    category?: string;
    tags?: string[];
    currentSlug?: string;
  };
}

export async function DynamicPostFeed({
  postTypeSlug,
  category,
  tags,
  limit = 6,
  sort = "latest",
  contextual,
}: DynamicPostFeedProps) {
  let manifest: any;
  try {
    manifest = (await import(`@/data/collections/${postTypeSlug}-manifest.json`)).default;
  } catch {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No collection manifest found for '{postTypeSlug}'.
      </div>
    );
  }

  const query: DynamicFeedQuery = {
    mode: contextual ? "contextual" : "explicit",
    category: contextual?.category ?? category,
    tags: contextual?.tags ?? tags,
    limit,
    sort,
    excludeSlug: contextual?.currentSlug,
  };

  const matchedPosts = filterPostManifest(manifest, query);

  if (matchedPosts.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-muted-foreground">
        No matching posts found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {matchedPosts.map((post) => (
        <article
          key={post.id || post.slug}
          className="group rounded-xl border border-border bg-card overflow-hidden hover:border-primary transition-colors flex flex-col"
        >
          {post.featuredImageUrl &&
            !post.featuredImageUrl.startsWith("/api/sites/") &&
            !post.featuredImageUrl.startsWith("http://localhost") &&
            !post.featuredImageUrl.startsWith("https://localhost") &&
            !post.featuredImageUrl.startsWith("http://127.0.0.1") &&
            !post.featuredImageUrl.startsWith("https://127.0.0.1") && (
            <div className="aspect-video relative overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.featuredImageUrl}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="eager"
                decoding="sync"
              />
            </div>
          )}
          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              {post.categoryName && (
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                  {post.categoryName}
                </span>
              )}
              <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
                <Link href={post.url} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-current rounded-sm">
                  {post.title}
                </Link>
              </h3>
              {typeof post.price === "number" && post.price > 0 && (
                <p className="text-base font-bold tabular-nums text-foreground">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: typeof post.currency === "string" && post.currency ? post.currency : "USD",
                  }).format(post.price)}
                </p>
              )}
              {post.excerpt && (
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {post.excerpt}
                </p>
              )}
            </div>
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {post.tags.slice(0, 3).map((tag: string) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
