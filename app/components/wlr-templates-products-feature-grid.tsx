import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Package,
  BookOpen,
  Truck,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    badge: "Certification",
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers verifying health, lineage, and trainer readiness.",
    href: "/shop",
    linkLabel: "See certified companions",
  },
  {
    icon: Package,
    badge: "Habitat",
    title: "Custom Poké Ball habitat kits",
    body: "Each companion arrives with a fitted habitat kit, so the first night home is calm and comfortable.",
    href: "/shop",
    linkLabel: "Browse habitat kits",
  },
  {
    icon: BookOpen,
    badge: "Care",
    title: "Elemental care guides included",
    body: "Fire, water, grass, and electric guides tailored to your companion's element, written by our care team.",
    href: "/contact",
    linkLabel: "Ask about care",
  },
  {
    icon: Truck,
    badge: "Delivery",
    title: "Insured regional delivery",
    body: "Companions travel in climate-controlled carriers with full insurance coverage from our door to yours.",
    href: "/contact",
    linkLabel: "Plan delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="w-full bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            What arrives with every companion from KantoDex Market, from
            certification papers to the care kit waiting at your door.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <article
              key={item.title}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {item.badge}
              </span>
              <span
                aria-hidden="true"
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary"
              >
                <item.icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="font-display text-lg font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={item.href}
                  className="after:absolute after:inset-0 after:content-[''] text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  {item.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
