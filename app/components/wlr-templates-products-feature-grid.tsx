import Link from "next/link";
import { BadgeCheck, HeartHandshake, PackageCheck, ScrollText } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers verifying health, lineage, and trainer readiness.",
    href: "/about",
    linkLabel: "See the certification process",
  },
  {
    icon: PackageCheck,
    title: "Habitat-ready Poké Ball kit",
    body: "Each companion arrives with a custom Poké Ball habitat kit matched to its elemental needs.",
    href: "/shop",
    linkLabel: "Browse habitat kits",
  },
  {
    icon: ScrollText,
    title: "Elemental care guides",
    body: "Clear, element-specific care guides cover feeding, training rhythms, and seasonal comfort.",
    href: "/contact",
    linkLabel: "Request a care guide",
  },
  {
    icon: HeartHandshake,
    title: "Insured regional delivery",
    body: "Companions travel in climate-controlled carriers with full insurance from our care to your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
          Highlights &amp; Benefits
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-[#55524c]">
          What comes with every companion from KantoDex Market, beyond the
          companion itself.
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(({ icon: Icon, title, body, href, linkLabel }) => (
            <article
              key={title}
              className="relative rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4] p-6 transition-colors hover:border-[#9a3412]/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1ece2] text-[#9a3412]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55524c]">{body}</p>
              <Link
                href={href}
                className="after:absolute after:inset-0 after:rounded-[10px] mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#9a3412] hover:underline"
              >
                {linkLabel}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
