import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces } from "next/font/google";
const wlrFrauncesInit = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
import { Plus_Jakarta_Sans } from "next/font/google";
const wlrPlusJakartaSansInit = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-plus_jakarta_sans" });
import "./globals.css";
import { SiteMetadataHead } from "./site-metadata";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import { analyticsBootstrapScript, bindAnalytics } from "../lib/bind-analytics";
import { GlobalQuoteModal } from "../components/quote-modal";
import { GlobalCartDrawer } from "../components/global-cart-drawer";

export const metadata: Metadata = {
  title: "KantoDex Market",
  // A54: the description is the CONTENT-DERIVED one (or absent) — the raw
  // seed brief carried handoff provenance (the C17 text) into the visible
  // meta description of every deployed page; it must never again.
  description: "KantoDex Market — \"Transparent tiered pricing from $490 to $2,450\", \"League Trainer Registry certification with every companion\", \"Insured regional delivery on all orders\", ]; KantoDex Market Choose your companion Cert",
};

// AN-2 analytics foundation + A55: the measurement id is bound at BUILD time
// from DB truth (a live, owner-accepted integrations row) or the deployment env
// — "" means honestly dormant: dataLayer + gtag shim + wlrTrack still ship and
// bind, gtag.js loads NO module and config fires NEVER. Never fabricated (D-017).
const ga4MeasurementId = "";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // A Server Component body runs on the server only, so this call is a documented
  // no-op here (bindAnalytics() never touches a window that does not exist — it
  // returns false). The browser binding is the pre-hydration bootstrap below,
  // rendered from the same registry item; AN2_FOUNDATION_PASS executes both
  // renderings and asserts they produce identical dataLayer state. A site that
  // prefers a client-side binding swaps the inline script for a "use client"
  // module calling bindAnalytics() — idempotent either way.
  bindAnalytics();

  return (
    <html lang="en" className={wlrFrauncesInit.variable + " " + wlrPlusJakartaSansInit.variable}>
      <head>
        {/* gtag.js transport — loaded ONLY when a real measurement id exists
            (the registry runtime never fabricates one). */}
        {ga4MeasurementId ? (
          <Script
            id="wlr-gtag-library"
            src={"https://www.googletagmanager.com/gtag/js?id=" + ga4MeasurementId}
            strategy="afterInteractive"
          />
        ) : null}
        {/* Pre-hydration analytics init: dataLayer + gtag() + sticky params +
            window.wlrTrack — what the registry track() shim calls. Inline and
            beforeInteractive so the very first interaction is never lost. */}
        <Script id="wlr-gtag-init" strategy="beforeInteractive">
          {analyticsBootstrapScript({ measurementId: ga4MeasurementId })}
        </Script>
      </head>
      <body>
        {/* A54: build-time metadata — canonical/OG/twitter/JSON-LD from the site's own content. */}
        <SiteMetadataHead />
        <SiteHeader />
        <GlobalQuoteModal />
        <GlobalCartDrawer />
        <main>{children}</main>
        <SiteFooter />
        {/* ANN-1 targeting agent — inert by default (three-wall gated); the
            platform console wakes it per session with a signed one-time token */}
        <Script src="/wlr-target-agent.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
