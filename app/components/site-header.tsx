"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShoppingBag } from "lucide-react";
import { siteConfig } from "../../site-config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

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
          setCartCount(
            Object.values(parsed as Record<string, number>).reduce(
              (sum, qty) => sum + (typeof qty === "number" ? qty : 0),
              0
            )
          );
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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">KantoDex Market</span>
        </Link>

        {/* Center nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 text-[15px] font-medium text-[#1a1917]"
        >
          {navItems.map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="px-2 text-[#dcd6ca]">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-md px-2 py-1.5 transition-colors hover:text-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                  pathname === item.href ? "text-[#9a3412]" : ""
                }`}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Right cluster: cart + CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={() => window.dispatchEvent(new CustomEvent("wlr:cart-open"))}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1917] transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9a3412] px-1 text-[11px] font-semibold leading-none text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Shop Pokémon
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1a1917] transition-colors hover:bg-[#f2efe8] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-[#dcd6ca] bg-[#faf8f4] md:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-md px-2 py-3 text-base font-medium transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412] ${
                  pathname === item.href ? "text-[#9a3412]" : "text-[#1a1917]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
            >
              Shop Pokémon
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
