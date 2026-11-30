import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    step: "Step 1",
    title: "Order Placed",
    body: "Choose your companion and checkout. Your trainer registry entry is created the moment the order confirms.",
  },
  {
    icon: ShieldCheck,
    step: "Step 2",
    title: "Insured Transit",
    body: "Every companion travels in a climate-stable carrier with full insurance coverage from our care team to your region.",
  },
  {
    icon: PackageOpen,
    step: "Step 3",
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit, elemental care guide, and LTR certification papers.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-balance">
            From registry to your door
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Three insured steps stand between our care team and your home.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden border-t border-border md:block"
          />
          {steps.map((s) => (
            <div key={s.title} className="relative">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
                <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-5 inline-flex rounded-full border border-border bg-background px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">
                {s.step}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
