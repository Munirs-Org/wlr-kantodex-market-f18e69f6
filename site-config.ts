/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "KantoDex Market",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Shop","href":"/shop"}] },
    cta: {"label":"Shop Pokémon","href":"/contact","action":"navigate","target":"/contact","variant":"pill"},
    topBar: {"background":"#3871b0","email":"concierge@kantodexmarket.com"},
    headerBackground: "#faf8f4",
    navAlignment: "center",
    showCart: true,
  },
  footer: {
    siteName: "KantoDex Market",
    columns: [{"title":"Navigation","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Contact","href":"/contact"},{"label":"Shop","href":"/shop"}]}],
    footerVariants: [],
    backgroundColor: "#f2efe8",
    logoImageSrc: "/assets/brand/logo.png",
    contact: {"email":"concierge@kantodexmarket.com"},
    legal: "© 2026 KantoDex Market. All rights reserved.",
  },
};
