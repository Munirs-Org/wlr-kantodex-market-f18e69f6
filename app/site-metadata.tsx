// A54: build-time site metadata — derived from the site's own built content
// (never the seo_intake draft, never handoff provenance). Fields absent at
// derivation render NOTHING (honest omission, D-017).

// RUN 4f4f4376 (2026-09-30): the old emitter narrowed META with "as const", so
// an ABSENT field could not even be guarded-accessed — the first build with an
// origin shipped canonical/jsonLd but no description, and Next's typecheck died
// on "Property 'description' does not exist". The generated component's META
// carries the full optional STRUCTURE, never a literal narrowing.
interface SiteMetaShape {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: { title: string; description: string; url: string; type: string };
  twitter?: { card: string; title: string; description: string };
  jsonLd?: Record<string, unknown>;
}

const META: SiteMetaShape = {
  "title": "KantoDex Market",
  "description": "KantoDex Market — \"Transparent tiered pricing from $490 to $2,450\", \"League Trainer Registry certification with every companion\", \"Insured regional delivery on all orders\", ]; KantoDex Market Choose your companion Cert",
  "canonical": "https://wlr-kantodex-market-f18e69f6.vercel.app/",
  "openGraph": {
    "title": "KantoDex Market",
    "description": "KantoDex Market — \"Transparent tiered pricing from $490 to $2,450\", \"League Trainer Registry certification with every companion\", \"Insured regional delivery on all orders\", ]; KantoDex Market Choose your companion Cert",
    "url": "https://wlr-kantodex-market-f18e69f6.vercel.app/",
    "type": "website"
  },
  "twitter": {
    "card": "summary",
    "title": "KantoDex Market",
    "description": "KantoDex Market — \"Transparent tiered pricing from $490 to $2,450\", \"League Trainer Registry certification with every companion\", \"Insured regional delivery on all orders\", ]; KantoDex Market Choose your companion Cert"
  },
  "jsonLd": {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "KantoDex Market",
    "url": "https://wlr-kantodex-market-f18e69f6.vercel.app/",
    "description": "KantoDex Market — \"Transparent tiered pricing from $490 to $2,450\", \"League Trainer Registry certification with every companion\", \"Insured regional delivery on all orders\", ]; KantoDex Market Choose your companion Cert"
  }
};

export function SiteMetadataHead() {
  return (
    <>
      {META.canonical ? <link rel="canonical" href={META.canonical} /> : null}
      {META.description ? <meta name="description" content={META.description} /> : null}
      {META.openGraph ? (
        <>
          <meta property="og:title" content={META.openGraph.title} />
          <meta property="og:description" content={META.openGraph.description} />
          <meta property="og:url" content={META.openGraph.url} />
          <meta property="og:type" content={META.openGraph.type} />
        </>
      ) : null}
      {META.twitter ? (
        <>
          <meta name="twitter:card" content={META.twitter.card} />
          <meta name="twitter:title" content={META.twitter.title} />
          <meta name="twitter:description" content={META.twitter.description} />
        </>
      ) : null}
      {META.jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(META.jsonLd) }} /> : null}
    </>
  );
}
