import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, price, and delivery window with you directly.",
  },
  {
    icon: ShieldCheck,
    title: "Insured Transit",
    body: "Your companion travels in a climate-controlled carrier, fully insured from our care team to your region.",
  },
  {
    icon: PackageOpen,
    title: "Arrival with Habitat Kit",
    body: "The custom Poké Ball habitat kit, elemental care guide, and LTR certification arrive together on delivery day.",
  },
];

export default function AboutProcessSteps() {
  return (
    <section
      id="about-process-steps"
      className="w-full bg-[#faf8f4] py-20 md:py-28"
      aria-labelledby="about-process-steps-heading"
    >
      <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <div className="max-w-2xl">
          <h2
            id="about-process-steps-heading"
            className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]"
          >
            From registry to your door
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#55524c]">
            Every delivery follows the same insured, three-step path so you
            always know where your companion is and what arrives with it.
          </p>
        </div>

        <div className="relative mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            aria-hidden="true"
            className="absolute top-8 left-0 right-0 hidden md:block h-px bg-[#e2d9c9]"
          />
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative">
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#e2d9c9] bg-[#faf8f4]">
                  <Icon className="h-6 w-6 text-[#9a3412]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#9a3412] tabular-nums">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55524c]">
                  {step.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-lg bg-[#9a3412] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7c2a0e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9a3412]"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  );
}
