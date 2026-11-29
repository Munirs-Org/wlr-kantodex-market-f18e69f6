"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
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
          setCartCount(
            parsed.reduce(
              (sum: number, item: { quantity?: number }) =>
                sum + (typeof item?.quantity === "number" ? item.quantity : 1),
              0
            )
          );
        } else if (parsed && typeof parsed === "object") {
          setCartCount(Object.keys(parsed).length);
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
      className="sticky top-0 z-50 isolate border-b border-[#dcd6ca] bg-[#faf8f4]/95 backdrop-blur supports-[backdrop-filter]:bg-[#faf8f4]/85"
      style={{ transform: "translateZ(0)" }}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Brand lockup */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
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
          {NAV_ITEMS.map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="px-2 text-[#dcd6ca]">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                className="rounded-md px-2 py-1 text-[15px] font-medium text-[#1a1917] transition-colors hover:text-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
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
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1917] transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9a3412] px-1 text-[11px] font-semibold tabular-nums text-white">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] sm:inline-flex"
          >
            Shop Pokémon
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] md:hidden"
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
          className="border-t border-[#dcd6ca] bg-[#faf8f4] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-[#1a1917] transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg bg-[#9a3412] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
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
