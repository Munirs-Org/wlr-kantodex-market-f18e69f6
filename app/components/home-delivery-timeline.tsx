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
    body: "We hand over your companion with the custom Poké Ball habitat kit, elemental care guide, and LTR certification papers.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      aria-labelledby="delivery-timeline-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            Delivery, step by step
          </p>
          <h2
            id="delivery-timeline-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Every companion travels under League Trainer Registry standards,
            from the moment your order is confirmed to the moment the habitat
            kit is in your hands.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <div className="relative h-full overflow-hidden rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                  <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
                    Step {index + 1}
                  </p>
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
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
