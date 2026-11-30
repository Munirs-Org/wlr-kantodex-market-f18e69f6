import { ClipboardList, Truck, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Order Placed",
    copy: "From the moment your order is placed, your companion is prepared for travel at every step.",
  },
  {
    icon: Truck,
    title: "Insured Transit",
    copy: "Climate-safe carriers and insured regional transit keep your companion comfortable on the road.",
  },
  {
    icon: PackageCheck,
    title: "Arrival with Habitat Kit",
    copy: "Your companion arrives with its custom Poké Ball habitat kit, certificate, and care guide.",
  },
];

export default function HomeDeliveryTimeline() {
  return (
    <section
      id="delivery"
      className="w-full bg-[#f2efe8] py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
            Insured Delivery
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight tracking-tight text-[#1a1917] md:text-4xl">
            From our care to your door
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex flex-col items-center text-center">
                <div className="flex w-full items-center justify-center gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1a1917]">
                    <Icon className="h-5 w-5 text-[#faf8f4]" aria-hidden="true" />
                  </span>
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-full max-w-[120px] bg-[#dcd6ca] md:block"
                    />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#1a1917]">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[32ch] text-sm leading-relaxed text-[#55524c]">
                  {step.copy}
                </p>
              </li>
            );
          })}
        </ol>

        <p className="mt-14 border-t border-[#dcd6ca] pt-8 text-center text-sm font-medium text-[#1a1917]">
          League Trainer Registry certification with every companion | Custom
          Poké Ball habitat kit included | Insured regional delivery on all
          orders
        </p>
      </div>
    </section>
  );
}
