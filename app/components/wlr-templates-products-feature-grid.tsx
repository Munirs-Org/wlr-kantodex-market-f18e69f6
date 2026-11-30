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
  linkLabel: string;
};

const benefits: Benefit[] = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers, so you can register your new partner with confidence.",
    href: "/shop",
    linkLabel: "Browse certified companions",
  },
  {
    icon: Heart,
    title: "Elemental care guides included",
    body: "Each order arrives with a care guide matched to your companion's element, from fire to water to grass.",
    href: "/shop",
    linkLabel: "See care guides",
  },
  {
    icon: Package,
    title: "Custom Poké Ball habitat kits",
    body: "Habitat kits are assembled for each species, giving your companion a comfortable home from day one.",
    href: "/shop",
    linkLabel: "Explore habitat kits",
  },
  {
    icon: ShieldCheck,
    title: "Insured regional delivery",
    body: "Every companion travels fully insured with careful handling, arriving healthy and ready to settle in.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            What arrives with every companion from KantoDex Market, from
            certification papers to insured delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="relative overflow-hidden rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/40"
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {benefit.linkLabel}
                  <span aria-hidden="true">&rarr;</span>
                </span>
                <Link
                  href={benefit.href}
                  className="after:absolute after:inset-0"
                  aria-label={benefit.linkLabel}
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
