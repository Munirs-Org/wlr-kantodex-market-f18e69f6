import Link from "next/link";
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
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12">
        <Link href="/" className="inline-flex items-center" aria-label="KantoDex Market home">
          <img
            src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="KantoDex Market logo"
            loading="eager"
            decoding="sync"
            className="h-9 sm:h-10 w-auto max-w-[200px] object-contain"
          />
          <span className="sr-only">KantoDex Market</span>
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-base font-medium text-[#1a1917]">
            {navLinks.map((link, i) => (
              <li key={link.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#1a1917]/50">·</span>}
                <Link
                  href={link.href}
                  className="rounded-sm transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {contact && (contact.email || contact.phone || contact.address) && (
          <div className="text-center text-sm text-[#1a1917]/70">
            {contact.email && (
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  {contact.email}
                </a>
              </p>
            )}
            {contact.phone && <p>{contact.phone}</p>}
            {contact.address && <p>{contact.address}</p>}
          </div>
        )}

        <p className="text-sm text-[#1a1917]/60">
          {siteConfig.footer?.legal ?? "© 2026 KantoDex Market. All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
