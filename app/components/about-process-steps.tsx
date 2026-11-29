import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, price, and delivery window the same day.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Every companion travels under full insurance coverage with certified handling from registry to route.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "Your companion arrives with its custom Poké Ball habitat kit and elemental care guide in hand.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section
      id="about-process-steps"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#faf8f4" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            className="text-3xl md:text-4xl font-semibold tracking-tight"
            style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces, serif)" }}
          >
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "#55524c" }}>
            Three insured steps stand between the League Trainer Registry and your
            home. Every stage is tracked, covered, and confirmed with you.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-px"
            style={{ backgroundColor: "#dcd6ca" }}
          />
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="relative rounded-xl p-6"
              style={{ backgroundColor: "#f2efe8", border: "1px solid #dcd6ca" }}
            >
              <div
                className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full"
                style={{ backgroundColor: "#e8e3d9", border: "1px solid #dcd6ca" }}
              >
                <step.icon className="h-6 w-6" style={{ color: "#9a3412" }} strokeWidth={1.75} />
              </div>
              <p
                className="mt-5 text-xs font-semibold uppercase tracking-widest tabular-nums"
                style={{ color: "#9a3412" }}
              >
                Step {i + 1}
              </p>
              <h3
                className="mt-2 text-xl font-semibold"
                style={{ color: "#1a1917", fontFamily: "var(--font-display, Fraunces, serif)" }}
              >
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "#55524c" }}>
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10">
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
