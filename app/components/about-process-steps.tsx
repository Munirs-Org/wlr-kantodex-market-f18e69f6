import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    step: "Step 1",
    title: "Order Placed",
    copy: "Choose your companion and we confirm its League Trainer Registry certification before anything moves.",
  },
  {
    icon: ShieldCheck,
    step: "Step 2",
    title: "Insured Transit",
    copy: "Your companion travels in a climate-stable carrier, fully insured from our care team to your region.",
  },
  {
    icon: PackageOpen,
    step: "Step 3",
    title: "Arrival with Habitat Kit",
    copy: "The custom Poké Ball habitat kit, elemental care guide, and certification papers arrive together.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section
      id="about-process-steps"
      data-region="about-process-steps"
      className="w-full bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            From registry to your door
          </h2>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            Every order follows the same insured, three-step journey so you
            always know where your companion is and what arrives with it.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="relative">
              {i < steps.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute top-6 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] border-t border-border"
                />
              )}
              <div className="relative overflow-hidden rounded-[10px] border border-border bg-surface p-6">
                <span className="mb-1.5 inline-flex max-w-full truncate items-center rounded-full border border-border bg-surface-alt px-3 py-1 text-xs font-medium text-foreground">
                  {step.step}
                </span>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <step.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.copy}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-[8px] bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
