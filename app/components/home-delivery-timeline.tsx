import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Your companion is reserved and prepped.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Climate-safe, fully insured regional shipping.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Companion, certificate, and habitat kit delivered together.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="insured-delivery"
      aria-labelledby="insured-delivery-heading"
      className="w-full bg-[var(--accent)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            Insured Delivery
          </p>
          <h2
            id="insured-delivery-heading"
            className="mt-4 font-serif text-3xl md:text-4xl tracking-tight text-white"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base text-white/90">
            Insured regional delivery on every order, tracked end to end.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative text-center">
              <div className="flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/10">
                  <step.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 tabular-nums">
                Step {i + 1}
              </p>
              <h3 className="mt-2 font-serif text-xl text-white">{step.title}</h3>
              <p className="mt-2 text-base text-white/90">{step.body}</p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-[calc(50%+2.5rem)] hidden h-px w-[calc(100%-5rem)] bg-white/30 md:block"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-[8px] bg-white px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
          >
            Start your order
          </Link>
        </div>
      </div>
    </section>
  );
}
