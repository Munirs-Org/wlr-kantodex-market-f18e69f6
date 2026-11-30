import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, review the care notes together, and reserve your delivery window.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Your companion travels in a climate-controlled carrier with full insurance coverage and live status updates along the way.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "We hand over your companion with its custom Poké Ball habitat kit, elemental care guide, and League Trainer Registry certificate.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="delivery-timeline"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
      aria-labelledby="delivery-timeline-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            Delivery, step by step
          </p>
          <h2
            id="delivery-timeline-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-white md:text-4xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Every companion travels under insured, monitored care from our
            facility to your home, arriving ready for its new habitat.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <div className="flex h-full flex-col rounded-[10px] border border-white/25 bg-white/10 p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-white/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/90">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {step.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
