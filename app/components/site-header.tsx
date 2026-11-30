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
          setCartCount(parsed.length);
        } else if (parsed && typeof parsed === "object") {
          setCartCount(
            Object.values(parsed as Record<string, unknown>).reduce<number>(
              (sum, item) => {
                if (typeof item === "number") return sum + item;
                if (item && typeof item === "object" && "qty" in item) {
                  const qty = (item as { qty?: unknown }).qty;
                  return sum + (typeof qty === "number" ? qty : 0);
                }
                return sum;
              },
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
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[#dcd6ca] bg-[#faf8f4]/95 backdrop-blur supports-[backdrop-filter]:bg-[#faf8f4]/85"
      style={{ height: "80px" }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-6">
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
          className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
        >
          {navItems.map((item, i) => (
            <span key={item.href} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="mx-2 text-[#9a3412]">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-md px-2 py-1 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                  pathname === item.href
                    ? "text-[#9a3412]"
                    : "text-[#1a1917] hover:text-[#9a3412]"
                }`}
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        {/* Right cluster: cart + CTA + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={() => window.dispatchEvent(new CustomEvent("wlr:cart-open"))}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1a1917] transition-colors hover:bg-[#f2efe8] hover:text-[#9a3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[#9a3412] px-1 text-[11px] font-semibold leading-[18px] text-white tabular-nums">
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
        <div className="md:hidden border-t border-[#dcd6ca] bg-[#faf8f4]">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-6 py-4">
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`block rounded-md px-3 py-2.5 text-base font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-[#f2efe8] text-[#9a3412]"
                        : "text-[#1a1917] hover:bg-[#f2efe8]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#9a3412] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e]"
                >
                  Shop Pokémon
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
