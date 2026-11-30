import Link from "next/link";
import { BadgeCheck, HeartHandshake, PackageCheck, ShieldCheck } from "lucide-react";

const benefits = [
  {
    icon: BadgeCheck,
    title: "League Trainer Registry certified",
    body: "Every companion ships with LTR certification papers confirming health, lineage, and trainer readiness.",
    href: "/shop",
    label: "Browse certified companions",
  },
  {
    icon: PackageCheck,
    title: "Habitat-ready Poké Ball kits",
    body: "Each companion arrives in a custom Poké Ball habitat kit tuned to its elemental needs.",
    href: "/shop",
    label: "See habitat kits",
  },
  {
    icon: HeartHandshake,
    title: "Elemental care guides",
    body: "Practical feeding, training, and bonding guides matched to your companion's element.",
    href: "/contact",
    label: "Request a care guide",
  },
  {
    icon: ShieldCheck,
    title: "Insured regional delivery",
    body: "Fully insured delivery to your region, with careful handling from our care team to your door.",
    href: "/contact",
    label: "Ask about delivery",
  },
];

export default function WlrTemplatesProductsFeatureGrid() {
  return (
    <section className="bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            Highlights &amp; Benefits
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            What arrives with every KantoDex Market companion, from certification papers to the
            habitat kit it travels in.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article
                key={benefit.title}
                className="relative rounded-xl border border-[#e2d9c9] bg-[#faf8f4] p-6 transition-colors hover:bg-[#f2efe8]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#9a3412]/10 text-[#9a3412]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#1a1917]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">{benefit.body}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9a3412]">
                  {benefit.label}
                  <span aria-hidden="true">&rarr;</span>
                </span>
                <Link
                  href={benefit.href}
                  className="after:absolute after:inset-0"
                  aria-label={benefit.label}
                >
                  <span className="sr-only">{benefit.label}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
