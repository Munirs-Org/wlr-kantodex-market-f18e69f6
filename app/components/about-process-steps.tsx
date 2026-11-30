import Link from "next/link";
import { ClipboardCheck, ShieldCheck, PackageOpen } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Order Placed",
    body: "Choose your companion and we confirm the match, review the care notes together, and register the order with the League Trainer Registry.",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Insured Transit",
    body: "Your companion travels in a climate-controlled carrier with full insurance coverage and live status updates at every checkpoint.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Arrival with Habitat Kit",
    body: "Delivery day brings your certified companion, its custom Poké Ball habitat kit, and the elemental care guide for a calm first night.",
    icon: PackageOpen,
  },
];

export default function AboutProcessSteps() {
  return (
    <section className="w-full bg-[#faf8f4] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-semibold tracking-tight text-[#1a1917]">
            From registry to your door
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#55524c]">
            Every delivery follows the same insured, three-step path so you always
            know where your companion is and what happens next.
          </p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] h-px bg-[#e2d9c9]"
          />
          {steps.map(({ step, title, body, icon: Icon }) => (
            <div key={step} className="relative flex flex-col items-start">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#e2d9c9] bg-[#faf8f4]">
                <Icon className="h-6 w-6 text-[#9a3412]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <span className="mt-6 text-sm font-semibold tabular-nums text-[#9a3412]">
                {step}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold text-[#1a1917]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#55524c]">{body}</p>
            </div>
          ))}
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
