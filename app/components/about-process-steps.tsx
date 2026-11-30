import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, review the care notes together, and register the transfer with the League Trainer Registry.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Your companion travels in a climate-controlled carrier with full insurance coverage and live status updates at every checkpoint.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "We hand over your companion with its custom Poké Ball habitat kit, elemental care guide, and certification papers in hand.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section className="w-full bg-[var(--surface)] py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every delivery follows the same insured, three-step process so you
            always know where your companion is and what happens next.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-[var(--border)] md:block"
          />
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
                <step.icon className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[var(--primary)] tabular-nums">
                Step {i + 1}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--foreground)]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#55524c]">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-[8px] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
