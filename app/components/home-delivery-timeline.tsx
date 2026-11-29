import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, ShieldCheck, PackageCheck } from "lucide-react";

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
    icon: PackageCheck,
    title: "Arrival with Habitat Kit",
    body: "Companion, certificate, and habitat kit delivered together.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="insured-delivery"
      aria-labelledby="insured-delivery-heading"
      className="w-full bg-[#f2efe8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="secondary"
            className="mb-4 border border-[#dcd6ca] bg-[#e8e3d9] text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]"
          >
            Insured Delivery
          </Badge>
          <h2
            id="insured-delivery-heading"
            className="font-serif text-3xl md:text-4xl tracking-tight text-[#1a1917]"
          >
            From our care to your door
          </h2>
          <p className="mt-4 text-base text-[#55524c]">
            Insured regional delivery on every order, tracked end to end.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#dcd6ca] bg-[#faf8f4] text-[#9a3412]">
                <step.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
                Step {i + 1}
              </p>
              <h3 className="mt-2 font-serif text-xl text-[#1a1917]">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-[#55524c]">{step.body}</p>
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[calc(50%+2.5rem)] top-7 hidden h-px w-[calc(100%-5rem)] border-t border-dashed border-[#dcd6ca] md:block"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12 flex justify-center">
          <Button
            asChild
            className="focus-visible:ring-2 focus-visible:ring-[#9a3412] focus-visible:ring-offset-2"
          >
            <Link href="/shop">Start your order</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
