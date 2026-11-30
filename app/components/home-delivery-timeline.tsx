import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    copy: "Choose your companion and we confirm the reservation with the League Trainer Registry the same day.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    copy: "Your companion travels in a climate-stable carrier, fully insured and monitored at every checkpoint.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    copy: "We hand over your companion together with its custom Poké Ball habitat kit and elemental care guide.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="delivery"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
      aria-labelledby="delivery-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Delivery
          </p>
          <h2
            id="delivery-heading"
            className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-white md:text-4xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base text-white/90 md:text-lg">
            Three clear steps stand between our nursery and your home, each one
            insured and documented.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative rounded-[12px] border border-white/20 bg-white/10 p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {step.copy}
                </p>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
