import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, HeartHandshake, PackageCheck, BookOpen } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    badge: "Certification",
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification and verified health records.",
    href: "/shop",
    linkLabel: "Browse certified companions",
  },
  {
    icon: HeartHandshake,
    badge: "Care",
    title: "Elemental care guides included",
    body: "Tailored guidance for fire, water, grass, electric, and more.",
    href: "/contact",
    linkLabel: "Ask about care support",
  },
  {
    icon: PackageCheck,
    badge: "Habitat",
    title: "Custom Poké Ball habitat kits",
    body: "Each companion arrives with a habitat kit matched to its element.",
    href: "/shop",
    linkLabel: "See habitat kits",
  },
  {
    icon: BookOpen,
    badge: "Delivery",
    title: "Insured regional delivery",
    body: "Transparent tiered pricing with insured delivery to your region.",
    href: "/shop",
    linkLabel: "View pricing tiers",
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
            certification to doorstep delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <article
              key={b.title}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <Link
                href={b.href}
                aria-label={b.linkLabel}
                className="after:absolute after:inset-0 after:z-0"
              >
                <span className="sr-only">{b.linkLabel}</span>
              </Link>
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {b.badge}
              </span>
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold leading-snug text-foreground">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {b.body}
              </p>
              <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                {b.linkLabel}
                <span aria-hidden="true">→</span>
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
