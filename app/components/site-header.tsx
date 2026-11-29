"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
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
  const siteName = siteConfig.header?.siteName ?? "KantoDex Market";
  const logoSrc = siteConfig.header?.logoImageSrc ?? "/assets/brand/logo.png";

  return (
    <header
      className="sticky top-0 z-50 isolate [transform:translateZ(0)] w-full border-b border-[#dcd6ca] bg-[#faf8f4]/95 backdrop-blur"
      style={{ height: "80px" }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
          aria-label={`${siteName} home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt={`${siteName} logo`}
            width={36}
            height={36}
            loading="eager"
            decoding="sync"
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-[#1a1917]">
            {siteName}
          </span>
        </Link>

        {/* Center nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-2 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          {navItems.map((item, i) => (
            <span key={item.href} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-[#dcd6ca]">
                  ·
                </span>
              )}
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-md px-2 py-1.5 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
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

        {/* Right cluster: CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-[#9a3412] px-5 py-2.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] md:inline-flex"
          >
            Shop Pokémon
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#1a1917] transition-colors hover:bg-[#f2efe8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-[#dcd6ca] bg-[#faf8f4] shadow-sm md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`rounded-md px-2 py-3 text-base font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412] ${
                  pathname === item.href
                    ? "text-[#9a3412]"
                    : "text-[#1a1917] hover:text-[#9a3412]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-5 py-3 text-base font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
            >
              Shop Pokémon
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
