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
  const email = contact?.email;
  const phone = contact?.phone;
  const address = contact?.address;

  return (
    <footer className="w-full border-t border-[#dcd6ca] bg-[#f2efe8]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
        <Link href="/" className="inline-flex items-center justify-center">
          <img
            src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="KantoDex Market logo"
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">KantoDex Market</span>
        </Link>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-base font-medium text-[#1a1917]">
            {navLinks.map((link, i) => (
              <li key={link.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#1a1917]">·</span>}
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {(email || phone || address) && (
          <div className="space-y-1 text-sm text-[#1a1917]/80">
            {email && (
              <p>
                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-[#9a3412]"
                >
                  {email}
                </a>
              </p>
            )}
            {phone && <p>{phone}</p>}
            {address && <p>{address}</p>}
          </div>
        )}

        <p className="text-sm text-[#1a1917]/70">
          {siteConfig.footer?.legal ??
            "© 2026 KantoDex Market. All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
