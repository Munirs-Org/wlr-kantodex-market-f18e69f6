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

export default function SiteHeader() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const readCart = () => {
      try {
        const raw = window.localStorage.getItem("wlr_store_cart_v1");
        if (!raw) {
          setCartCount(0);
          return;
        }
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCartCount(parsed.length);
        } else if (parsed && typeof parsed === "object") {
          const total = Object.values(
            parsed as Record<string, unknown>
          ).reduce<number>((sum, value) => {
            if (typeof value === "number") return sum + value;
            if (value && typeof value === "object" && "qty" in value) {
              const qty = (value as { qty?: unknown }).qty;
              if (typeof qty === "number") return sum + qty;
            }
            return sum;
          }, 0);
          setCartCount(total);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    };

    readCart();
    window.addEventListener("wlr:cart-updated", readCart);
    window.addEventListener("storage", readCart);
    return () => {
      window.removeEventListener("wlr:cart-updated", readCart);
      window.removeEventListener("storage", readCart);
    };
  }, []);

  const openCart = () => {
    window.dispatchEvent(new CustomEvent("wlr:cart-open"));
  };

  return (
    <header
      className="sticky top-0 z-50 isolate border-b border-[#dcd6ca] bg-[#faf8f4]/95 backdrop-blur supports-[backdrop-filter]:bg-[#faf8f4]/85 [transform:translateZ(0)]"
      style={{ scrollMarginTop: "80px" }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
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
        <nav
          aria-label="Primary"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_ITEMS.map((item, index) => (
            <span key={item.href} className="flex items-center">
              {index > 0 && (
                <span aria-hidden="true" className="px-2 text-[#9a3412]">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                className="rounded-md px-1 text-[15px] font-medium text-[#1a1917] transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Right cluster: cart + CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9a3412] px-1 text-[11px] font-semibold tabular-nums text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] sm:inline-flex"
          >
            Shop Pokémon
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1a1917] transition-colors hover:bg-[#e8e3d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#dcd6ca] bg-[#faf8f4] md:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-[15px] font-medium text-[#1a1917] transition-colors hover:bg-[#e8e3d9] hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg bg-[#9a3412] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
              >
                Shop Pokémon
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}