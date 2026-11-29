import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { siteConfig } from "../../site-config";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Shop", href: "/shop" },
];

export default function SiteFooter() {
  const contact = siteConfig.footer?.contact ?? null;

  return (
    <footer className="w-full border-t border-[#dcd6ca] bg-[#f2efe8]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src={siteConfig.footer?.logoImageSrc ?? "/assets/brand/logo.png"}
                alt="KantoDex Market logo"
                width={32}
                height={32}
                loading="eager"
                decoding="sync"
                className="h-8 w-8"
              />
              <span className="font-display text-lg font-semibold text-[#1a1917]">
                {siteConfig.footer?.siteName ?? siteConfig.header?.siteName ?? "KantoDex Market"}
              </span>
            </Link>
            {contact?.email ? (
              <a
                href={`mailto:${contact.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm text-[#1a1917]/70 transition-colors hover:text-[#9a3412]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {contact.email}
              </a>
            ) : null}
          </div>

          {/* Navigation column */}
          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#1a1917]/60">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#1a1917]/80 transition-colors hover:text-[#9a3412]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact column */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#1a1917]/60">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#1a1917]/80">
              {contact?.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-[#9a3412]"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact?.phone ? <li>{contact.phone}</li> : null}
              {contact?.address ? <li>{contact.address}</li> : null}
              {contact?.hours ? <li>{contact.hours}</li> : null}
              {contact?.serviceAreas ? <li>{contact.serviceAreas}</li> : null}
              {!contact?.email && !contact?.phone && !contact?.address ? (
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-[#9a3412]"
                  >
                    Reach us via the contact form
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#dcd6ca] pt-6">
          <p className="text-center text-xs text-[#1a1917]/60">
            © 2026 KantoDex Market. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
