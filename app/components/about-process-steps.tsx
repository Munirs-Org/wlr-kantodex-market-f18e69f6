import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Your companion's registry record is confirmed at order time.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Protected, insured regional transit with status updates.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit and elemental care guide.",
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
            variant="outline"
            className="mb-4 border-[#dcd6ca] bg-transparent text-[#9a3412]"
          >
            Insured Delivery
          </Badge>
          <h2
            id="delivery-timeline-heading"
            className="font-serif text-3xl md:text-4xl tracking-tight text-[#1a1917]"
          >
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            League Trainer Registry certification with every companion. Custom
            Poké Ball habitat kit included. Insured regional delivery on all
            orders.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative min-w-0">
              <div className="flex h-full flex-col items-center rounded-xl border border-[#dcd6ca] bg-[#faf8f4] p-8 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#9a3412] text-white">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-[#9a3412]">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl text-[#1a1917]">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#55524c]">
                  {step.body}
                </p>
              </div>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-8 hidden h-px w-8 bg-[#dcd6ca] md:block"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
