import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ClipboardCheck, PackageCheck, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Your companion's registry record is confirmed at order time, locking in its League Trainer Registry certification details.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Protected, insured regional transit with status updates from the moment your companion leaves our care.",
  },
  {
    icon: PackageCheck,
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit and elemental care guide, ready for day one together.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section
      id="delivery-timeline"
      aria-labelledby="delivery-timeline-heading"
      className="bg-[#f2efe8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 rounded-[6px] border border-[#dcd6ca] bg-[#e8e3d9] text-[#9a3412]"
          >
            Insured Delivery
          </Badge>
          <h2
            id="delivery-timeline-heading"
            className="font-serif text-3xl md:text-4xl tracking-tight text-[#1a1917] text-balance"
          >
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            League Trainer Registry certification with every companion, a custom
            Poké Ball habitat kit included, and insured regional delivery on all
            orders.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative min-w-0">
                {/* decorative connector rule (desktop only) */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+3.5rem)] top-8 hidden h-px w-[calc(100%-7rem)] border-t border-dashed border-[#dcd6ca] md:block"
                  />
                )}
                <div className="flex h-full flex-col items-center rounded-[12px] border border-[#dcd6ca] bg-[#faf8f4] p-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#dcd6ca] bg-[#e8e3d9] text-[#9a3412]">
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-[#9a3412]">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-2 font-serif text-xl tracking-tight text-[#1a1917]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#55524c]">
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
            className="inline-flex items-center gap-2 rounded-[8px] bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the shop
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
