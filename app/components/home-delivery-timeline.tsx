import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm its League Trainer Registry certification before anything moves.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Every companion travels in a climate-controlled carrier with full insurance coverage from our care team to your region.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit, elemental care guide, and certification papers in hand.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="home-delivery-timeline"
      aria-labelledby="home-delivery-timeline-heading"
      className="w-full bg-[#9a3412] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
            Insured Delivery
          </p>
          <h2
            id="home-delivery-timeline-heading"
            className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white md:text-4xl"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            A transparent three-step journey, so you always know where your
            companion is and what arrives with it.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <div className="h-full rounded-xl border border-white/25 bg-white/10 p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#9a3412]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                    Step {i + 1}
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

        <p className="mt-12 text-center text-sm font-medium text-white/90">
          League Trainer Registry certification with every companion · Custom
          Poké Ball habitat kit included · Insured regional delivery on all
          orders
        </p>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[#9a3412] transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
