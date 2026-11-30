import Link from "next/link";
import { ClipboardCheck, Truck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the reservation with the League Trainer Registry the same day.",
  },
  {
    icon: Truck,
    title: "Insured Transit",
    body: "Your companion travels in a climate-stable carrier, fully insured and tracked at every checkpoint.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "We hand over a custom Poké Ball habitat kit with the elemental care guide for your companion.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="home-delivery-timeline"
      aria-labelledby="home-delivery-timeline-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Delivery
          </p>
          <h2
            id="home-delivery-timeline-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold text-white"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base md:text-lg text-white/90">
            Three clear steps stand between our nursery and your home, with
            certification and insurance included at every stage.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative overflow-hidden rounded-xl border border-white/20 bg-white/10 p-6 md:p-8"
              >
                <span className="mb-1.5 inline-flex max-w-full truncate items-center rounded-md border border-white/30 bg-white/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Step {i + 1}
                </span>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
