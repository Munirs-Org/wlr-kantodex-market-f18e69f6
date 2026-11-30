import Link from "next/link";
import { ShieldCheck, HeartHandshake, PackageCheck, BookOpen } from "lucide-react";

type Benefit = {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
};

const benefits: Benefit[] = [
  {
    icon: ShieldCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers, so you know exactly who you are bringing home.",
    href: "/about",
    linkLabel: "See our certification process",
  },
  {
    icon: PackageCheck,
    title: "Habitat-ready Poké Ball kits",
    body: "Each companion arrives with a custom habitat kit matched to its elemental needs, ready on day one.",
    href: "/shop",
    linkLabel: "Browse the shop",
  },
  {
    icon: BookOpen,
    title: "Elemental care guides",
    body: "Clear, element-specific guidance for feeding, training, and daily routines, written for new trainers.",
    href: "/shop",
    linkLabel: "Explore care guides",
  },
  {
    icon: HeartHandshake,
    title: "Insured regional delivery",
    body: "Companions travel insured and comfortable, with careful handling from our care team to your door.",
    href: "/contact",
    linkLabel: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Highlights &amp; Benefits
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          What comes with every companion from KantoDex Market, before and after you bring it home.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="relative overflow-hidden rounded-[10px] border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="text-base font-semibold leading-snug text-foreground">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.body}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {benefit.linkLabel}
                  <span aria-hidden>&rarr;</span>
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
