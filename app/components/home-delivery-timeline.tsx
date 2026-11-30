import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PackageCheck, Truck, Home } from "lucide-react";

const steps = [
  {
    icon: PackageCheck,
    step: "Step 1",
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, review the care plan together, and reserve your delivery window.",
  },
  {
    icon: Truck,
    step: "Step 2",
    title: "Insured Transit",
    body: "Your companion travels in a climate-controlled carrier with full insurance coverage and live status updates.",
  },
  {
    icon: Home,
    step: "Step 3",
    title: "Arrival with Habitat Kit",
    body: "We hand off your companion with its custom Poké Ball habitat kit, elemental care guide, and registry certificate.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="home-delivery-timeline"
      data-region="home-delivery-timeline"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 inline-flex max-w-full truncate border-white/30 bg-white/15 text-white"
          >
            Insured regional delivery
          </Badge>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl">
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Every delivery follows the same careful three-step journey, so your
            companion arrives calm, certified, and habitat-ready.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="overflow-hidden rounded-[12px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
                  {step.step}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-white">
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
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
