import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, register the certification, and prepare the habitat kit.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Every companion travels in a climate-controlled carrier with full insurance coverage from our door to yours.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit, elemental care guide, and registry certificate.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section
      id="about-process-steps"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#faf8f4" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2
            className="text-3xl md:text-4xl font-semibold tracking-tight"
            style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces), serif" }}
          >
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "#55524c" }}>
            Three insured steps stand between the League Trainer Registry and your home.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-7 left-[16.66%] right-[16.66%] h-px"
            style={{ backgroundColor: "#dcd6ca" }}
          />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border"
                  style={{ backgroundColor: "#f2efe8", borderColor: "#dcd6ca" }}
                >
                  <Icon className="h-6 w-6" style={{ color: "#9a3412" }} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest" style={{ color: "#9a3412" }}>
                  Step {i + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold" style={{ color: "#1a1917" }}>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "#55524c" }}>
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: "#9a3412" }}
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
