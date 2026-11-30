import Link from "next/link";
import {
  BadgeCheck,
  Package,
  BookOpen,
  Truck,
} from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers, so you can register and train with full confidence.",
    href: "/shop",
    linkLabel: "Browse certified companions",
  },
  {
    icon: Package,
    title: "Custom Poké Ball habitat kits",
    body: "Each companion arrives with a habitat kit matched to its element, sized for a healthy start at home.",
    href: "/shop",
    linkLabel: "See habitat kits",
  },
  {
    icon: BookOpen,
    title: "Elemental care guides",
    body: "Clear, element-specific care guides cover feeding, training rhythms, and seasonal needs from day one.",
    href: "/contact",
    linkLabel: "Request a care guide",
  },
  {
    icon: Truck,
    title: "Insured regional delivery",
    body: "Every companion travels in climate-safe carriers with full insurance coverage until it reaches your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            What arrives with every companion from KantoDex Market, from
            certification papers to the care kit that keeps it thriving.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="relative overflow-hidden rounded-[10px] border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <span className="mb-1.5 inline-flex max-w-full items-center truncate rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
                  Included
                </span>
                <span
                  aria-hidden="true"
                  className="mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.body}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href={benefit.href}
                    className="relative z-10 inline-flex min-w-[110px] items-center justify-center whitespace-nowrap rounded-[8px] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {benefit.linkLabel}
                  </Link>
                </div>
                <Link
                  href={benefit.href}
                  aria-label={benefit.linkLabel}
                  className="after:absolute after:inset-0 after:z-0"
                >
                  <span className="sr-only">{benefit.linkLabel}</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
