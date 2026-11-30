import Link from "next/link";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;
  const email = contact?.email;
  const phone = contact?.phone;
  const address = contact?.address;

  return (
    <footer className="w-full border-t border-[#dcd6ca] bg-[#faf8f4]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center">
        <Link
          href="/"
          className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
        >
          <img
            src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
            alt="KantoDex Market logo"
            loading="eager"
            decoding="sync"
            className="h-9 w-auto max-w-[200px] object-contain sm:h-10"
          />
          <span className="sr-only">KantoDex Market</span>
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-[15px] font-medium text-[#1a1917]">
            {navLinks.map((link, index) => (
              <li key={link.href} className="flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-[#dcd6ca]">
                    ·
                  </span>
                )}
                <Link
                  href={link.href}
                  className="rounded-sm transition-colors hover:text-[#9a3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a3412]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {(email || phone || address) && (
          <div className="text-sm text-[#57534e]">
            {email && (
              <a
                href={`mailto:${email}`}
                className="transition-colors hover:text-[#9a3412]"
              >
                {email}
              </a>
            )}
            {phone && <span className="ml-3">{phone}</span>}
            {address && <span className="ml-3">{address}</span>}
          </div>
        )}

        <p className="text-sm text-[#57534e]">
          {siteConfig.footer?.legal ??
            "© 2026 KantoDex Market. All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
