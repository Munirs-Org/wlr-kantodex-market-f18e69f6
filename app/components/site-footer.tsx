import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact;

  return (
    <footer className="w-full border-t border-[#dcd6ca] bg-[#f2efe8]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/assets/brand/logo.png"
            alt="KantoDex Market logo"
            width={40}
            height={40}
            loading="eager"
            decoding="sync"
            className="h-10 w-10"
          />
          <span className="font-display text-2xl font-semibold text-[#1a1917]">
            {siteConfig.footer?.siteName ?? siteConfig.header?.siteName ?? "KantoDex Market"}
          </span>
        </Link>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-base font-medium text-[#1a1917]">
            {navLinks.map((link, i) => (
              <li key={link.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#9a3412]">·</span>}
                <Link
                  href={link.href}
                  className="rounded-sm px-1 py-1 transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9a3412]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {contact && (
          <div className="space-y-1 text-sm text-[#1a1917]/80">
            {contact.email && (
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9a3412]"
                >
                  {contact.email}
                </a>
              </p>
            )}
            {contact.phone && <p>{contact.phone}</p>}
            {contact.address && <p>{contact.address}</p>}
          </div>
        )}

        <p className="text-sm text-[#1a1917]/70">
          {siteConfig.footer?.legal ?? "© 2026 KantoDex Market. All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
