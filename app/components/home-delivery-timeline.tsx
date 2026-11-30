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
      id="home-delivery-timeline"
      aria-labelledby="delivery-timeline-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            Insured regional delivery
          </p>
          <h2
            id="delivery-timeline-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Every companion ships with certification, coverage, and a habitat kit.
            Three clear steps, no surprises.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <div className="h-full rounded-[10px] border border-white/25 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-[family-name:var(--font-display)] text-sm font-semibold tabular-nums text-white/80">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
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

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="relative z-10 inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
