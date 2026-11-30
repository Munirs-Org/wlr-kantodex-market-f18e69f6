import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Order Placed",
    description:
      "Choose your companion and complete checkout. Your League Trainer Registry certification is prepared the moment your order is confirmed.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Insured Transit",
    description:
      "Your companion travels in a climate-controlled carrier with full insurance coverage and status updates at every checkpoint.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Arrival with Habitat Kit",
    description:
      "Delivery day brings your companion together with its custom Poké Ball habitat kit and the elemental care guide for its type.",
    icon: PackageOpen,
  },
];

export default function AboutProcessSteps() {
  return (
    <section className="w-full bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            From registry to your door
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Every delivery follows the same insured, three-step journey so your
            companion arrives healthy, certified, and habitat-ready.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-border md:block"
          />
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="relative">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <p className="mt-6 inline-flex rounded-full border border-border bg-background px-3 py-1 text-xs font-medium tracking-wide text-primary">
                  Step {item.step}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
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
