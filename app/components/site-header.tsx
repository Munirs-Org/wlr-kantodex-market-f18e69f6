"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

function readCartCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem("wlr_store_cart_v1");
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.length;
    if (parsed && typeof parsed === "object") {
      return Object.values(parsed).reduce<number>((sum, v) => {
        const n = typeof v === "number" ? v : Number((v as { qty?: unknown })?.qty ?? 0);
        return sum + (Number.isFinite(n) ? n : 0);
      }, 0);
    }
    return 0;
  } catch {
    return 0;
  }
}

export default function SiteHeader() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sync = () => setCartCount(readCartCount());
    sync();
    window.addEventListener("wlr:cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("wlr:cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const openCart = () => {
    window.dispatchEvent(new CustomEvent("wlr:cart-open"));
  };

  return (
    <header
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[#dcd6ca] bg-[#faf8f4]/95 backdrop-blur"
      style={{ height: "80px" }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
        >
          <img
            src={siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="KantoDex Market logo"
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">KantoDex Market</span>
        </Link>

        {/* Center nav */}
        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item, i) => (
            <span key={item.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-[#dcd6ca]">·</span>}
              <Link
                href={item.href}
                className="rounded-md px-2 py-1 text-[15px] font-medium text-[#1a1917] transition-colors hover:text-[#9a3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Right cluster: cart + CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[#9a3412] px-1 text-[11px] font-semibold tabular-nums leading-[18px] text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf8f4] sm:inline-flex"
          >
            Shop Pokémon
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-[#dcd6ca] bg-[#faf8f4] md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a3412]"
            >
              Shop Pokémon
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
