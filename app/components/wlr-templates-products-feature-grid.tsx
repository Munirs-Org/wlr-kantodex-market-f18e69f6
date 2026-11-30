import Link from "next/link";
import {
  BadgeCheck,
  Heart,
  Package,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Benefit = {
  icon: LucideIcon;
  title: string;
  body: string;
  href: string;
  cta: string;
};

const benefits: Benefit[] = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with official LTR certification and a verified registry record.",
    href: "/shop",
    cta: "Shop certified companions",
  },
  {
    icon: Heart,
    title: "Elemental care guides",
    body: "Tailored care instructions by element type, written for first-time and veteran trainers alike.",
    href: "/about",
    cta: "Read our care approach",
  },
  {
    icon: Package,
    title: "Custom Poké Ball habitat kits",
    body: "Each companion arrives habitat-ready with a fitted Poké Ball kit matched to its element.",
    href: "/shop",
    cta: "Browse the shop",
  },
  {
    icon: ShieldCheck,
    title: "Insured regional delivery",
    body: "Fully insured, climate-safe transport to your region with tracking from our door to yours.",
    href: "/contact",
    cta: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#55524c]">
            What comes standard with every KantoDex Market companion, from
            certification to the moment it settles into your care.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="relative rounded-[10px] border border-[#e2d9c9] bg-[#faf8f4] p-6 transition-colors hover:border-[#9a3412]/40"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f1ece2] text-[#9a3412]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#1a1917]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {benefit.body}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    href={benefit.href}
                    className="after:absolute after:inset-0 after:rounded-[10px] inline-flex items-center text-sm font-semibold text-[#9a3412] whitespace-nowrap shrink-0"
                  >
                    {benefit.cta}
                    <span aria-hidden="true" className="ml-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
