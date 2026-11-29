import Link from "next/link";
import {
  BadgeCheck,
  ShieldCheck,
  Package,
  BookOpen,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    copy: "Every companion ships with LTR certification and a verified registry entry.",
    href: "/about",
    linkLabel: "See the certification process",
  },
  {
    icon: Package,
    title: "Habitat-ready Poké Ball kit",
    copy: "Each companion arrives with a custom habitat kit sized to its element.",
    href: "/shop",
    linkLabel: "Browse habitat kits",
  },
  {
    icon: BookOpen,
    title: "Elemental care guides",
    copy: "Detailed feeding, training, and rest guidance matched to your companion's type.",
    href: "/shop",
    linkLabel: "Read the care guides",
  },
  {
    icon: ShieldCheck,
    title: "Insured regional delivery",
    copy: "Fully insured transport with careful handling from our care team to your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-[#1a1917] tracking-tight">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-3 text-base text-[#55524c] leading-relaxed">
            What arrives with every KantoDex Market companion, from registry
            certification to the day it reaches your door.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="relative rounded-[10px] border border-[#e2d9c9] bg-white p-6 transition-colors hover:border-[#9a3412]/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f2efe8] text-[#9a3412]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {benefit.copy}
                </p>
                <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#9a3412]">
                  {benefit.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </span>
                <Link
                  href={benefit.href}
                  className="after:absolute after:inset-0 after:rounded-[10px]"
                  aria-label={benefit.title}
                >
                  <span className="sr-only">{benefit.linkLabel}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
