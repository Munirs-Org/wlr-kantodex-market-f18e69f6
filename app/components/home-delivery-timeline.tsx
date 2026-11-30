import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and habitat kit. Your order is confirmed with a League Trainer Registry certificate in your name.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Your companion travels in a climate-stable carrier with full insurance coverage and live status updates at every checkpoint.",
  },
  {
    icon: PackageCheck,
    title: "Arrival with Habitat Kit",
    body: "We hand off your companion together with its custom Poké Ball habitat kit, elemental care guide, and starter provisions.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="home-delivery-timeline"
      aria-labelledby="home-delivery-timeline-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Insured regional delivery
          </p>
          <h2
            id="home-delivery-timeline-heading"
            className="mt-4 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
            Every companion travels under a documented, insured process from
            our habitat to your home. Three steps, no surprises.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:mt-16 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative rounded-[10px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm md:p-8"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 tabular-nums">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex justify-center md:mt-14">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-7 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
