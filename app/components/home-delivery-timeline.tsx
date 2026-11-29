import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Your companion is reserved and prepped with its League Trainer Registry certification.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Climate-safe, fully insured regional shipping, tracked end to end.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Companion, certificate, and habitat kit delivered together, ready from day one.",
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
          <Badge
            variant="secondary"
            className="bg-white/15 text-white ring-1 ring-white/30"
          >
            Insured Delivery
          </Badge>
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
            <li key={step.title} className="relative">
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden md:block absolute top-8 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] border-t border-white/30"
                />
              )}
              <div className="relative flex h-full flex-col items-center rounded-xl border border-white/25 bg-white/10 p-8 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30">
                  <step.icon className="h-7 w-7 text-white" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-serif text-xl text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-[var(--accent)] hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
          >
            <Link href="/shop">Start your order</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
